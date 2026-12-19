import os
import json
import time
import base64
import threading
import urllib.request
import urllib.error
from urllib.parse import urlparse, parse_qs
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))

SUBJECT_PROMPTS = {
    'toan9': 'Toán học lớp 9 (Chương trình GDPT 2018 - SGK Kết nối tri thức, ôn thi tuyển sinh lớp 10)',
    'toan12': 'Toán học lớp 12 (Chương trình GDPT 2018 - Giải tích, Oxyz, Xác suất & Đề thi 3 phần Bộ GD&ĐT)',
    'chem12': 'Hóa học lớp 12 (Chương trình GDPT 2018 - Ester, Carbohydrate, Nitrogen, Polymer, Pin điện, Kim loại & Phức chất)',
}

MODE_PROMPTS = {
    'steps': 'Hãy trình bày lời giải chi tiết từng bước dễ hiểu, nêu rõ định lý/công thức sử dụng và chốt đáp án rõ ràng.',
    'hint': 'KHÔNG đưa ngay đáp án cuối cùng. Chỉ gợi ý 2-3 bước tư duy định hướng và công thức SGK cần nhớ để học sinh tự giải tiếp.',
    'formula': 'Hãy tóm tắt ngắn gọn công thức cốt lõi, dấu hiệu nhận biết dạng bài và các lỗi sai học sinh hay mắc phải.',
}

def load_env(path):
    env = {}
    if not os.path.exists(path):
        return env
    with open(path, 'r', encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith('#') or '=' not in line:
                continue
            k, v = line.split('=', 1)
            env[k.strip()] = v.strip().strip('"').strip("'")
    return env

ENV = load_env(os.path.join(ROOT_DIR, '.env'))
SUPABASE_URL = ENV.get('SUPABASE_URL', '').rstrip('/')
SUPABASE_ANON_KEY = ENV.get('SUPABASE_ANON_KEY', '')
GEMINI_API_KEY = ENV.get('GEMINI_API_KEY', '').strip()
GEMINI_MODEL = (ENV.get('GEMINI_MODEL', '') or 'gemini-3.1-pro-preview').strip()
PORT = int(ENV.get('PORT', '8765') or 8765)

ALLOWED_GEMINI_MODELS = (
    'auto',
    'gemini-3.1-pro-preview',
    'gemini-3-flash-preview',
    'gemini-2.5-flash',
)

def proxy_request(url, method='GET', headers=None, body=None):
    req = urllib.request.Request(url, data=body, headers=headers or {}, method=method)
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            return resp.status, resp.read()
    except urllib.error.HTTPError as e:
        return e.code, e.read()
    except Exception as e:
        return 502, json.dumps({'error': str(e)}).encode('utf-8')


RPC_ERROR_MAP = {
    'DUPLICATE_USERNAME': (409, 'Tên đăng nhập hoặc Email này đã được đăng ký.'),
    'INVALID_USERNAME': (400, 'Tên đăng nhập tối thiểu 3 ký tự và không chứa khoảng trắng.'),
    'WEAK_PASSWORD': (400, 'Mật khẩu tối thiểu 6 ký tự.'),
    'INVALID_CREDENTIALS': (401, 'Tên đăng nhập hoặc mật khẩu không chính xác.'),
    'SESSION_EXPIRED': (401, 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.'),
}

_KEEPALIVE_LOCK = threading.Lock()
_LAST_KEEPALIVE_TS = 0.0


def supabase_rpc(supabase_url, anon_key, fn_name, params=None):
    if not (supabase_url and anon_key):
        return 503, {'error': 'Supabase chưa được cấu hình trong .env / Secrets.'}
    status, body = proxy_request(
        f"{supabase_url}/rest/v1/rpc/{fn_name}",
        'POST',
        {
            'apikey': anon_key,
            'Authorization': f"Bearer {anon_key}",
            'Content-Type': 'application/json',
        },
        json.dumps(params or {}, ensure_ascii=False).encode('utf-8'),
    )
    try:
        data = json.loads(body.decode('utf-8') or '{}')
    except Exception:
        data = {}

    if status >= 400:
        raw_msg = str((data.get('message') if isinstance(data, dict) else '') or '')
        raw_code = str((data.get('code') if isinstance(data, dict) else '') or '')
        for err_key, (http_code, vi_msg) in RPC_ERROR_MAP.items():
            if err_key in raw_msg:
                return http_code, {'error': vi_msg, 'code': err_key}
        if raw_code == 'PGRST202' or 'Could not find the function' in raw_msg:
            return 501, {
                'error': 'Chưa chạy supabase-schema.sql mới trong Supabase SQL Editor.',
                'code': 'SCHEMA_OUTDATED',
            }
        return status, {
            'error': raw_msg or (data.get('error') if isinstance(data, dict) else None) or f'Lỗi Supabase HTTP {status}'
        }
    return 200, data


def maybe_keepalive(supabase_url, anon_key, force=False, interval_sec=21600):
    global _LAST_KEEPALIVE_TS
    if not (supabase_url and anon_key):
        return 503, {'error': 'Cloud not configured'}
    now = time.time()
    if force:
        with _KEEPALIVE_LOCK:
            _LAST_KEEPALIVE_TS = now
        return supabase_rpc(supabase_url, anon_key, 'app_keepalive', {})

    with _KEEPALIVE_LOCK:
        if now - _LAST_KEEPALIVE_TS < interval_sec:
            return 200, {'ok': True, 'cached': True}
        _LAST_KEEPALIVE_TS = now

    threading.Thread(
        target=supabase_rpc,
        args=(supabase_url, anon_key, 'app_keepalive', {}),
        daemon=True,
    ).start()
    return 200, {'ok': True, 'scheduled': True}


def _parse_json_bytes(raw):
    try:
        data = json.loads((raw or b'').decode('utf-8') or '{}')
        return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def _bearer_token(auth_header):
    auth = (auth_header or '').strip()
    return auth[7:].strip() if auth.lower().startswith('bearer ') else auth


def handle_signup(supabase_url, anon_key, raw):
    if not (supabase_url and anon_key):
        return 503, {'error': 'Supabase chưa được cấu hình trong .env / Secrets.'}
    payload = _parse_json_bytes(raw)
    ident = str(payload.get('username') or payload.get('email') or '').strip().lower()
    password = str(payload.get('password') or '')
    meta = payload.get('data') if isinstance(payload.get('data'), dict) else {}
    display_name = str(payload.get('displayName') or meta.get('display_name') or '').strip()
    app_id = str(payload.get('appId') or 'toan9').strip() or 'toan9'

    status, res = supabase_rpc(supabase_url, anon_key, 'app_register', {
        'p_username': ident,
        'p_password': password,
        'p_display_name': display_name,
        'p_app_id': app_id,
    })
    if status == 200:
        return 200, {
            'authMode': 'rpc',
            'user': {
                'id': res.get('user_id', ident),
                'username': res.get('username', ident),
                'email': res.get('username', ident),
                'display_name': res.get('display_name', display_name),
            },
            'access_token': res.get('access_token', ''),
            'expires_at': res.get('expires_at', ''),
        }

    # Tương thích ngược nếu DB chưa chạy schema RPC mới nhưng người dùng đăng ký bằng Email
    if res.get('code') == 'SCHEMA_OUTDATED' and '@' in ident:
        leg_status, leg_body = proxy_request(
            f"{supabase_url}/auth/v1/signup",
            'POST',
            {'apikey': anon_key, 'Content-Type': 'application/json'},
            raw,
        )
        return leg_status, _parse_json_bytes(leg_body)
    return status, res


def handle_login(supabase_url, anon_key, raw):
    if not (supabase_url and anon_key):
        return 503, {'error': 'Supabase chưa được cấu hình trong .env / Secrets.'}
    payload = _parse_json_bytes(raw)
    ident = str(payload.get('username') or payload.get('email') or '').strip().lower()
    password = str(payload.get('password') or '')
    app_id = str(payload.get('appId') or 'toan9').strip() or 'toan9'

    status, res = supabase_rpc(supabase_url, anon_key, 'app_login', {
        'p_username': ident,
        'p_password': password,
        'p_app_id': app_id,
    })
    if status == 200:
        return 200, {
            'authMode': 'rpc',
            'user': {
                'id': res.get('user_id', ident),
                'username': res.get('username', ident),
                'email': res.get('username', ident),
                'display_name': res.get('display_name', ident),
            },
            'access_token': res.get('access_token', ''),
            'expires_at': res.get('expires_at', ''),
            'profile': {
                'display_name': res.get('display_name'),
                'theme': res.get('theme'),
                'lesson_progress': res.get('lesson_progress') or {},
                'exam_history': res.get('exam_history') or [],
            },
        }

    # Fallback đăng nhập cho tài khoản GoTrue cũ (nếu có)
    if '@' in ident and res.get('code') in ('INVALID_CREDENTIALS', 'SCHEMA_OUTDATED'):
        leg_status, leg_body = proxy_request(
            f"{supabase_url}/auth/v1/token?grant_type=password",
            'POST',
            {'apikey': anon_key, 'Content-Type': 'application/json'},
            json.dumps({'email': ident, 'password': password}).encode('utf-8'),
        )
        if leg_status == 200:
            return 200, _parse_json_bytes(leg_body)
    return status, res


def handle_get_progress(supabase_url, anon_key, auth_header, user_id='', app_id='toan9'):
    if not (supabase_url and anon_key):
        return 503, {'error': 'Cloud not configured'}
    token = _bearer_token(auth_header)
    if not token:
        return 401, {'error': 'Thiếu token xác thực.', 'code': 'SESSION_EXPIRED'}
    # Token RPC dài 64 ký tự hex (không có dấu '.'), còn JWT GoTrue luôn chứa dấu '.'
    if '.' not in token:
        status, res = supabase_rpc(supabase_url, anon_key, 'app_get_progress', {
            'p_token': token,
            'p_app_id': app_id or 'toan9',
        })
        return (200, [res]) if status == 200 else (status, res)

    url = f"{supabase_url}/rest/v1/user_progress?user_id=eq.{user_id}&select=*"
    status, body = proxy_request(url, 'GET', {
        'apikey': anon_key,
        'Authorization': auth_header,
    })
    try:
        return status, json.loads((body or b'[]').decode('utf-8'))
    except Exception:
        return status, []


def handle_save_progress(supabase_url, anon_key, auth_header, raw):
    if not (supabase_url and anon_key):
        return 503, {'error': 'Cloud not configured'}
    token = _bearer_token(auth_header)
    if not token:
        return 401, {'error': 'Thiếu token xác thực.', 'code': 'SESSION_EXPIRED'}
    payload = _parse_json_bytes(raw)
    if '.' not in token:
        return supabase_rpc(supabase_url, anon_key, 'app_save_progress', {
            'p_token': token,
            'p_app_id': str(payload.get('app_id') or 'toan9'),
            'p_display_name': payload.get('display_name'),
            'p_theme': payload.get('theme'),
            'p_lesson_progress': payload.get('lesson_progress') or {},
            'p_exam_history': payload.get('exam_history') or [],
        })

    legacy_body = {k: v for k, v in payload.items() if k != 'app_id'}
    status, body = proxy_request(
        f"{supabase_url}/rest/v1/user_progress",
        'POST',
        {
            'apikey': anon_key,
            'Authorization': auth_header,
            'Content-Type': 'application/json',
            'Prefer': 'resolution=merge-duplicates',
        },
        json.dumps(legacy_body, ensure_ascii=False).encode('utf-8'),
    )
    return status, (_parse_json_bytes(body) if body else {'ok': status < 400})

def ask_gemini(api_key, model, payload):
    if not api_key:
        return 503, {
            'error': 'Chưa cấu hình GEMINI_API_KEY trong file .env (trên máy) hoặc Streamlit Secrets (trên cloud).'
        }
    question = str(payload.get('question') or '').strip()
    img_b64_raw = str(payload.get('imageBase64') or '').strip()
    img_mime = str(payload.get('imageMimeType') or 'image/jpeg').strip().lower()

    if img_b64_raw.startswith('data:') and ';base64,' in img_b64_raw:
        header_mime, img_b64_raw = img_b64_raw.split(';base64,', 1)
        header_mime = header_mime[5:].strip().lower()
        if header_mime:
            img_mime = header_mime

    clean_b64 = ''.join(img_b64_raw.split())
    if not question and not clean_b64:
        return 400, {'error': 'Vui lòng nhập câu hỏi hoặc chụp/chọn ảnh đề bài.'}

    parts = []
    if clean_b64:
        allowed_mimes = ('image/jpeg', 'image/png', 'image/webp')
        if img_mime not in allowed_mimes:
            return 400, {'error': 'Định dạng ảnh không hợp lệ (chỉ hỗ trợ JPEG, PNG, WEBP).'}
        try:
            decoded_img = base64.b64decode(clean_b64, validate=True)
        except Exception:
            return 400, {'error': 'Dữ liệu ảnh base64 không hợp lệ.'}
        if len(decoded_img) > 6 * 1024 * 1024:
            return 400, {'error': 'Ảnh quá lớn (vượt quá 6 MB). Vui lòng chọn ảnh nhẹ hơn.'}
        parts.append({'inlineData': {'mimeType': img_mime, 'data': clean_b64}})

    question = question[:3000]
    prompt_text = question or (
        'Hãy đọc chính xác đề bài trong ảnh đính kèm rồi thực hiện yêu cầu gia sư theo đúng chế độ đã chọn.'
    )
    if clean_b64 and question:
        prompt_text = f"Đề bài từ ảnh đính kèm và ghi chú của học sinh: {question}"
    parts.append({'text': prompt_text})

    subject_key = str(payload.get('subject') or 'toan9').strip()
    mode_key = str(payload.get('mode') or 'steps').strip()
    subj_desc = SUBJECT_PROMPTS.get(subject_key, SUBJECT_PROMPTS['toan9'])
    mode_desc = MODE_PROMPTS.get(mode_key, MODE_PROMPTS['steps'])

    system_text = (
        f"Bạn là Gia sư AI chuyên môn {subj_desc}. "
        f"Trả lời bằng tiếng Việt súc tích, tự nhiên như giáo viên trực tiếp hướng dẫn trên lớp; đi thẳng vào trọng tâm, không chào hỏi rườm rà hay câu sáo rỗng. "
        f"Dùng chính xác 100% thuật ngữ SGK GDPT 2018 (ví dụ: viết đúng 'phương pháp cộng đại số', tuyệt đối không nhầm chữ; Hóa học dùng danh pháp IUPAC chuẩn). "
        f"Trình bày công thức rõ ràng: KHÔNG dùng các môi trường LaTeX như \\begin{{cases}}, \\begin{{aligned}}, \\begin{{array}}, \\left\\{{; với hệ phương trình, viết gọn trong {{SYS: pt1 ;; pt2}} hoặc liệt kê từng phương trình trên từng dòng rõ ràng. "
        f"KHÔNG bọc số đơn giản hay phép tính cơ bản kiểu $1+1=2$ hoặc $2$ trong dấu $. Hạn chế gạch ngang --- và tiêu đề ### thừa. "
        f"Nếu có ảnh đề bài, chép vắn tắt đề bài nhận diện được rồi mới giải. "
        f"{mode_desc}"
    )
    req_body = json.dumps({
        'systemInstruction': {'parts': [{'text': system_text}]},
        'contents': [{'role': 'user', 'parts': parts}],
        'generationConfig': {'temperature': 0.2, 'maxOutputTokens': 8192},
    }).encode('utf-8')

    req_model = str(payload.get('model') or 'auto').strip()
    if req_model not in ALLOWED_GEMINI_MODELS:
        req_model = 'auto'

    default_model = (model or 'gemini-3.1-pro-preview').strip()
    if req_model == 'auto':
        raw_candidates = [default_model, 'gemini-3.1-pro-preview', 'gemini-3-flash-preview', 'gemini-2.5-flash']
    elif req_model == 'gemini-3.1-pro-preview':
        raw_candidates = ['gemini-3.1-pro-preview', 'gemini-3-flash-preview', 'gemini-2.5-flash']
    elif req_model == 'gemini-3-flash-preview':
        raw_candidates = ['gemini-3-flash-preview', 'gemini-2.5-flash']
    else:
        raw_candidates = ['gemini-2.5-flash', 'gemini-3-flash-preview']

    candidate_models = []
    for m in raw_candidates:
        if m and m not in candidate_models:
            candidate_models.append(m)

    last_status = 502
    last_error = 'Lỗi kết nối Gemini API.'
    for idx, cand_model in enumerate(candidate_models):
        has_next = idx < len(candidate_models) - 1
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{cand_model}:generateContent"
        status, body = proxy_request(
            url,
            'POST',
            {'Content-Type': 'application/json; charset=utf-8', 'x-goog-api-key': api_key},
            req_body,
        )
        try:
            data = json.loads(body.decode('utf-8'))
        except Exception:
            last_status, last_error = status, 'Phản hồi từ Gemini không hợp lệ.'
            if has_next and status in (404, 429, 500, 502, 503):
                continue
            return last_status, {'error': last_error}

        if status >= 400:
            last_status = status
            last_error = (data.get('error') or {}).get('message') or 'Lỗi kết nối Gemini API.'
            if has_next and status in (404, 429, 500, 502, 503):
                continue
            return last_status, {'error': last_error}

        candidates = data.get('candidates') or []
        resp_parts = (((candidates[0] if candidates else {}).get('content') or {}).get('parts') or [])
        visible_parts = [str(p.get('text') or '') for p in resp_parts if not p.get('thought')]
        answer = '\n'.join(visible_parts).strip()
        if not answer:
            answer = '\n'.join(str(p.get('text') or '') for p in resp_parts).strip()
        if not answer:
            last_status, last_error = 502, 'AI không trả về nội dung.'
            if has_next:
                continue
            return last_status, {'error': last_error}
        return 200, {
            'answer': answer,
            'model': cand_model,
            'fallback': cand_model != candidate_models[0],
        }

    return last_status, {'error': last_error}

class SuperMath9Handler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        '.js': 'application/javascript; charset=utf-8',
        '.mjs': 'application/javascript; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.svg': 'image/svg+xml',
        '.json': 'application/json; charset=utf-8',
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def send_json(self, status, payload):
        data = json.dumps(payload, ensure_ascii=False).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def read_body(self):
        length = int(self.headers.get('Content-Length', '0') or 0)
        return self.rfile.read(length) if length > 0 else b''

    def translate_path(self, path):
        clean = path.split('?', 1)[0].split('#', 1)[0].lstrip('/')
        if clean in ('.env', '.env.example', 'server.py', 'app.py'):
            return os.path.join(ROOT_DIR, '__forbidden__')
        return super().translate_path(path)

    def do_GET(self):
        if self.path.startswith('/api/status'):
            maybe_keepalive(SUPABASE_URL, SUPABASE_ANON_KEY, force=False)
            self.send_json(200, {
                'cloudEnabled': bool(SUPABASE_URL and SUPABASE_ANON_KEY),
                'aiEnabled': bool(GEMINI_API_KEY),
            })
            return

        if self.path.startswith('/api/keepalive'):
            status, res = maybe_keepalive(SUPABASE_URL, SUPABASE_ANON_KEY, force=True)
            self.send_json(status, res)
            return

        if self.path.startswith('/api/progress'):
            qs = parse_qs(urlparse(self.path).query)
            user_id = (qs.get('user_id') or [''])[0]
            app_id = (qs.get('app_id') or ['toan9'])[0]
            auth = self.headers.get('Authorization', '')
            status, res = handle_get_progress(SUPABASE_URL, SUPABASE_ANON_KEY, auth, user_id=user_id, app_id=app_id)
            self.send_json(status, res)
            return

        super().do_GET()

    def do_POST(self):
        raw = self.read_body()

        if self.path == '/api/ai/ask':
            status, res = ask_gemini(GEMINI_API_KEY, GEMINI_MODEL, _parse_json_bytes(raw))
            self.send_json(status, res)
            return

        if self.path == '/api/auth/signup':
            status, res = handle_signup(SUPABASE_URL, SUPABASE_ANON_KEY, raw)
            self.send_json(status, res)
            return

        if self.path == '/api/auth/login':
            status, res = handle_login(SUPABASE_URL, SUPABASE_ANON_KEY, raw)
            self.send_json(status, res)
            return

        if self.path == '/api/progress':
            auth = self.headers.get('Authorization', '')
            status, res = handle_save_progress(SUPABASE_URL, SUPABASE_ANON_KEY, auth, raw)
            self.send_json(status, res)
            return

        self.send_json(404, {'error': 'Not found'})

if __name__ == '__main__':
    print(f"Server running at http://127.0.0.1:{PORT}")
    print(f"Cloud Supabase: {'ENABLED' if (SUPABASE_URL and SUPABASE_ANON_KEY) else 'OFFLINE FALLBACK (.env empty)'}")
    print(f"Gemini AI Tutor: {'ENABLED' if GEMINI_API_KEY else 'NEEDS GEMINI_API_KEY IN .env'}")
    ThreadingHTTPServer(('127.0.0.1', PORT), SuperMath9Handler).serve_forever()
