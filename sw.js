// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-f66d71b3cba9
const VERSION = "atlas-f66d71b3cba9";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-CeA3_Aa_.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-B01BMkDj.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-DwSu-2-R.css","assets/aussehen-W0_AhmgO.js","assets/bewegung-seite-BmkCUkzu.js","assets/bilddatei-CFWLbAsx.js","assets/business-B5IswonA.js","assets/business-DL4mIHAt.css","assets/business-gadgets-BswQ6qxy.css","assets/business-gadgets-D8ZNQxRI.js","assets/business-heute-zQn0EPvn.js","assets/business-hintergrund-CIe3tmvC.js","assets/business-hintergrund-CY6ot8M1.css","assets/business-momente-hSS5gvlg.js","assets/business-palette-C4JRGMRt.js","assets/business-seiten-CxQCQldH.js","assets/business-wahl-C3ovAxyV.js","assets/business-wahl-CxqwznUL.css","assets/chat-CklWGeRt.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-GTrnfN3u.js","assets/dauer-B2njCoAh.js","assets/effekte-DyxsEsgK.js","assets/effekte-RQs9kxD_.css","assets/freunde-C1o5BJnn.js","assets/freunde-DGmdejGb.css","assets/gebaeude-B-JQfo4o.js","assets/gemeinsam-D95Dbq71.js","assets/heute-BdxDZmcD.css","assets/heute-V4xtShPv.js","assets/heute-extras-CajJVO0K.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/hinweis-CCDNliSB.js","assets/index-qGkXUENB.js","assets/index-wKdso3mW.css","assets/karteikarten-CWPFM2cC.js","assets/leer-DHDx3ZVw.js","assets/leer-DWtRxUsB.css","assets/lernen-DjwNVlwU.css","assets/lernen-DnireBF0.js","assets/lerntag-DiVPJDI8.js","assets/lernzettel-C9iuBhzi.js","assets/medaillen-BCHLDVLy.js","assets/mehr-CfsBp8CQ.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DOvhiIeY.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DIGjk1TA.js","assets/minime-DRlTB7lq.js","assets/mitschrift-buchdialog-CN7i14fn.js","assets/mitschrift-editor-BwNke0PW.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-BQPMXzUq.js","assets/mitschrift-spur-R3Qd3RD5.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-DgaSKi6U.js","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-Dm9DHEFv.js","assets/push-BBZJxre5.js","assets/rang-CSBp_lNE.js","assets/rangliste-JdwUuYBy.js","assets/reiter-hdgXUbXq.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-BepgfKnf.js","assets/suche-D0O3Hmye.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-B_ewawGR.js","assets/taeglich-DvewFMIB.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-cltnAx4j.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-D4ibXckN.js","assets/vision-AlqppYi8.css","assets/vision-Duxau72h.js","assets/welt-Bw6CF3z1.js","assets/werte-B8hszfBN.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
