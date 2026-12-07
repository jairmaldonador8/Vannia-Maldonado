/* Service worker — Dra. Vannia Maldonado. Bump VERSION to invalidate caches. */
const VERSION = "v2";
const STATIC_CACHE = `vm-static-${VERSION}`;
const IMAGE_CACHE = `vm-images-${VERSION}`;
const PAGE_CACHE = `vm-pages-${VERSION}`;
// The offline shell lives in its own untrimmed cache so eviction can never remove it.
const SHELL_CACHE = `vm-shell-${VERSION}`;
const ALL_CACHES = [SHELL_CACHE, STATIC_CACHE, IMAGE_CACHE, PAGE_CACHE];
const OFFLINE_URL = "/offline";
const PRECACHE = [
  OFFLINE_URL,
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
  "/icons/apple-touch-icon.png",
];
const MAX_STATIC = 120;
const MAX_IMAGES = 60;
const MAX_PAGES = 20;

self.addEventListener("install", (event) => {
  // No automatic skipWaiting: a new worker waits until the page asks for it (see message handler).
  event.waitUntil(caches.open(SHELL_CACHE).then((c) => c.addAll(PRECACHE)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith("vm-") && !ALL_CACHES.includes(k)).map((k) => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING" || event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

async function store(cacheName, request, response, max) {
  const cache = await caches.open(cacheName);
  await cache.put(request, response);
  await trim(cacheName, max);
}

async function cacheFirst(event, request, cacheName, max) {
  const hit = await caches.match(request); // also finds precached shell assets
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) event.waitUntil(store(cacheName, request, res.clone(), max));
  return res;
}

async function staleWhileRevalidate(event, request, cacheName, max) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request);
  const network = fetch(request)
    .then((res) => {
      if (res.ok) event.waitUntil(store(cacheName, request, res.clone(), max));
      return res;
    })
    .catch(() => undefined);
  if (hit) return hit;
  return (await network) || Response.error();
}

async function navigate(event, request) {
  try {
    const res = await fetch(request);
    if (res.ok && res.type === "basic") event.waitUntil(store(PAGE_CACHE, request, res.clone(), MAX_PAGES));
    return res;
  } catch {
    return (
      (await (await caches.open(PAGE_CACHE)).match(request)) ||
      (await (await caches.open(SHELL_CACHE)).match(OFFLINE_URL)) ||
      Response.error()
    );
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const path = url.pathname;
  if (path.startsWith("/api/") || path === "/sw.js") return;

  if (request.mode === "navigate") {
    event.respondWith(navigate(event, request));
  } else if (path.startsWith("/_next/static/") || path.startsWith("/icons/")) {
    event.respondWith(cacheFirst(event, request, STATIC_CACHE, MAX_STATIC));
  } else if (path.startsWith("/_next/image") || path.startsWith("/images/")) {
    event.respondWith(staleWhileRevalidate(event, request, IMAGE_CACHE, MAX_IMAGES));
  }
});
