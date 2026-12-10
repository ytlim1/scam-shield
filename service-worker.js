
const CACHE_NAME = "scam-shield-v0.1.1";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/styles.css",
  "./js/app.js",
  "./js/i18n.js",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/icon-maskable.png"
];

const APP_URLS = APP_FILES.map(file =>
  new URL(file, self.registration.scope).href
);

// Install and cache the complete application
self.addEventListener("install", event => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      await cache.addAll(
        APP_URLS.map(url =>
          new Request(url, { cache: "reload" })
        )
      );

      await self.skipWaiting();
    })()
  );
});

// Activate and remove outdated caches
self.addEventListener("activate", event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter(key =>
            key.startsWith("scam-shield-") &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      );

      await self.clients.claim();
    })()
  );
});

// Serve the cached application shell
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET") return;
  if (url.origin !== self.location.origin) return;
  if (!url.href.startsWith(self.registration.scope)) return;

  const cleanURL = url.origin + url.pathname;

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);

        const cached = await cache.match(
          new URL("./index.html", self.registration.scope)
        );

        return cached || fetch(request);
      })()
    );

    return;
  }

  if (!APP_URLS.includes(cleanURL)) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(cleanURL);

      return cached || fetch(request);
    })()
  );
});
