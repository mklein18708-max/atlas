// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-4f8e737720b1
const VERSION = "atlas-4f8e737720b1";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-B7Y83gpo.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-BhgXoG_x.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-C7-mnZxN.js","assets/aussehen-DwSu-2-R.css","assets/bewegung-seite-DUpHEPO9.js","assets/bilddatei-CFWLbAsx.js","assets/business-BXCx4wyK.js","assets/business-DL4mIHAt.css","assets/business-gadgets-BswQ6qxy.css","assets/business-gadgets-D8ZNQxRI.js","assets/business-heute-Bhsd2ggv.js","assets/business-hintergrund-CIe3tmvC.js","assets/business-hintergrund-CY6ot8M1.css","assets/business-momente-TbwE3mi4.js","assets/business-palette-CIG8rgra.js","assets/business-seiten-BVBNtqJf.js","assets/business-wahl-09ulBaZJ.js","assets/business-wahl-CxqwznUL.css","assets/chat-EYpRpis7.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-BcYc7XU1.js","assets/dauer-B2njCoAh.js","assets/effekte-BnFCYCh9.js","assets/effekte-RQs9kxD_.css","assets/freunde-CsToi8Lq.js","assets/freunde-DGmdejGb.css","assets/gebaeude-Pxleu9oJ.js","assets/gemeinsam-D1oHwQ-s.js","assets/heute-B2T23mSI.js","assets/heute-BdxDZmcD.css","assets/heute-extras-ChkN1HI_.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/hinweis-CCDNliSB.js","assets/index-kua1-daB.js","assets/index-wKdso3mW.css","assets/karteikarten-h13S6NQ3.js","assets/leer-DWtRxUsB.css","assets/leer-D_u3HrBV.js","assets/lernen-Da-HPWJ3.js","assets/lernen-DjwNVlwU.css","assets/lerntag-CCiwgNMp.js","assets/lernzettel-3D8M4gdZ.js","assets/medaillen-BCHLDVLy.js","assets/mehr-R8XkSPO9.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-C2ykf_0K.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DM2X4bo1.js","assets/minime-BeMZUOUn.js","assets/mitschrift-buchdialog-DlhShRip.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-rOYaBEc1.js","assets/mitschrift-mappe-DuAOIwSC.js","assets/mitschrift-spur-DL5dZoxb.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-MsdM9A4_.js","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-qIubkric.js","assets/push-BaPV8HY_.js","assets/rang-DpU7Tog1.js","assets/rangliste-CqU8rkAC.js","assets/reiter-DPztxsll.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-CmdWoRlU.js","assets/suche-8j5_QQ8a.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BOux6zCB.js","assets/taeglich-R9WIkC0z.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-dWLAopUt.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-jTZjCHUU.js","assets/vision-AlqppYi8.css","assets/vision-tRY6jc-W.js","assets/welt-yfqs7WoY.js","assets/werte-CjKfBWj8.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
