
const CACHE_NAME = "scam-shield-v0.1.0";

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

const APP_PATHS = new Set(
  APP_FILES.map(file =>
    new URL(file, self.registration.scope).pathname
  )
);

// Install the new application cache
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(
        APP_FILES.map(file =>
          new Request(
            new URL(file, self.registration.scope),
            { cache: "reload" }
          )
        )
      )
    )
  );
});

// Remove previous Scam Shield caches
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key =>
            key.startsWith("scam-shield-") &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Network-first with updated offline cache
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET") return;
  if (url.origin !== self.location.origin) return;
  if (!url.href.startsWith(self.registration.scope)) return;
  if (!APP_PATHS.has(url.pathname)) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      try {
        const response = await fetch(request, {
          cache: "no-cache"
        });

        if (response.ok && !response.redirected) {
          try {
            await cache.put(
              url.origin + url.pathname,
              response.clone()
            );
          } catch (error) {
            console.warn("Cache update failed:", error);
          }
        }

        return response;

      } catch (error) {
        const cached = await cache.match(
          url.origin + url.pathname
        );

        if (cached) return cached;

        if (request.mode === "navigate") {
          const fallback = await cache.match(
            new URL("./index.html", self.registration.scope)
          );

          if (fallback) return fallback;
        }

        return Response.error();
      }
    })()
  );
});
