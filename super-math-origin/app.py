import asyncio
import os
import gc
import json
import mimetypes
import streamlit as st

try:
    import tornado.web
    from tornado.routing import PathMatches, Rule
except ImportError:
    tornado = None

try:
    from starlette.applications import Starlette
    from starlette.routing import Route
    from starlette.responses import Response, RedirectResponse
except ImportError:
    Starlette = None
    Route = None
    Response = None
    RedirectResponse = None

from server import (
    load_env, ask_gemini, handle_signup, handle_login,
    handle_get_progress, handle_save_progress, maybe_keepalive
)

APP_ID = 'toan9'
ROUTE_STORAGE_KEY = 'superapp_route_toan9'
DEFAULT_IFRAME_ROUTE = '/supermath/learn/'
DEFAULT_REL_REDIRECT = 'learn/'
DEFAULT_REL_FILE = 'learn/index.html'
_ROUTES_TAG = f'supermath_v2_{APP_ID}'

st.set_page_config(page_title="SuperMath9 — Hỗ trợ học Toán 9 & Ôn thi vào lớp 10", page_icon="📐", layout="wide")

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
ENV_PATH = os.path.join(ROOT_DIR, '.env')
BLOCKED_FILES = {'.env', '.env.example', 'server.py', 'app.py', '.gitignore', 'requirements.txt', 'supabase-schema.sql'}
EXTRA_MIME = {
    '.js': 'application/javascript; charset=utf-8',
    '.mjs': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.json': 'application/json; charset=utf-8',
    '.html': 'text/html; charset=utf-8',
    '.mp3': 'audio/mpeg',
    '.wav': 'audio/wav',
    '.ogg': 'audio/ogg',
}

_ENV_CACHE = {'mtime': None, 'data': {}}


def get_secret(key, env_dict):
    # Priority: Streamlit Secrets (Cloud) -> .env (Local) -> OS Env
    try:
        if key in st.secrets:
            return str(st.secrets[key]).strip()
    except Exception:
        pass
    return (env_dict.get(key) or os.environ.get(key) or '').strip()


def _get_runtime_config():
    try:
        mtime = os.path.getmtime(ENV_PATH) if os.path.exists(ENV_PATH) else None
    except OSError:
        mtime = None
    if mtime != _ENV_CACHE['mtime']:
        _ENV_CACHE['mtime'] = mtime
        _ENV_CACHE['data'] = load_env(ENV_PATH)
    env_dict = _ENV_CACHE['data']
    return {
        'supabase_url': get_secret('SUPABASE_URL', env_dict).rstrip('/'),
        'supabase_key': get_secret('SUPABASE_ANON_KEY', env_dict),
        'gemini_key': get_secret('GEMINI_API_KEY', env_dict),
        'gemini_model': get_secret('GEMINI_MODEL', env_dict) or 'gemini-3.1-pro-preview',
    }


def _dispatch_api_get(subpath, get_arg, auth_header=''):
    cfg = _get_runtime_config()
    if subpath == 'status':
        maybe_keepalive(cfg['supabase_url'], cfg['supabase_key'], force=False)
        return 200, {
            'cloudEnabled': bool(cfg['supabase_url'] and cfg['supabase_key']),
            'aiEnabled': bool(cfg['gemini_key']),
        }
    if subpath == 'keepalive':
        return maybe_keepalive(cfg['supabase_url'], cfg['supabase_key'], force=True)
    if subpath == 'progress':
        user_id = get_arg('user_id', '')
        app_id = get_arg('app_id', APP_ID)
        return handle_get_progress(cfg['supabase_url'], cfg['supabase_key'], auth_header, user_id=user_id, app_id=app_id)
    return 404, {'error': 'Not found'}


def _dispatch_api_post(subpath, raw_bytes, auth_header=''):
    cfg = _get_runtime_config()
    if subpath == 'ai/ask':
        try:
            payload = json.loads((raw_bytes or b'').decode('utf-8') or '{}')
        except Exception:
            payload = {}
        return ask_gemini(cfg['gemini_key'], cfg['gemini_model'], payload)
    if subpath == 'auth/signup':
        return handle_signup(cfg['supabase_url'], cfg['supabase_key'], raw_bytes)
    if subpath == 'auth/login':
        return handle_login(cfg['supabase_url'], cfg['supabase_key'], raw_bytes)
    if subpath == 'progress':
        return handle_save_progress(cfg['supabase_url'], cfg['supabase_key'], auth_header, raw_bytes)
    return 404, {'error': 'Not found'}


def _get_base_url_prefix():
    try:
        raw = st.config.get_option('server.baseUrlPath') or ''
    except Exception:
        raw = ''
    clean = str(raw).strip('/')
    return ('/' + clean) if clean else ''


def _resolve_static_file(rel_path, req_path, query_string=''):
    clean = (rel_path or DEFAULT_REL_FILE).lstrip('/').replace('\\', '/')
    if clean.endswith('/') or clean == '':
        clean = os.path.join(clean, 'index.html')
    clean_norm = clean.replace('\\', '/')
    first_seg = clean_norm.split('/')[0]
    if first_seg in BLOCKED_FILES or first_seg.startswith('.') or '/.' in clean_norm:
        return 'not_found', None, None

    full_path = os.path.abspath(os.path.join(ROOT_DIR, clean))
    try:
        inside = os.path.commonpath([ROOT_DIR, full_path]) == ROOT_DIR
    except ValueError:
        inside = False
    if not inside or not os.path.exists(full_path):
        return 'not_found', None, None

    if os.path.isdir(full_path):
        if not req_path.endswith('/'):
            q = ('?' + query_string) if query_string else ''
            last_seg = req_path.rstrip('/').rsplit('/', 1)[-1]
            return 'redirect', (f'{last_seg}/' if last_seg else './') + q, None
        full_path = os.path.join(full_path, 'index.html')
        if not os.path.exists(full_path):
            return 'not_found', None, None

    ext = os.path.splitext(full_path)[1].lower()
    mime = EXTRA_MIME.get(ext) or mimetypes.guess_type(full_path)[0] or 'application/octet-stream'
    return 'file', full_path, mime


async def starlette_api_handler(request):
    if request.method == 'OPTIONS':
        return Response(b'', status_code=204)
    subpath = request.path_params.get('subpath', '')
    auth = request.headers.get('Authorization', '')
    if request.method == 'POST':
        raw = await request.body()
        status, res = await asyncio.to_thread(_dispatch_api_post, subpath, raw, auth)
    else:
        status, res = await asyncio.to_thread(
            _dispatch_api_get, subpath, lambda k, d='': request.query_params.get(k, d), auth
        )
    if request.method == 'HEAD':
        return Response(b'', status_code=status, media_type='application/json; charset=utf-8')
    return Response(json.dumps(res, ensure_ascii=False), status_code=status, media_type='application/json; charset=utf-8')


async def starlette_static_handler(request):
    rel_path = request.path_params.get('rel_path', '')
    if not rel_path:
        q = ('?' + request.url.query) if request.url.query else ''
        if request.url.path.endswith('/'):
            return RedirectResponse(DEFAULT_REL_REDIRECT + q, status_code=302)
        return RedirectResponse('supermath/' + DEFAULT_REL_REDIRECT + q, status_code=302)
    kind, val, mime = _resolve_static_file(rel_path, request.url.path, request.url.query)
    if kind == 'redirect':
        return RedirectResponse(val, status_code=302)
    if kind == 'not_found':
        return Response('Not found', status_code=404)
    headers = {'Cache-Control': 'no-cache'} if str(mime).startswith('text/html') else {}
    if request.method == 'HEAD':
        return Response(b'', status_code=200, media_type=mime, headers=headers)
    with open(val, 'rb') as f:
        data = f.read()
    return Response(data, status_code=200, media_type=mime, headers=headers)


def register_starlette_routes():
    if Starlette is None or Route is None:
        return False
    registered = False
    base_prefix = _get_base_url_prefix()
    prefixes = ['']
    if base_prefix and base_prefix not in prefixes:
        prefixes.append(base_prefix)
    for obj in gc.get_objects():
        if isinstance(obj, Starlette) and hasattr(obj, 'router') and hasattr(obj.router, 'routes'):
            if getattr(obj.router, '_supermath_routes_tag', None) == _ROUTES_TAG:
                registered = True
                continue
            custom_routes = []
            for pfx in prefixes:
                custom_routes.extend([
                    Route(f'{pfx}/supermath/{{rel_path:path}}', endpoint=starlette_static_handler, methods=['GET', 'HEAD']),
                    Route(f'{pfx}/supermath', endpoint=starlette_static_handler, methods=['GET', 'HEAD']),
                    Route(f'{pfx}/api/{{subpath:path}}', endpoint=starlette_api_handler, methods=['GET', 'POST', 'HEAD', 'OPTIONS']),
                ])
            kept = [
                r for r in obj.router.routes
                if getattr(getattr(r, 'endpoint', None), '__name__', '') not in ('starlette_api_handler', 'starlette_static_handler')
            ]
            obj.router.routes = custom_routes + kept
            try:
                setattr(obj.router, '_supermath_routes_tag', _ROUTES_TAG)
            except Exception:
                pass
            registered = True
    return registered


if tornado is not None:
    class ApiHandler(tornado.web.RequestHandler):
        def check_xsrf_cookie(self):
            pass

        def write_json(self, status, payload):
            self.set_status(status)
            self.set_header('Content-Type', 'application/json; charset=utf-8')
            self.finish(json.dumps(payload, ensure_ascii=False))

        def get(self, subpath=''):
            auth = self.request.headers.get('Authorization', '')
            status, res = _dispatch_api_get(subpath, self.get_argument, auth)
            return self.write_json(status, res)

        def post(self, subpath=''):
            raw = self.request.body or b''
            auth = self.request.headers.get('Authorization', '')
            status, res = _dispatch_api_post(subpath, raw, auth)
            return self.write_json(status, res)

    class SafeStaticHandler(tornado.web.RequestHandler):
        def get(self, rel_path=''):
            if not rel_path:
                q = ('?' + self.request.query) if self.request.query else ''
                if self.request.path.endswith('/'):
                    return self.redirect(DEFAULT_REL_REDIRECT + q, permanent=False)
                return self.redirect('supermath/' + DEFAULT_REL_REDIRECT + q, permanent=False)
            kind, val, mime = _resolve_static_file(rel_path, self.request.path, self.request.query)
            if kind == 'redirect':
                return self.redirect(val, permanent=False)
            if kind == 'not_found':
                self.set_status(404)
                return self.finish('Not found')
            self.set_header('Content-Type', mime)
            if str(mime).startswith('text/html'):
                self.set_header('Cache-Control', 'no-cache')
            with open(val, 'rb') as f:
                self.finish(f.read())

    def register_tornado_routes():
        registered = False
        base_prefix = _get_base_url_prefix()
        prefixes = ['']
        if base_prefix and base_prefix not in prefixes:
            prefixes.append(base_prefix)
        for obj in gc.get_objects():
            if isinstance(obj, tornado.web.Application):
                if getattr(obj, '_supermath_routes_tag', None) == _ROUTES_TAG:
                    registered = True
                    continue
                custom_rules = []
                for pfx in prefixes:
                    esc = __import__('re').escape(pfx)
                    custom_rules.extend([
                        Rule(PathMatches(rf'{esc}/supermath/(.*)'), SafeStaticHandler),
                        Rule(PathMatches(rf'{esc}/supermath'), SafeStaticHandler),
                        Rule(PathMatches(rf'{esc}/api/(.*)'), ApiHandler),
                    ])
                kept = [r for r in obj.wildcard_router.rules if getattr(r.target, '__name__', '') not in ('ApiHandler', 'SafeStaticHandler')]
                obj.wildcard_router.rules = custom_rules + kept
                try:
                    setattr(obj, '_supermath_routes_tag', _ROUTES_TAG)
                except Exception:
                    pass
                registered = True
        return registered
else:
    def register_tornado_routes():
        return False


def register_custom_routes():
    ok_starlette = register_starlette_routes()
    ok_tornado = register_tornado_routes()
    return ok_starlette or ok_tornado


register_custom_routes()

st.markdown("""
<style>
    header[data-testid="stHeader"], footer, #MainMenu { display: none !important; }
    html, body, .stApp, [data-testid="stAppViewContainer"], [data-testid="stMain"], section.main {
        height: 100vh !important;
        height: 100dvh !important;
        max-height: 100dvh !important;
        margin: 0 !important;
        padding: 0 !important;
        overflow: hidden !important;
    }
    .block-container, [data-testid="stMainBlockContainer"],
    [data-testid="stVerticalBlockBorderWrapper"], [data-testid="stVerticalBlock"] {
        padding: 0 !important;
        margin: 0 !important;
        gap: 0 !important;
        max-width: 100% !important;
        width: 100% !important;
        height: 100vh !important;
        height: 100dvh !important;
        overflow: hidden !important;
    }
    [data-testid="stElementContainer"]:has(style):not(:has(iframe)),
    .element-container:has(style):not(:has(iframe)) { display: none !important; height: 0 !important; margin: 0 !important; padding: 0 !important; }
    [data-testid="stLayoutWrapper"]:has(iframe),
    [data-testid="stElementContainer"]:has(iframe),
    .element-container:has(iframe),
    [data-testid="stHtml"],
    [data-testid="stIframe"],
    [data-testid="stIFrame"],
    iframe {
        padding: 0 !important;
        margin: 0 !important;
        width: 100% !important;
        height: 100vh !important;
        height: 100dvh !important;
        min-height: 100dvh !important;
        max-height: 100dvh !important;
        border: none !important;
        display: block !important;
    }
</style>
""", unsafe_allow_html=True)

_CFG_BASE_JSON = json.dumps(_get_base_url_prefix())
IFRAME_WRAPPER_HTML = (
    '<!DOCTYPE html><html><body style="margin:0;padding:0;width:100vw;height:100vh;height:100dvh;overflow:hidden;">'
    '<iframe id="app-frame" style="width:100%;height:100%;border:none;display:block;"></iframe>'
    '<script>(function(){'
    f'var KEY={json.dumps(ROUTE_STORAGE_KEY)},DEF={json.dumps(DEFAULT_IFRAME_ROUTE)},CFG_BASE={_CFG_BASE_JSON},f=document.getElementById("app-frame");'
    'function detectBase(){'
    'if(CFG_BASE)return CFG_BASE;'
    'var paths=[];'
    'try{paths.push(window.parent.location.pathname||"");}catch(e){}'
    'try{paths.push(new URL(document.baseURI).pathname||"");}catch(e){}'
    'try{paths.push(window.location.pathname||"");}catch(e){}'
    'for(var i=0;i<paths.length;i++){var p=paths[i];if(p==="/~/+"||p.indexOf("/~/+/")===0)return "/~/+";}'
    'var hosts=[];'
    'try{hosts.push(window.parent.location.hostname||"");}catch(e){}'
    'try{hosts.push(window.location.hostname||"");}catch(e){}'
    'for(var j=0;j<hosts.length;j++){if((hosts[j]||"").toLowerCase().endsWith(".streamlit.app"))return "/~/+";}'
    'return "";'
    '}'
    'var BASE=detectBase();'
    'function getStore(){try{return window.parent.sessionStorage;}catch(e){return sessionStorage;}}'
    'function getHashRoute(){try{var m=(window.parent.location.hash||"").match(/[#&]r=([^&]+)/);return m?decodeURIComponent(m[1]):"";}catch(e){return "";}}'
    'function cleanRoute(p){'
    'if(!p)return "";'
    'if(BASE&&p.indexOf(BASE+"/")===0)p=p.slice(BASE.length);'
    'else if(p.indexOf("/~/+/")===0)p=p.slice(4);'
    'if(p.indexOf("/supermath/")!==0)return "";'
    'return p.replace(/([?&])mark=true(&|$)/,"$1").replace(/[?&]$/,"");'
    '}'
    'var saved="";try{saved=cleanRoute(getHashRoute()||getStore().getItem(KEY)||"");}catch(e){}'
    'f.src=BASE+(saved||DEF);'
    'function remember(){try{var loc=f.contentWindow&&f.contentWindow.location;if(!loc)return;'
    'var p=cleanRoute((loc.pathname||"")+(loc.search||"")+(loc.hash||""));if(!p)return;'
    'try{getStore().setItem(KEY,p);}catch(e){}'
    'try{var par=window.parent,base=par.location.pathname+(par.location.search||"");'
    'var nh="#r="+encodeURIComponent(p);if(par.location.hash!==nh)par.history.replaceState(null,"",base+nh);}catch(e){}'
    '}catch(e){}}'
    'f.addEventListener("load",remember);setInterval(remember,350);'
    '})();</script>'
    '</body></html>'
)

st.iframe(IFRAME_WRAPPER_HTML, width='stretch', height=800)
