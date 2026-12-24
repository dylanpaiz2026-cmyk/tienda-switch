self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copia = r.clone(); caches.open("tienda").then(c => c.put(e.request, copia)); }
      return r;
    }).catch(() => caches.match(e.request))
  );
});
