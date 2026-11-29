// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-500daa65bc95
const VERSION = "atlas-500daa65bc95";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ampel-B2HrRQdc.js","assets/arena-CxjVkxyd.css","assets/arena-DMdk0vvG.js","assets/aussehen-BDW_cNhr.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/codes-C21SBw57.js","assets/dauer-B2njCoAh.js","assets/effekte-46ZIArnt.css","assets/effekte-vqoeHNjH.js","assets/heute-extras-DJG6EtB1.js","assets/heute-extras-_zZc6-9q.css","assets/heute-wsWpgSPP.js","assets/hintergruende-Dak7GRXl.js","assets/index-000JkXcx.js","assets/index-CNDTfdIR.css","assets/karteikarten-BvVuV7IV.js","assets/lernen-BsccXfW-.js","assets/lernen-pQWi0MpW.css","assets/lernzettel-BiOrns89.js","assets/mehr-Cy5rpE57.js","assets/minime-C55t6J7h.js","assets/mitschrift-editor-p5fnti4C.js","assets/mitschriften-CdJ7Sbdc.js","assets/mitschriften-DC8ni1gb.css","assets/planen-BCi5oqgE.css","assets/planen-DlTrGx9Z.js","assets/rangliste-VVXBzWt7.js","assets/suche-CU8csdTE.js","assets/vision-BedcVHK9.css","assets/vision-XHqfLCmF.js","assets/welt-zE30t3yU.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
