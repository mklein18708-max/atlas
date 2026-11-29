// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-ef8e87361729
const VERSION = "atlas-ef8e87361729";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ampel-CBIbLJZe.js","assets/aussehen-BmWyTT3y.js","assets/aussehen-DwSu-2-R.css","assets/dauer-B2njCoAh.js","assets/effekte-46ZIArnt.css","assets/effekte-Cr7JCYB_.js","assets/heute-BhZ6WWAu.js","assets/heute-extras-Cka5EB2x.js","assets/heute-extras-_zZc6-9q.css","assets/index-BFILUY16.css","assets/index-BUiwm8AZ.js","assets/karteikarten-CLzAoYbJ.js","assets/lernen-5gUrcWEY.js","assets/lernen-pQWi0MpW.css","assets/lernzettel-C0XZL2ag.js","assets/mehr-DE_N0X4R.js","assets/minime-D77A5YTa.js","assets/planen-B8UkfLF8.js","assets/planen-BPqG5K2M.css","assets/rangliste-Bx_PrgGc.js","assets/suche-CkAFRJ1n.js","assets/vision-BedcVHK9.css","assets/vision-DQL51U8K.js","assets/welt-DDcqNdZ-.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: 'reload' })))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('atlas-') && n !== VERSION).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
// Stilles Update: Atlas sagt Bescheid, wenn der neue Stand übernommen werden darf (nur auf dem Anmeldebildschirm).
self.addEventListener('message', (e) => { if (e.data === 'aktivieren') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const anfrage = e.request;
  if (anfrage.method !== 'GET' || new URL(anfrage.url).origin !== self.location.origin) return;
  if (anfrage.mode === 'navigate') {
    e.respondWith(caches.open(VERSION).then((c) => c.match('./', { ignoreVary: true })).then((r) => r || fetch(anfrage)));
    return;
  }
  e.respondWith(caches.match(anfrage, { ignoreSearch: true, ignoreVary: true }).then((r) => r || fetch(anfrage)));
});
