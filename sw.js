// Pearcy's Freeby Jeebies — service worker
//
// Strategy:
//   • App shell (HTML, manifest, icons) is precached and served cache-first.
//     This is what makes the launcher icon open instantly and survives offline.
//   • Everything else (TMDb API, poster images, playimdb.com) goes straight
//     to the network. Caching API responses would mean stale search/browse
//     results and is more trouble than it's worth here.
//
// Bump CACHE_VERSION whenever index.html/manifest/icons change; the activate
// step purges old caches so the new shell takes effect on the next launch.

const CACHE_VERSION = "v2";
const SHELL_CACHE = "shell-" + CACHE_VERSION;
const SHELL_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-512-maskable.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) =>
      // Use individual adds so one missing file doesn't fail the whole install.
      Promise.all(SHELL_FILES.map((f) => cache.add(f).catch(() => null)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((n) => n !== SHELL_CACHE).map((n) => caches.delete(n)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Always go to network for TMDb API + posters and streamimdb streams.
  if (
    url.hostname === "api.themoviedb.org" ||
    url.hostname === "image.tmdb.org" ||
    url.hostname.endsWith("streamimdb.ru") ||
    url.hostname.endsWith("playimdb.com")
  ) {
    return; // let the browser handle it normally
  }

  // For same-origin app-shell requests: cache-first, fall back to network.
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        // Opportunistically update the cache for shell files.
        if (res && res.ok && SHELL_FILES.some((f) => url.pathname.endsWith(f.replace("./", "/")) || url.pathname === "/")) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match("./index.html")))
    );
  }
});
