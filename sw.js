// Kül Adası: yalnız sayfa açılışına bakar, oyun dosyalarına karışmaz. İnternet yoksa kısa bir bilgi gösterir.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response('<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kül Adası</title><body style="margin:0;height:100vh;display:grid;place-content:center;gap:14px;text-align:center;background:#0a181c;color:#efe7d2;font:18px sans-serif"><b style="font-size:26px">İnternet yok</b><span>Bağlantın gelince oyun açılır.</span><button onclick="location.reload()" style="font:inherit;padding:12px 20px;background:#b8432c;color:#fff;border:0">Yeniden dene</button></body></html>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
