// Primero lo guardado: la app instalada abre aunque no haya internet o el sitio ya no exista.
// Cada versión nueva trae otro nombre de CACHE y reemplaza todos los archivos juntos.
const VERSION = 'd72499945a', CACHE = `mudanza-${VERSION}`;
const ARCHIVOS = ['./', 'manifest.json'];
// La página lleva escrita su versión. Si el sitio todavía entrega la anterior, no se guarda nada y se prueba otra vez al volver a abrir.
async function guardar() {
  const c = await caches.open(CACHE);
  await Promise.all(ARCHIVOS.map(async u => {
    const r = await fetch(`${u}?v=${VERSION}`, {cache: 'reload'});
    if (!r.ok || (u === './' && !(await r.clone().text()).includes(VERSION))) throw new Error(`Falta publicar ${u}`);
    await c.put(u, r);
  }));
}
self.addEventListener('install', e => e.waitUntil(guardar().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request.mode === 'navigate' ? './' : e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
