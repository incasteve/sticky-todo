const CACHE = "sticky-todo-pwa-v13-material3-effort-hover";
const ASSETS = ["./", "./index.html", "./sticky-todo.html", "./app.css", "./app.js", "./manifest.webmanifest", "./todolist-favicon.ico", "./icon-192.png", "./icon-512.png", "./icon-192.webp", "./icon-512.webp"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS.map(url => new Request(url, {cache: "reload"})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("sticky-todo-pwa-") && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  const path = new URL(request.url).pathname;
  const scope = new URL(self.registration.scope).pathname;
  if (!path.startsWith(scope)) return;
  // Network-first for app files: avoids loading stale JS/CSS after an update.
  if (!ASSETS.some(asset => new URL(asset, self.registration.scope).pathname === path)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    } catch {
      return (await cache.match(request, {ignoreSearch: true})) ||
        (request.mode === "navigate" ? await cache.match("./index.html") : undefined) ||
        Response.error();
    }
  })());
});
