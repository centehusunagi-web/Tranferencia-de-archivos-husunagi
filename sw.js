// Primero lo guardado: la app instalada abre aunque no haya internet o el sitio ya no exista.
// Cada versión nueva trae otro nombre de CACHE y reemplaza todos los archivos juntos.
const CACHE = 'mudanza-387e25cf65';
const ARCHIVOS = ['./', 'manifest.json', 'icono-192.png', 'icono-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request.mode === 'navigate' ? './' : e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
