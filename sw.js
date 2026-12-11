// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-268d88c8e059
const VERSION = "atlas-268d88c8e059";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-B_iE3l05.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-C7Cabf0g.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-C2U1wnp6.js","assets/aussehen-DwSu-2-R.css","assets/bewegung-seite-KLrV0e6q.js","assets/bilddatei-CFWLbAsx.js","assets/business-RBu5FYP7.js","assets/business-WGKpnTSv.css","assets/business-gadgets-BswQ6qxy.css","assets/business-gadgets-D8ZNQxRI.js","assets/business-heute-DHrEEpoG.js","assets/business-hintergrund-CIe3tmvC.js","assets/business-hintergrund-CY6ot8M1.css","assets/business-momente-hOeTump1.js","assets/business-palette-C0ha8Hg4.js","assets/business-seiten-BVXqAYEm.js","assets/chat-ChlXaT0H.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-CB32doxH.js","assets/dauer-B2njCoAh.js","assets/effekte-3fvfP0_m.js","assets/effekte-RQs9kxD_.css","assets/freunde-DGmdejGb.css","assets/freunde-e-tMT-o4.js","assets/gebaeude-Ip57XPG0.js","assets/gemeinsam-CfMclq9J.js","assets/heute-BdxDZmcD.css","assets/heute-CPJDgvwV.js","assets/heute-extras-C3djIvca.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/hinweis-CCDNliSB.js","assets/index-FxwyDG-P.js","assets/index-wKdso3mW.css","assets/karteikarten-wifxR8vb.js","assets/leer-DWtRxUsB.css","assets/leer-gzuAreqL.js","assets/lernen-DjwNVlwU.css","assets/lernen-DrgNS2k0.js","assets/lerntag-BsLHSZJn.js","assets/lernzettel-a_0YTnTl.js","assets/medaillen-BCHLDVLy.js","assets/mehr-DIro1Mti.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-C3RWHBm0.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-CZH9OpL_.js","assets/mindmaps-DDvmISrV.js","assets/minime-CRDaXSf6.js","assets/mitschrift-buchdialog-PabtTA5F.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-rILvgx9O.js","assets/mitschrift-mappe-VnM9Up0t.js","assets/mitschrift-spur-Bni9BwdH.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-BLHn-Q3f.js","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-DlXFLBgQ.js","assets/push-BB3FysNa.js","assets/rang-DOsDMhE2.js","assets/rangliste-B7rg6niP.js","assets/reiter-Es8XHDCL.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-BlFVYh--.js","assets/suche-BE15tanw.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BAoJZio5.js","assets/taeglich-CIopt5S1.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DdMThgWg.js","assets/uebersichten-CfWEylWG.js","assets/uebersichten-D-DgyTQr.css","assets/vision-AlqppYi8.css","assets/vision-BdScsrhi.js","assets/welt-Byx99fJ9.js","assets/werte-DOcJSET1.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
