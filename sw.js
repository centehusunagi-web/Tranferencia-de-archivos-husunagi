// Primero lo guardado: la app instalada abre aunque no haya internet o el sitio ya no exista.
// Cada versión nueva trae otro nombre de CACHE y reemplaza todos los archivos juntos.
const CACHE = 'mudanza-bcc8395d82';
const ARCHIVOS = ['./', 'manifest.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request.mode === 'navigate' ? './' : e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
