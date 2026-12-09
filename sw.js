const CACHE_NAME = "site-clientes-tabata-v3";
const ARQUIVOS_BASE = [
  "./",
  "./index.html",
  "./styles.css",
  "./agendamento.js",
  "./catalogo.js",
  "./radio-pop.js",
  "./manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ARQUIVOS_BASE).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = (req.url || "").toLowerCase();

  if (
    req.method !== "GET" ||
    req.destination === "audio" ||
    url.endsWith(".mp3") ||
    url.endsWith(".aac") ||
    url.endsWith(".ogg") ||
    url.endsWith(".m3u8")
  ) {
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copia = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copia)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
