const C = "fmb-10", F = ["./", "index.html", "styles.css", "exlib.js", "program.js", "fig.js", "how.js", "label.js", "app.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "img/rack.jpg", "img/plates.jpg", "img/dark.jpg", "img/hall.jpg", "img/lines.jpg", "img/kettle.jpg", "img/bar.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(F))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("fmb-") && x !== C && x !== "fmb-fonts").map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url); if (e.request.method !== "GET") return;
  if (/^(fonts\.(googleapis|gstatic)|images\.unsplash)\.com$/.test(u.host)) { e.respondWith(caches.open("fmb-fonts").then(async c => (await c.match(e.request)) || fetch(e.request).then(r => { c.put(e.request, r.clone()); return r; }))); return; }
  if (u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
