import os
import gc
import json
import mimetypes
import streamlit as st
import streamlit.components.v1 as components
import tornado.web
from tornado.routing import PathMatches, Rule
from server import (
    load_env, ask_gemini, handle_signup, handle_login,
    handle_get_progress, handle_save_progress, maybe_keepalive
)

st.set_page_config(page_title="SuperMath9 — Toán 9 GDPT 2018", page_icon="📐", layout="wide")

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
ENV_PATH = os.path.join(ROOT_DIR, '.env')
BLOCKED_FILES = {'.env', '.env.example', 'server.py', 'app.py', '.gitignore'}
EXTRA_MIME = {
    '.js': 'application/javascript; charset=utf-8',
    '.mjs': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.json': 'application/json; charset=utf-8',
    '.html': 'text/html; charset=utf-8',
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
        'gemini_model': get_secret('GEMINI_MODEL', env_dict) or 'gemini-2.5-flash',
    }


class ApiHandler(tornado.web.RequestHandler):
    def check_xsrf_cookie(self):
        pass

    def write_json(self, status, payload):
        self.set_status(status)
        self.set_header('Content-Type', 'application/json; charset=utf-8')
        self.finish(json.dumps(payload, ensure_ascii=False))

    def get(self, subpath=''):
        cfg = _get_runtime_config()
        if subpath == 'status':
            maybe_keepalive(cfg['supabase_url'], cfg['supabase_key'], force=False)
            return self.write_json(200, {
                'cloudEnabled': bool(cfg['supabase_url'] and cfg['supabase_key']),
                'aiEnabled': bool(cfg['gemini_key']),
            })
        if subpath == 'keepalive':
            status, res = maybe_keepalive(cfg['supabase_url'], cfg['supabase_key'], force=True)
            return self.write_json(status, res)
        if subpath == 'progress':
            user_id = self.get_argument('user_id', '')
            app_id = self.get_argument('app_id', 'toan9')
            auth = self.request.headers.get('Authorization', '')
            status, res = handle_get_progress(cfg['supabase_url'], cfg['supabase_key'], auth, user_id=user_id, app_id=app_id)
            return self.write_json(status, res)
        return self.write_json(404, {'error': 'Not found'})

    def post(self, subpath=''):
        cfg = _get_runtime_config()
        raw = self.request.body or b''
        if subpath == 'ai/ask':
            try:
                payload = json.loads(raw.decode('utf-8') or '{}')
            except Exception:
                payload = {}
            status, res = ask_gemini(cfg['gemini_key'], cfg['gemini_model'], payload)
            return self.write_json(status, res)

        if subpath == 'auth/signup':
            status, res = handle_signup(cfg['supabase_url'], cfg['supabase_key'], raw)
            return self.write_json(status, res)

        if subpath == 'auth/login':
            status, res = handle_login(cfg['supabase_url'], cfg['supabase_key'], raw)
            return self.write_json(status, res)

        if subpath == 'progress':
            auth = self.request.headers.get('Authorization', '')
            status, res = handle_save_progress(cfg['supabase_url'], cfg['supabase_key'], auth, raw)
            return self.write_json(status, res)

        return self.write_json(404, {'error': 'Not found'})

class SafeStaticHandler(tornado.web.RequestHandler):
    def get(self, rel_path=''):
        clean = (rel_path or 'learn/index.html').lstrip('/')
        if clean.endswith('/') or clean == '':
            clean = os.path.join(clean, 'index.html')
        first_seg = clean.replace('\\', '/').split('/')[0]
        if first_seg in BLOCKED_FILES or first_seg.startswith('.'):
            self.set_status(404)
            return self.finish('Not found')

        full_path = os.path.abspath(os.path.join(ROOT_DIR, clean))
        if not full_path.startswith(ROOT_DIR) or not os.path.exists(full_path):
            self.set_status(404)
            return self.finish('Not found')
        if os.path.isdir(full_path):
            if not self.request.path.endswith('/'):
                q = ('?' + self.request.query) if self.request.query else ''
                return self.redirect(self.request.path + '/' + q, permanent=False)
            full_path = os.path.join(full_path, 'index.html')
            if not os.path.exists(full_path):
                self.set_status(404)
                return self.finish('Not found')

        ext = os.path.splitext(full_path)[1].lower()
        mime = EXTRA_MIME.get(ext) or mimetypes.guess_type(full_path)[0] or 'application/octet-stream'
        self.set_header('Content-Type', mime)
        with open(full_path, 'rb') as f:
            self.finish(f.read())

def register_tornado_routes():
    for obj in gc.get_objects():
        if isinstance(obj, tornado.web.Application):
            rules = obj.wildcard_router.rules
            rules[:] = [r for r in rules if getattr(r.target, '__name__', '') not in ('ApiHandler', 'SafeStaticHandler')]
            rules.insert(0, Rule(PathMatches(r'/supermath/(.*)'), SafeStaticHandler))
            rules.insert(0, Rule(PathMatches(r'/supermath'), SafeStaticHandler))
            rules.insert(0, Rule(PathMatches(r'/api/(.*)'), ApiHandler))
            return True
    return False

register_tornado_routes()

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
    .block-container, [data-testid="stMainBlockContainer"] {
        padding: 0 !important;
        margin: 0 !important;
        max-width: 100% !important;
        width: 100% !important;
        height: 100vh !important;
        height: 100dvh !important;
        overflow: hidden !important;
    }
    [data-testid="stVerticalBlock"] { gap: 0 !important; }
    [data-testid="stElementContainer"]:has(style):not(:has(iframe)),
    .element-container:has(style):not(:has(iframe)) { display: none !important; height: 0 !important; margin: 0 !important; padding: 0 !important; }
    [data-testid="stElementContainer"]:has(iframe),
    .element-container:has(iframe),
    [data-testid="stHtml"],
    [data-testid="stIFrame"],
    iframe {
        padding: 0 !important;
        margin: 0 !important;
        width: 100% !important;
        height: 100vh !important;
        height: 100dvh !important;
        min-height: 0 !important;
        max-height: 100dvh !important;
        border: none !important;
        display: block !important;
    }
</style>
""", unsafe_allow_html=True)

components.html(
    '<!DOCTYPE html><html><body style="margin:0;padding:0;width:100vw;height:100vh;height:100dvh;overflow:hidden;">'
    '<iframe id="app-frame" style="width:100%;height:100%;border:none;display:block;"></iframe>'
    '<script>(function(){'
    'var KEY="superapp_route_toan9",DEF="/supermath/learn/",f=document.getElementById("app-frame");'
    'function getStore(){try{return window.parent.sessionStorage;}catch(e){return sessionStorage;}}'
    'function getHashRoute(){try{var m=(window.parent.location.hash||"").match(/[#&]r=([^&]+)/);return m?decodeURIComponent(m[1]):"";}catch(e){return "";}}'
    'function cleanRoute(p){return (p&&p.indexOf("/supermath/")===0)?p.replace(/([?&])mark=true(&|$)/,"$1").replace(/[?&]$/,""):"";}'
    'var saved="";try{saved=cleanRoute(getHashRoute()||getStore().getItem(KEY)||"");}catch(e){}'
    'f.src=saved||DEF;'
    'function remember(){try{var loc=f.contentWindow&&f.contentWindow.location;if(!loc)return;'
    'var p=cleanRoute((loc.pathname||"")+(loc.search||"")+(loc.hash||""));if(!p)return;'
    'try{getStore().setItem(KEY,p);}catch(e){}'
    'try{var par=window.parent,base=par.location.pathname+(par.location.search||"");'
    'var nh="#r="+encodeURIComponent(p);if(par.location.hash!==nh)par.history.replaceState(null,"",base+nh);}catch(e){}'
    '}catch(e){}}'
    'f.addEventListener("load",remember);setInterval(remember,350);'
    '})();</script>'
    '</body></html>',
    height=680,
    scrolling=False
)
