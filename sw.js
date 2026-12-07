// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-df2eaf2a2e3e
const VERSION = "atlas-df2eaf2a2e3e";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ampel-B5mASdqu.js","assets/arena-CjiZXJ1D.js","assets/arena-D0Bzf24U.css","assets/aussehen-CYE9xL66.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/business-Bb3EG4zJ.css","assets/business-dadQ0kIx.js","assets/business-heute-CV98RqxT.js","assets/business-momente-DzRiJBDJ.js","assets/business-palette-Brkl7gN5.js","assets/business-seiten-DL8SxOS-.js","assets/chat-DgnMImJk.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-Caxmf-8A.js","assets/dauer-B2njCoAh.js","assets/effekte-Cu2dfHip.js","assets/effekte-RQs9kxD_.css","assets/freunde-DGmdejGb.css","assets/freunde-clwaZ0Lu.js","assets/gebaeude-DuWb0Hk0.js","assets/gemeinsam-Bgq_sc-q.js","assets/heute-ZoeKPB_W.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-DHgn5V4S.js","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/index-BNLHQIad.js","assets/index-BefzK-qm.css","assets/karteikarten-BIntat39.js","assets/lernen-B3BjI9_L.css","assets/lernen-IQQuWY3_.js","assets/lerntag-1lJz-mcj.js","assets/lernzettel-GF32uY9e.js","assets/medaillen-BCHLDVLy.js","assets/mehr-B8HyLzbG.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-D_1ChUld.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-dhv9c24q.js","assets/minime-DQyQHGmn.js","assets/mitschrift-editor-DX2rvPyx.js","assets/mitschriften-DVMG-zPu.css","assets/mitschriften-x0f4J0DO.js","assets/pdf-Dh2eByny.js","assets/planen-Co-RGeY5.js","assets/planen-CxzKYI0P.css","assets/push-Dy9P0FDZ.js","assets/rang-CIwLqbOZ.js","assets/rangliste-CVo0-2lZ.js","assets/reiter-Cyilx9HN.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-BfCjr7KV.js","assets/suche-Bza1gmxd.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-CrZ69dQT.js","assets/taeglich-ptt9bHFS.js","assets/uebersichten-B6SgSWeD.js","assets/uebersichten-D-DgyTQr.css","assets/vision-AlqppYi8.css","assets/vision-BxfRyOQk.js","assets/welt-D91KOUnr.js","assets/werte-CEDO5fhr.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
