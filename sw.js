// Keeps a copy of the app on the phone so it opens at once, then checks for updates in the background.
const NAME = "photo-reels-2";
const SHELL = ["./", "songs.js", "gabarito.woff2", "league.woff2", "vt323.woff2", "icon-180.png", "manifest.webmanifest"];
const CHANGES = /\/(index\.html|songs\.js)?$/; // files worth re-checking on every visit
self.addEventListener("install", e => e.waitUntil(caches.open(NAME).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: "no-cache"})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("photo-reels-") && n != NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method != "GET" || u.origin != location.origin) return;
  const fresh = u.searchParams.has("fresh"), key = u.origin + u.pathname.replace(/index\.html$/, "");
  const net = () => fetch(key, {cache: "no-cache"}).then(async r => { if (r.ok) await (await caches.open(NAME)).put(key, r.clone()); return r; });
  if (fresh) return e.respondWith(net());
  e.respondWith(caches.match(key).then(hit => {
    if (!hit) return net();
    if (CHANGES.test(u.pathname) && !u.pathname.endsWith("songs.js")) e.waitUntil(net().catch(() => {}));
    return hit;
  }));
});
