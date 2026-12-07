// BUILD_ID is replaced with a timestamp at build time (see vite.config.ts), so sw.js
// changes byte-for-byte on every deploy and browsers detect the new version.
const BUILD_ID = '1796647665999';
const CACHE = 'christmas-' + BUILD_ID;

self.addEventListener('install', (e) => {
  // No skipWaiting here: the page asks for activation (SKIP_WAITING) when the user taps Reload.
  // Pre-cache the shell so the app works offline after the first load.
  e.waitUntil(
    caches.open(CACHE).then((c) =>
      c.addAll(['./', './manifest.webmanifest']).catch(() => {})
    )
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;
  if (new URL(req.url).pathname.includes('/icons/')) return; // icons always come straight from the network
  if (req.headers.has('range')) return; // let audio/video stream normally

  const isHashedAsset = new URL(req.url).pathname.includes('/assets/');
  if (isHashedAsset) {
    // Filenames contain content hashes, so cache-first is safe and fast.
    e.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
            return res;
          })
      )
    );
    return;
  }

  // HTML, manifest, media, etc.: network first, revalidating past the HTTP cache.
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('./')))
  );
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});
