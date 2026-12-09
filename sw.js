// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-9fedf89a9f7d
const VERSION = "atlas-9fedf89a9f7d";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-F66qT4CY.js","assets/aussehen-Cwt0_udt.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/business-DVUwJpcy.js","assets/business-DtrvEGDB.css","assets/business-gadgets-BswQ6qxy.css","assets/business-gadgets-D8ZNQxRI.js","assets/business-heute-DlHqeVe_.js","assets/business-momente-BUDElAP2.js","assets/business-palette-8mrhoE6Q.js","assets/business-seiten-BSg8kI7v.js","assets/chat-BepAXEzj.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-ChQ-KvJg.js","assets/dauer-B2njCoAh.js","assets/effekte-RQs9kxD_.css","assets/effekte-oWXaO38E.js","assets/freunde-DCzh2UlS.js","assets/freunde-DGmdejGb.css","assets/gebaeude-CE4fpSUu.js","assets/gemeinsam-ChAnwPEj.js","assets/heute-BdxDZmcD.css","assets/heute-DXePwZoQ.js","assets/heute-extras-D9nrS17D.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/hinweis-CCDNliSB.js","assets/index-Cm3tD_-2.css","assets/index-DH0Ygryz.js","assets/karteikarten-iXPLPkh5.js","assets/lernen-B3BjI9_L.css","assets/lernen-BKqJBKHj.js","assets/lerntag--Va9tS-d.js","assets/lernzettel-_oRSQgsH.js","assets/medaillen-BCHLDVLy.js","assets/mehr-DtDPNLfm.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-Cfnm1J1y.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-MY8MOu1n.js","assets/minime-mqP2ibkG.js","assets/mitschrift-editor-D8fVm77R.js","assets/mitschriften-DVMG-zPu.css","assets/mitschriften-DX6vYyDe.js","assets/pdf-Dh2eByny.js","assets/planen-BCn8pgEY.js","assets/planen-CxzKYI0P.css","assets/push-EU6Eo_CI.js","assets/rang-WGjzCJ2C.js","assets/rangliste-HUxpo-ZC.js","assets/reiter-DXksii-1.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-DkquxxMg.js","assets/suche-DJlNe7Au.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-C3V43VLP.js","assets/taeglich-DaOmfGVJ.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DbLNWIy6.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-DxRPwoVw.js","assets/vision-AlqppYi8.css","assets/vision-CN0GxChH.js","assets/welt-D23Q9hLO.js","assets/werte-m4ku8j1Q.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
