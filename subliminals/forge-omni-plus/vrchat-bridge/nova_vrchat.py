#!/usr/bin/env python3
"""Nova's VRChat link: lets the subliminal studio (Forge Omni Plus / Front Stage's 🌀 Forge tab) take pictures in VRChat.

It only runs while you want it to:
  - nothing starts with Windows; double-click "Start Nova VRChat.bat" (or the 📸 tab's Turn on link) to start it
  - the 📸 tab's Off switch stops it right away (it closes VRChat's camera and quits)
  - if the studio stops talking to it for IDLE_MIN minutes (tab closed, PC asleep), it quits by itself
  - closing this window stops it too

What it does: listens on http://127.0.0.1:9070 (this PC only) and turns the studio's clicks into VRChat OSC messages on
127.0.0.1:9000 (VRChat's camera: photo mode, selfie/look-at-me, zoom, capture; and the chatbox). It also reads the
newest photos from your VRChat pictures folder so the studio can show them or use them as visuals. It never deletes
or changes a photo. Python 3 standard library only, no installs.

VRChat needs OSC on: Action menu > Options > OSC > Enabled. The camera must be allowed to open (it opens in Photo mode).
"""
import json, os, socket, struct, sys, threading, time, mimetypes, pathlib, urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

VERSION = '1.0'
PORT = int(os.environ.get('NOVA_VRC_PORT', '9070'))
VRC_HOST, VRC_PORT = '127.0.0.1', int(os.environ.get('NOVA_VRC_OSC', '9000'))
IDLE_MIN = float(os.environ.get('NOVA_VRC_IDLE', '15'))


def photos_dir():
    if os.environ.get('NOVA_VRC_PHOTOS'): return pathlib.Path(os.environ['NOVA_VRC_PHOTOS'])
    home = pathlib.Path.home()
    for c in (home / 'Pictures' / 'VRChat', home / 'OneDrive' / 'Pictures' / 'VRChat', home / 'OneDrive' / 'Bilder' / 'VRChat'):
        if c.exists(): return c
    return home / 'Pictures' / 'VRChat'


PHOTOS = photos_dir()
IMG = ('.png', '.jpg', '.jpeg', '.webp')

# ---------- OSC (just the bits VRChat's camera and chatbox need) ----------
def _pad(b): return b + b'\0' * (4 - len(b) % 4)
def osc(address, *args):
    tags, data = ',', b''
    for a in args:
        if a is True: tags += 'T'
        elif a is False: tags += 'F'
        elif isinstance(a, int): tags += 'i'; data += struct.pack('>i', a)
        elif isinstance(a, float): tags += 'f'; data += struct.pack('>f', a)
        else: tags += 's'; data += _pad(str(a).encode('utf-8'))
    return _pad(address.encode()) + _pad(tags.encode()) + data

sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
def send(address, *args):
    sock.sendto(osc(address, *args), (VRC_HOST, VRC_PORT))
    log(f'→ VRChat {address} {" ".join(map(str, args))}')

def log(msg): print(time.strftime('%H:%M:%S'), msg, flush=True)

# ---------- photos ----------
def newest(n=12):
    if not PHOTOS.exists(): return []
    files = [p for p in PHOTOS.rglob('*') if p.suffix.lower() in IMG and p.is_file()]
    files.sort(key=lambda p: p.stat().st_mtime, reverse=True)
    return [{'name': p.relative_to(PHOTOS).as_posix(), 'at': int(p.stat().st_mtime * 1000), 'size': p.stat().st_size} for p in files[:n]]

def wait_new(since, timeout):
    """VRChat writes the photo a moment after Capture; wait for a file newer than `since` that has stopped growing."""
    end = time.time() + timeout
    while time.time() < end:
        got = [x for x in newest(4) if x['at'] / 1000 > since]
        if got:
            p = PHOTOS / got[0]['name']; s = p.stat().st_size; time.sleep(0.4)
            if p.stat().st_size == s and s > 0: return got[0]
        time.sleep(0.3)
    return None

def safe_photo(name):
    p = (PHOTOS / name).resolve()
    if PHOTOS.resolve() not in p.parents or p.suffix.lower() not in IMG or not p.is_file(): return None
    return p

# ---------- state ----------
last_seen = time.time()
shot_lock = threading.Lock()
camera_open = False
server = None

def camera(mode):
    global camera_open
    send('/usercamera/Mode', {'off': 0, 'photo': 1, 'stream': 2, 'drone': 6}.get(mode, 1))
    camera_open = mode != 'off'

def snap(o):
    with shot_lock:
        since = time.time() - 0.5
        if not camera_open or o.get('reopen'): camera('photo'); time.sleep(0.6)
        if 'selfie' in o: send('/usercamera/LookAtMe', bool(o['selfie']))
        if isinstance(o.get('zoom'), (int, float)): send('/usercamera/Zoom', float(max(20, min(150, o['zoom']))))
        if o.get('hideUI', True): send('/usercamera/ShowUIInCamera', False)
        delayed = bool(o.get('delay'))
        send('/usercamera/CaptureDelayed' if delayed else '/usercamera/Capture', True)
        photo = wait_new(since, 14 if delayed else 7)
        return {'ok': True, 'photo': photo, 'hint': None if photo else f'VRChat got the click, but no new photo showed up in {PHOTOS}. Is VRChat open with OSC on?'}

def shutdown(reason):
    log(f'Turning off ({reason}).')
    try:
        if camera_open: send('/usercamera/Close', True)
    except Exception: pass
    threading.Thread(target=server.shutdown, daemon=True).start()

def idle_watch():
    while True:
        time.sleep(20)
        if time.time() - last_seen > IDLE_MIN * 60: shutdown(f'no word from the studio for {IDLE_MIN:g} minutes'); return

# ---------- HTTP ----------
class H(BaseHTTPRequestHandler):
    server_version = 'NovaVRChat/' + VERSION
    def log_message(self, *a): pass
    def cors(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Access-Control-Allow-Private-Network', 'true')
    def reply(self, code, obj):
        b = json.dumps(obj).encode()
        self.send_response(code); self.cors(); self.send_header('Content-Type', 'application/json'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_OPTIONS(self):
        self.send_response(204); self.cors(); self.send_header('Content-Length', '0'); self.end_headers()
    def host_ok(self):
        # only answer pages that call us by our loopback name, so a web page can't reach us through DNS rebinding
        h = (self.headers.get('Host') or '').split(':')[0]
        return h in ('127.0.0.1', 'localhost')
    def do_GET(self):
        global last_seen
        if not self.host_ok(): return self.reply(403, {'error': 'host'})
        last_seen = time.time()
        u = urllib.parse.urlparse(self.path); q = urllib.parse.parse_qs(u.query)
        if u.path == '/status':
            return self.reply(200, {'ok': True, 'app': 'nova-vrchat', 'version': VERSION, 'photos': str(PHOTOS), 'photosFound': PHOTOS.exists(), 'idleMin': IDLE_MIN, 'camera': camera_open, 'osc': f'{VRC_HOST}:{VRC_PORT}'})
        if u.path == '/photos':
            n = max(1, min(60, int((q.get('n') or ['12'])[0] or 12)))
            return self.reply(200, {'photos': newest(n)})
        if u.path == '/photo':
            p = safe_photo((q.get('name') or [''])[0])
            if not p: return self.reply(404, {'error': 'no such photo'})
            b = p.read_bytes()
            self.send_response(200); self.cors(); self.send_header('Content-Type', mimetypes.guess_type(p.name)[0] or 'image/png'); self.send_header('Content-Length', str(len(b))); self.send_header('Cache-Control', 'max-age=3600'); self.end_headers(); self.wfile.write(b); return
        self.reply(404, {'error': 'unknown'})
    def do_POST(self):
        global last_seen
        if not self.host_ok(): return self.reply(403, {'error': 'host'})
        last_seen = time.time()
        n = int(self.headers.get('Content-Length') or 0)
        try: o = json.loads(self.rfile.read(n) or b'{}') if n else {}
        except Exception: return self.reply(400, {'error': 'bad json'})
        p = urllib.parse.urlparse(self.path).path
        try:
            if p == '/snap': return self.reply(200, snap(o))
            if p == '/camera': camera(str(o.get('mode', 'photo'))); return self.reply(200, {'ok': True, 'camera': camera_open})
            if p == '/chat':
                t = ' '.join(str(o.get('text', '')).split())[:144]
                if not t: return self.reply(400, {'error': 'empty'})
                send('/chatbox/input', t, True, bool(o.get('sound', False))); return self.reply(200, {'ok': True, 'sent': t})
            if p == '/off': self.reply(200, {'ok': True, 'off': True}); shutdown('turned off from the studio'); return
        except OSError as e:
            return self.reply(502, {'error': f'could not reach VRChat: {e}'})
        self.reply(404, {'error': 'unknown'})


def main():
    global server
    try: server = ThreadingHTTPServer(('127.0.0.1', PORT), H)
    except OSError:
        log(f'Port {PORT} is busy. Nova\'s VRChat link is probably already on.'); time.sleep(4); return
    threading.Thread(target=idle_watch, daemon=True).start()
    log(f"💖 Nova's VRChat link is ON at http://127.0.0.1:{PORT}")
    log(f'   Photos folder: {PHOTOS}' + ('' if PHOTOS.exists() else '  (not found yet; it appears after your first VRChat photo)'))
    log(f'   Turns itself off after {IDLE_MIN:g} idle minutes, from the studio\'s Off switch, or when you close this window.')
    try: server.serve_forever()
    except KeyboardInterrupt: shutdown('Ctrl+C')
    log('Off. Nothing of Nova is running now. 💤')

if __name__ == '__main__': main()
