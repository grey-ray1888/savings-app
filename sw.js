// Keeps a copy of the app on your phone so it opens without internet
const CACHE = "allowance-v1";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(cache => cache.add("./")));
  self.skipWaiting();
});

// Try the internet first so updates arrive, then fall back to the saved copy
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(e.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});