// オフラインでも開けるように画面ファイルを保存しておく Service Worker
const CACHE = 'okaimono-v2';
const SHELL = [
  './', './index.html', './config.js', './manifest.webmanifest',
  './cat.png', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const put = (r) => { const c = r.clone(); caches.open(CACHE).then((ca) => ca.put(req, c)); return r; };

  if (url.origin === location.origin) {
    // 自分のファイル：まずネットから最新を取り、つながらなければ保存分を使う
    e.respondWith(fetch(req).then(put).catch(() => caches.match(req, { ignoreSearch: true })));
  } else if (url.hostname === 'www.gstatic.com' || url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    // Firebaseの部品とフォント：保存分を優先
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then(put)));
  }
});
