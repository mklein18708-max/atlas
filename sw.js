// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-98f475bb9b9d
const VERSION = "atlas-98f475bb9b9d";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ampel-CfnyGVMG.js","assets/aussehen-DPih1mBu.js","assets/aussehen-DwSu-2-R.css","assets/codes-CeomP_-t.js","assets/dauer-B2njCoAh.js","assets/effekte-46ZIArnt.css","assets/effekte-BjMZthgz.js","assets/heute-DLiI3z_l.js","assets/heute-extras-DkkZ-RYo.js","assets/heute-extras-_zZc6-9q.css","assets/hintergruende-Dak7GRXl.js","assets/index-ByODH_iR.js","assets/index-DnZ-xOgX.css","assets/karteikarten-CJ6GnsXz.js","assets/lernen-CLKC6xp5.js","assets/lernen-pQWi0MpW.css","assets/lernzettel-Ccqeuo1f.js","assets/mehr-ChaQamqk.js","assets/minime-418x9nJZ.js","assets/planen-BPqG5K2M.css","assets/planen-zZRVuU6j.js","assets/rangliste-BwSIVxrl.js","assets/suche-BmbMxxFl.js","assets/vision-BedcVHK9.css","assets/vision-CXnpY8ER.js","assets/welt-DSI-x8wR.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
