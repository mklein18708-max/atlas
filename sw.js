// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-070e95b0871d
const VERSION = "atlas-070e95b0871d";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-DHAWCLer.js","assets/aussehen-DwSu-2-R.css","assets/aussehen-Dyj1j6A9.js","assets/bilddatei-CFWLbAsx.js","assets/business-DSAqI4pj.js","assets/business-GlcaD_D8.css","assets/chat-CvDA1D2z.js","assets/chat-VrD27rbp.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-BXfVIJwz.js","assets/dauer-B2njCoAh.js","assets/effekte-BKBjFnZU.js","assets/effekte-RQs9kxD_.css","assets/freunde-DGmdejGb.css","assets/freunde-DkuBbQHy.js","assets/gebaeude-C2h9NvcR.js","assets/gemeinsam-Dli5DFvM.js","assets/heute-D7O_dqOT.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-DPZxcC6D.js","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/index-B9WAhOQN.js","assets/index-BDt-J9BD.css","assets/karteikarten-C-fU3b1K.js","assets/lernen-B3BjI9_L.css","assets/lernen-_f21J4UO.js","assets/lerntag-Bu2rzMVA.js","assets/lernzettel-DJq-nNTe.js","assets/mehr-DwvVwm8l.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DUVVr1tC.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-B8kAxfKs.js","assets/mindmaps-DDvmISrV.js","assets/minime-9W7cYNko.js","assets/mitschrift-editor-F5Jo5j0g.js","assets/mitschriften-CusT_fWR.js","assets/mitschriften-DVMG-zPu.css","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-D2YRFDEt.js","assets/push-CmLs4qOt.js","assets/rangliste-BVB9n2g5.js","assets/reiter-BZ1qJQHf.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-DnwY_Uvv.js","assets/suche-BipYXv8o.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-Du_-nDUV.js","assets/taeglich-Dx9edmcD.js","assets/uebersichten-C5z7Tg1p.js","assets/uebersichten-D-DgyTQr.css","assets/vision-AlqppYi8.css","assets/vision-IydXtx6h.js","assets/welt-CxNS7laf.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
