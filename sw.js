const CACHE_NAME = "bingustube-shell-v2";
const APP_SHELL = ["/", "/styles.css", "/app.js", "/favicon.svg", "/manifest.webmanifest", "/assets/fonts/YouTubeSans-Bold.ttf", "/assets/icons-raster/volume-off.png", "/assets/icons-raster/volume-on.png", "/assets/icons-raster/upload.png", "/assets/icons-raster/plus.png", "/assets/icons-raster/pause.png", "/assets/icons-raster/youtube-mark.png", "/assets/icons-raster/check.png", "/assets/icons-raster/info.png", "/assets/icons-raster/video.png", "/assets/icons-raster/bell.png", "/assets/icons-raster/more.png", "/assets/icons-raster/share.png", "/assets/icons-raster/profile.png", "/assets/icons-raster/search.png", "/assets/icons-raster/microphone.png", "/assets/icons-raster/download.png", "/assets/icons-raster/chevron-down.png", "/assets/icons-raster/globe.png", "/assets/icons-raster/timer.png", "/assets/icons-raster/scissors.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key.startsWith("bingustube-shell-") && key !== CACHE_NAME)
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then((response) => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put("/", clone));
        }
        return response;
      }).catch(async () => (await caches.match(request)) || (await caches.match("/")))
    );
    return;
  }

  if (APP_SHELL.includes(url.pathname)) {
    event.respondWith(
      fetch(request).then((response) => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
        }
        return response;
      }).catch(async () => await caches.match(request))
    );
  }
});
