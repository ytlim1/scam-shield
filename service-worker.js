
const CACHE_NAME = "scam-shield-v1.1.2";

const APP_FILES = [
  "./",
  "./index.html",
  "./guide.html",
  "./hidden-link.html",
  "./css/hidden-link.css",
  "./css/playground-card.css",
  "./js/hidden-link-i18n.js",
  "./js/hidden-link.js",
  "./manifest.json",
  "./css/brand.css",
  "./css/styles.css",
  "./js/app.js",
  "./js/i18n.js",
  "./js/analytics.js",
  "./directory.html",
  "./data/directory/au.json",
  "./data/directory/my.json",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/icon-maskable.png",

  // Emergency Assistance — Step 44C
  "./emergency.html",
  "./css/emergency.css",
  "./js/emergency-i18n.js",
  "./js/emergency-content.js",
  "./js/emergency.js",
  "./data/emergency/au.json",
  "./data/emergency/my.json",
      "./check-url.html",
    "./css/check-url.css",
    "./js/url-engine.js",
    "./js/check-url-i18n.js",
    "./js/check-url.js",
  "./investigate.html",
"./css/investigate.css",
"./js/message-rules.js",
"./js/message-engine.js",
"./js/investigation-engine.js",
"./js/investigate-i18n.js",
"./js/investigate.js",
"./js/external-tools.js",
"./js/ai-investigation-i18n.js",
"./js/ai-investigation.js",
"./css/navigation.css",
"./js/update.js",
  "./assets/images/lighthouse.webp",
  "./assets/ui/clipboard.svg",
  "./assets/ui/contacts.svg",
  "./assets/ui/emergency.svg",
  "./assets/ui/home.svg",
  "./assets/ui/investigate.svg",
  "./assets/ui/privacy.svg",
  "./assets/ui/shield.svg",
  "./assets/ui/warning.svg",
  "./css/design-system.css",
  "./css/directory-redesign.css",
  "./css/emergency-redesign.css",
  "./css/home-redesign.css",
  "./css/investigate-redesign.css"
];

const APP_URLS = APP_FILES.map(
  file => new URL(
    file,
    self.registration.scope
  ).href
);

// Install the updated application cache.

self.addEventListener("install", event => {

  event.waitUntil((async () => {

    const cache = await caches.open(CACHE_NAME);

    await cache.addAll(
      APP_URLS.map(
        url => new Request(url, {
          cache: "reload"
        })
      )
    );

    // Wait until all clients of the previous worker have closed.

  })());

});

// Remove outdated ScamPARE caches.

self.addEventListener("activate", event => {

  event.waitUntil((async () => {

    const keys = await caches.keys();

    await Promise.all(
      keys
        .filter(
          key =>
            key.startsWith("scam-shield-") &&
            key !== CACHE_NAME
        )
        .map(
          key => caches.delete(key)
        )
    );

    // Do not take over existing uncontrolled pages.

  })());

});

// Serve cached application files offline.

self.addEventListener("fetch", event => {

  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET") return;

  if (url.origin !== self.location.origin) return;

  if (!url.href.startsWith(
    self.registration.scope
  )) return;

  const cleanURL = url.origin + url.pathname;

  if (!APP_URLS.includes(cleanURL)) return;

  event.respondWith((async () => {

    const cache = await caches.open(CACHE_NAME);

    const cached = await cache.match(cleanURL);

    return cached || fetch(request);

  })());

});
