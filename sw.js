// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-7b31ffb6525f
const VERSION = "atlas-7b31ffb6525f";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-DkSNgFCH.js","assets/aussehen-69bvRUHG.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/business-DSAqI4pj.js","assets/business-GlcaD_D8.css","assets/chat-C66XyrgU.js","assets/chat-VrD27rbp.css","assets/codes-YHySMKAL.js","assets/dauer-B2njCoAh.js","assets/effekte-DE_QgKtX.js","assets/effekte-RQs9kxD_.css","assets/freunde-CFN2tMH2.js","assets/freunde-DGmdejGb.css","assets/gebaeude-B2UjASiv.js","assets/gemeinsam-DQKsfwzl.js","assets/heute-BuXr6olT.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-DdPQ8ivn.js","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/index-BDt-J9BD.css","assets/index-zIIxTwCn.js","assets/karteikarten-vDcrvYkE.js","assets/lernen-B3BjI9_L.css","assets/lernen-CvDzXoHl.js","assets/lerntag-CYixFzly.js","assets/lernzettel-BQp9w09n.js","assets/mehr-SANBa6Zh.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-hWbCfFrE.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DJPbnJ_a.js","assets/minime-y-e8xJmc.js","assets/mitschrift-editor-CUzLnSnf.js","assets/mitschriften-BbICmAlM.js","assets/mitschriften-DVMG-zPu.css","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-DriX35ly.js","assets/rangliste-S0zsXUd2.js","assets/reiter-BqYYARGB.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/stadt-BXSyMotb.js","assets/stadt-rdyMMqJa.css","assets/suche-DrMwF6gN.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-B4YjrWSN.js","assets/taeglich-BYEY9IVs.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-Dxs4pDQ1.js","assets/vision-AlqppYi8.css","assets/vision-UMH4sXdA.js","assets/welt-DArld5py.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
