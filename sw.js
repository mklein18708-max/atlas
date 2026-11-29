// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-21da88d6e3bd
const VERSION = "atlas-21da88d6e3bd";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ampel-COQTbmt_.js","assets/aussehen-BZEtysOg.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/codes-Bq_Ok2PO.js","assets/dauer-B2njCoAh.js","assets/effekte-46ZIArnt.css","assets/effekte-CDeDFdeM.js","assets/heute-BeG_GAts.js","assets/heute-extras-B2dZ87EB.js","assets/heute-extras-_zZc6-9q.css","assets/hintergruende-Dak7GRXl.js","assets/index-CNDTfdIR.css","assets/index-CURq1IQY.js","assets/karteikarten-e71FhHGo.js","assets/lernen-Bcz9h05V.js","assets/lernen-pQWi0MpW.css","assets/lernzettel-D4lSjcXQ.js","assets/mehr-CCR9WCuN.js","assets/minime-DL5g4zqT.js","assets/mitschrift-editor-Dhm3Lmt0.js","assets/mitschriften-DC8ni1gb.css","assets/mitschriften-DkjIkAQk.js","assets/planen-BCi5oqgE.css","assets/planen-ByAyZA5a.js","assets/rangliste-CwvDIVZm.js","assets/suche-DhH2e1PB.js","assets/vision-BedcVHK9.css","assets/vision-D1hifpAl.js","assets/welt-Ay8aTIPJ.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
