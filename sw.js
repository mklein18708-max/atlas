// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-10d5b483ed93
const VERSION = "atlas-10d5b483ed93";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-ByoNHD7Z.js","assets/arena-D0Bzf24U.css","assets/aussehen-BBeIVXY5.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/business-DSAqI4pj.js","assets/business-GlcaD_D8.css","assets/chat-B12YepzK.js","assets/chat-VrD27rbp.css","assets/codes-BumhVH_m.js","assets/dauer-B2njCoAh.js","assets/effekte-C3WVW93A.js","assets/effekte-RQs9kxD_.css","assets/freunde-BVqb2LS6.js","assets/freunde-DGmdejGb.css","assets/gebaeude-l5Ea_Urp.js","assets/gemeinsam-jS-dJrrd.js","assets/heute-Ee3h5NXQ.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-_uGkOk84.js","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/index-BDt-J9BD.css","assets/index-DSyyUh3j.js","assets/karteikarten-DdbYJk3B.js","assets/lernen-B3BjI9_L.css","assets/lernen-DrTSDjUa.js","assets/lerntag-C6KE0AlP.js","assets/lernzettel-B75B4bMV.js","assets/mehr-CpJPQCqY.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DKiSu48i.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-BOjQQ468.js","assets/mindmaps-DDvmISrV.js","assets/minime-COABy17v.js","assets/mitschrift-editor-Dbo49xeA.js","assets/mitschriften-CMGnXBJY.js","assets/mitschriften-DVMG-zPu.css","assets/pdf-Dh2eByny.js","assets/planen-BgSP-8d9.js","assets/planen-CxzKYI0P.css","assets/push-BSxFzeTM.js","assets/rangliste-B-QdpLxf.js","assets/reiter-DTi_jwA5.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/stadt-CAeEnZxv.js","assets/stadt-rdyMMqJa.css","assets/suche-BEkvXJwa.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-B8GfA0v7.js","assets/taeglich-C-BhER-J.js","assets/uebersichten-CfuSOYwi.js","assets/uebersichten-D-DgyTQr.css","assets/vision-AlqppYi8.css","assets/vision-CEc4MIlh.js","assets/welt-DpLyI9bq.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
const ZIELE = ['chat', 'freunde', 'arena', 'rangliste'];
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
