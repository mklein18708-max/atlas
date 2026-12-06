// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-995f2567f3f6
const VERSION = "atlas-995f2567f3f6";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-D8paiJzQ.js","assets/aussehen-D8wifAop.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/codes-DbwrVEj7.js","assets/dauer-B2njCoAh.js","assets/effekte-DPVvK2hu.js","assets/effekte-RQs9kxD_.css","assets/freunde-DGmdejGb.css","assets/freunde-O2mjABB2.js","assets/gebaeude-Dgew_u8b.js","assets/gemeinsam-BVW-zZBZ.js","assets/heute-HLYAFUoK.js","assets/heute-extras-BXsh7rLg.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/index-BDt-J9BD.css","assets/index-CIFvObNB.js","assets/karteikarten-BWfyEFzp.js","assets/lernen-B3BjI9_L.css","assets/lernen-Dl_wq4fv.js","assets/lerntag-CTT6c2zO.js","assets/lernzettel-CCLEp3oY.js","assets/mehr-BgaFuSCm.js","assets/mindmap-editor-BGYJRWV0.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-QmnajBgn.js","assets/minime-B3aUWmfA.js","assets/mitschrift-editor-QtIV1007.js","assets/mitschriften-B8uw3ZO3.js","assets/mitschriften-DVMG-zPu.css","assets/pdf-Dh2eByny.js","assets/planen-BgKoRqGj.js","assets/planen-CxzKYI0P.css","assets/rangliste-VUQADJDd.js","assets/reiter-Cs_B4lnq.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/stadt-rdyMMqJa.css","assets/stadt-vZ5M6ZY-.js","assets/suche-BdMWhQ5I.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-CiPNLeA4.js","assets/taeglich-DSo7iH3M.js","assets/uebersichten-CK3XPTF5.js","assets/uebersichten-D-DgyTQr.css","assets/vision-AlqppYi8.css","assets/vision-C1esbRkE.js","assets/welt-D0ov3sjH.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
