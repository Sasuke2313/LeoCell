// ===== LeoCell · sw.js =====
// Service worker: guarda el juego en el aparato para jugar offline.
// Cada vez que subas cambios, sube el número de versión.

const VERSION = "leocell-v1";

const ARCHIVOS = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./img/leo-normal.png",
  "./img/leo-feliz.png",
  "./img/leo-pensando.png",
  "./img/leo-pista.png",
  "./img/icono-192.png",
  "./img/icono-512.png"
];

// Al instalar: guarda todo el juego en caché
self.addEventListener("install", evento => {
  evento.waitUntil(
    caches.open(VERSION)
      .then(cache => cache.addAll(ARCHIVOS))
      .then(() => self.skipWaiting())
  );
});

// Al activarse: borra las versiones viejas
self.addEventListener("activate", evento => {
  evento.waitUntil(
    caches.keys()
      .then(nombres => Promise.all(
        nombres
          .filter(nombre => nombre !== VERSION)
          .map(nombre => caches.delete(nombre))
      ))
      .then(() => self.clients.claim())
  );
});

// Al pedir un archivo: primero caché, si no está, internet
self.addEventListener("fetch", evento => {
  evento.respondWith(
    caches.match(evento.request).then(guardado => {
      if (guardado) return guardado;
      return fetch(evento.request).then(respuesta => {
        const copia = respuesta.clone();
        caches.open(VERSION).then(cache => cache.put(evento.request, copia));
        return respuesta;
      });
    })
  );
});
