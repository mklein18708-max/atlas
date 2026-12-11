// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-ff67cce38cb0
const VERSION = "atlas-ff67cce38cb0";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-MgYKJWrJ.js","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-ZjiPRp2I.js","assets/aussehen-DwSu-2-R.css","assets/aussehen-ffo9C6jy.js","assets/bewegung-seite-CE_9cKIt.js","assets/bilddatei-CFWLbAsx.js","assets/business-BTyaKmzm.js","assets/business-DtrvEGDB.css","assets/business-gadgets-BswQ6qxy.css","assets/business-gadgets-D8ZNQxRI.js","assets/business-heute-DUE56Ks3.js","assets/business-momente-nKcMKLy6.js","assets/business-palette-BZ7B9dr4.js","assets/business-seiten-B6VitEoY.js","assets/chat-BUwBWayB.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-C2AwrypF.js","assets/dauer-B2njCoAh.js","assets/effekte-ByWgNZGl.js","assets/effekte-RQs9kxD_.css","assets/freunde-DAvN4AT3.js","assets/freunde-DGmdejGb.css","assets/gebaeude-rl-lXHAh.js","assets/gemeinsam-CHn3tVGD.js","assets/heute-BdxDZmcD.css","assets/heute-DGjqni1S.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-UcBYrrKD.js","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/hinweis-CCDNliSB.js","assets/index-9ct-cOKR.js","assets/index-wKdso3mW.css","assets/karteikarten-Dss8rIaJ.js","assets/leer-DWtRxUsB.css","assets/leer-ilWkdJb2.js","assets/lernen-DV-ko8qN.js","assets/lernen-DjwNVlwU.css","assets/lerntag-B4LMY_PS.js","assets/lernzettel-CG8cn6Vl.js","assets/medaillen-BCHLDVLy.js","assets/mehr-K4fxyYrQ.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DS0pTCId.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-Cz98x6U4.js","assets/mindmaps-DDvmISrV.js","assets/minime-BXyXvjPd.js","assets/mitschrift-buchdialog-CgyAT_mK.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-pxTabL-b.js","assets/mitschrift-mappe-C66nlu8i.js","assets/mitschrift-spur-DpAGY2_j.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-BOsM0zbC.js","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-DdQVxIm3.js","assets/push-JkDJDm7B.js","assets/rang-BKg9UX8J.js","assets/rangliste-CvQTlQm7.js","assets/reiter-CExmjQUD.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-CwffFr9a.js","assets/suche-oBdwu-xf.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-C81nsu86.js","assets/taeglich-MvIyNELY.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-Dh813DXC.js","assets/uebersichten-BGUK05f4.js","assets/uebersichten-D-DgyTQr.css","assets/vision-AlqppYi8.css","assets/vision-BPk3tCIM.js","assets/welt-hjqYbsV2.js","assets/werte-DVGRrsZY.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
