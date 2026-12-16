// Guarda toda la carta en el teléfono en la primera visita; luego funciona sin internet.
// Cuando cambies la carta, sube el número de VERSION para que los teléfonos bajen la nueva.
const VERSION = "el-weekend-v1";
const ARCHIVOS = [
  "./",
  "fonts/archivo-latin-1.woff2",
  "fonts/archivo-latin-ext-0.woff2",
  "fonts/figtree-latin-3.woff2",
  "fonts/figtree-latin-ext-2.woff2",
  "fonts/fonts.css",
  "icono-180.png",
  "icono-192.png",
  "icono-512.png",
  "img/aji.webp",
  "img/cebolla.webp",
  "img/chungo-anim.webp",
  "img/langostino.webp",
  "img/langui-anim.webp",
  "img/limon-anim.webp",
  "img/limon.webp",
  "img/pescado.webp",
  "img/pulpin-anim.webp",
  "index.html",
  "logo.webp",
  "manifest.webmanifest",
  "trio-marino.webp",
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Primero intenta la versión nueva (si hay señal); si no hay internet, usa la guardada.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok && new URL(e.request.url).origin === location.origin) { const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("./")))
  );
});
