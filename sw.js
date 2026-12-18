/* Service worker del Diagnóstico AgenticOS.
   Guarda la app para que abra sin conexión. Cambia VERSION en cada despliegue. */
var VERSION = "diag-v2-2026-12-18b";
var PRECACHE = [
  "./", "index.html", "manifest.webmanifest",
  "fonts/fonts.css", "fonts/inter-latin.woff2", "fonts/inter-tight-latin.woff2",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png", "icons/isotipo.svg"
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(PRECACHE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  /* La página: primero la red (para ver cambios), si no hay red, la copia guardada. */
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(function (res) {
      var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put("index.html", copy); });
      return res;
    }).catch(function () { return caches.match("index.html"); }));
    return;
  }
  /* Lo demás: la copia guardada y, si no está, la red. */
  e.respondWith(caches.match(req).then(function (hit) { return hit || fetch(req); }));
});
