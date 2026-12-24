/**
 * sw.js: permite usar la guía sin conexión.
 * Estrategia: primero la red, para mostrar siempre la última versión
 * publicada; si no hay red, la copia guardada en la última visita.
 */
const CACHE = "recertificacion-mi";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("message", (e) => {
  if (e.data && e.data.guardar) e.waitUntil(caches.open(CACHE).then((c) => c.addAll(e.data.guardar)));
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        if (r.ok) {
          const copia = r.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copia));
        }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("./")))
  );
});
