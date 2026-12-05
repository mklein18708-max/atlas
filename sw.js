// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-52f1f1f45725
const VERSION = "atlas-52f1f1f45725";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-HpDPqaug.js","assets/aussehen-CBhvGi9p.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/codes-JfR-Qej9.js","assets/dauer-B2njCoAh.js","assets/effekte-L1wyAA1x.js","assets/effekte-RQs9kxD_.css","assets/freunde-CUAhwmkx.js","assets/freunde-DGmdejGb.css","assets/gebaeude-Did9-Fhy.js","assets/gemeinsam-CXHF-HcU.js","assets/heute-BE106aTv.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-DH10pkdS.js","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/index-BDt-J9BD.css","assets/index-DBqh5ogN.js","assets/karteikarten-CCVWtXlr.js","assets/lernen-B3BjI9_L.css","assets/lernen-Di9iktDG.js","assets/lerntag-w2mvHS2d.js","assets/lernzettel-BClQRrJV.js","assets/mehr-fHUO9uRM.js","assets/mindmap-editor-DdEO-6Sl.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-NQpKVvZ-.js","assets/minime-BBptjq6y.js","assets/mitschrift-editor-Dhp-LX9y.js","assets/mitschriften-DVMG-zPu.css","assets/mitschriften-gMcjRn14.js","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-DbmdtnDO.js","assets/rangliste-CyUo27mZ.js","assets/reiter-MjjoGRxx.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/suche-DJBA6c7Z.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-CV67CxDh.js","assets/taeglich-Sv276WRw.js","assets/uebersichten-BB3RDJCv.js","assets/uebersichten-D-DgyTQr.css","assets/vision-AlqppYi8.css","assets/vision-De_nUvSA.js","assets/welt-DqB33agd.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
