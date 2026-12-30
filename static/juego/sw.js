// Guarda el juego en el dispositivo para abrirlo sin internet. «npm run build» llena la versión y la lista de archivos.
const VERSION = '1.3.0-c65986e550';
const ARCHIVOS = ["manifest.webmanifest","iconos/icono-32.png","iconos/icono-192.png","iconos/icono.svg"];
const PREFIJO = 'numerical-nightmare-';
const CAJA = PREFIJO + VERSION;
const JUEGO = 'index.html';

/** La página del juego, siempre la de esta versión. Primero intenta con la que el navegador acaba de descargar, para no gastar datos dos veces. */
async function pagina() {
  for (const [ruta, cache] of [['./', 'default'], [JUEGO, 'default'], ['./', 'no-cache'], [JUEGO, 'reload']]) {
    const r = await fetch(ruta, { cache });
    if (!r.ok) continue;
    const texto = await r.text();
    if (texto.includes(VERSION)) return new Response(texto, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
  throw new Error('No se encontró la página de la versión ' + VERSION);
}

self.addEventListener('install', (e) => e.waitUntil((async () => {
  const caja = await caches.open(CAJA);
  await caja.put(JUEGO, await pagina());
  await caja.addAll(ARCHIVOS.map((a) => new Request(a, { cache: 'no-cache' })));
})()));

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const c of await caches.keys()) if (c.startsWith(PREFIJO) && c !== CAJA) await caches.delete(c);
})()));

self.addEventListener('message', (e) => { if (e.data === 'actualizar') self.skipWaiting(); });

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url), base = new URL(self.registration.scope).pathname;
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const juego = e.request.mode === 'navigate' && [base, base + JUEGO].includes(url.pathname);
  e.respondWith((async () => (await (await caches.open(CAJA)).match(juego ? JUEGO : e.request, { ignoreSearch: true })) ?? fetch(e.request))());
});
