// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-ace09ccea2b5
const VERSION = "atlas-ace09ccea2b5";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-LPqasGgi.js","assets/aussehen-ByJY0rCR.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/business-D_0SG8G4.js","assets/business-DtrvEGDB.css","assets/business-gadgets-CruuQxUJ.css","assets/business-gadgets-XvjJesKu.js","assets/business-heute-BnjYir2U.js","assets/business-momente-DLnKF7cQ.js","assets/business-palette-DNA4A_hc.js","assets/business-seiten-DL1pgJY_.js","assets/chat-CNe75cQp.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-Bbj6-uWw.js","assets/dauer-B2njCoAh.js","assets/effekte-DOnYEoa5.js","assets/effekte-RQs9kxD_.css","assets/freunde-DGmdejGb.css","assets/freunde-DcT5MDfb.js","assets/gebaeude-DBJsPrPh.js","assets/gemeinsam-S2w3n_fB.js","assets/heute-Ctl6p5hS.js","assets/heute-extras-BHTZYiI8.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/index-BefzK-qm.css","assets/index-CNKza-h3.js","assets/karteikarten-DnsGTp22.js","assets/lernen-B3BjI9_L.css","assets/lernen-BIa9GKfe.js","assets/lerntag-3M2YDWVU.js","assets/lernzettel-baAyXFRf.js","assets/medaillen-BCHLDVLy.js","assets/mehr-BFwwQNm4.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-BYbK2KxT.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DCzcivn_.js","assets/mindmaps-DDvmISrV.js","assets/minime-DM6wbfUF.js","assets/mitschrift-editor-BpGEYuJn.js","assets/mitschriften-DVMG-zPu.css","assets/mitschriften-UnJDIKZW.js","assets/pdf-Dh2eByny.js","assets/planen-CPC80UIG.js","assets/planen-CxzKYI0P.css","assets/push-BSqDMqiM.js","assets/rang-CNXSd53g.js","assets/rangliste-Db3qkQ1F.js","assets/reiter-Cb6hCmkh.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-rIk-VLX7.js","assets/suche-vGYpCfYz.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-CKFAmvt1.js","assets/taeglich-CrjJlMYU.js","assets/uebersichten-B1MxYsSW.js","assets/uebersichten-D-DgyTQr.css","assets/vision-AlqppYi8.css","assets/vision-Cq-Jd3kA.js","assets/welt-B3Dr5bpF.js","assets/werte-B001-ODl.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
// Benachrichtigungen (seit 06.12.2026, je Gerät einschaltbar): Der Hinweis nennt nur, von wem etwas kommt, nie den Inhalt.
const ZIELE = ['chat', 'freunde', 'arena', 'rangliste', 'schach'];
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = {}; }
  const text = typeof d.text === 'string' && d.text ? d.text.slice(0, 160) : 'Neuigkeiten in Atlas';
  const ziel = ZIELE.includes(d.ziel) ? d.ziel : '';
  e.waitUntil(self.registration.showNotification('Atlas', { body: text, tag: text, icon: './icon-192.png', badge: './icon-192.png', lang: 'de', data: { ziel } })
    .then(() => self.clients.matchAll({ type: 'window' }))
    .then((fenster) => { for (const f of fenster) f.postMessage({ atlas: 'push', ziel }); }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const ziel = (e.notification.data && e.notification.data.ziel) || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((fenster) => {
    const f = fenster.find((x) => x.focused) || fenster[0];
    if (f) { f.postMessage({ atlas: 'oeffne', ziel }); return f.focus(); }
    return self.clients.openWindow(ZIELE.includes(ziel) ? './#gemeinsam' : './');
  }));
});
