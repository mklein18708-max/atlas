// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-d89111f5ffb2
const VERSION = "atlas-d89111f5ffb2";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-BBYxoMKM.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-XREMtDIz.js","assets/aussehen-CcTUjaMM.js","assets/aussehen-DwSu-2-R.css","assets/bewegung-seite-DExoq-Ei.js","assets/bilddatei-CFWLbAsx.js","assets/business-BIY1qEIB.js","assets/business-DL4mIHAt.css","assets/business-gadgets-BswQ6qxy.css","assets/business-gadgets-D8ZNQxRI.js","assets/business-heute-BwfcOEDw.js","assets/business-hintergrund-CIe3tmvC.js","assets/business-hintergrund-CY6ot8M1.css","assets/business-momente-Djru2aIW.js","assets/business-palette-CBd-SH27.js","assets/business-seiten-DQg2cmSg.js","assets/business-wahl-BoUa2fof.js","assets/business-wahl-CxqwznUL.css","assets/chat-CWxuhZdz.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-C0D09j-_.js","assets/dauer-B2njCoAh.js","assets/effekte-CM0wNOFD.js","assets/effekte-RQs9kxD_.css","assets/freunde-Ba53tUPX.js","assets/freunde-DGmdejGb.css","assets/gebaeude-CdKl4NSZ.js","assets/gemeinsam-CNJbDzlY.js","assets/heute-BdxDZmcD.css","assets/heute-CgWESnRA.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-KPHOb5aT.js","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/hinweis-CCDNliSB.js","assets/index-CmX7JU3w.js","assets/index-wKdso3mW.css","assets/karteikarten-C8Wh8gpj.js","assets/leer-BHorGxWz.js","assets/leer-DWtRxUsB.css","assets/lernen-CUJ4XGos.js","assets/lernen-DjwNVlwU.css","assets/lerntag-CF7vsiTG.js","assets/lernzettel-DSpjlAiW.js","assets/medaillen-BCHLDVLy.js","assets/mehr-CW4T5SOP.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-De_0aPTc.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-BgDIgY5i.js","assets/mindmaps-DDvmISrV.js","assets/minime-CYuZXnV7.js","assets/mitschrift-buchdialog-MwsATh0-.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-psoEZ3ou.js","assets/mitschrift-mappe-BPg4bOXG.js","assets/mitschrift-spur-B78rvYAF.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-DZb44yIc.js","assets/pdf-Dh2eByny.js","assets/planen-CNfX6_S5.js","assets/planen-CxzKYI0P.css","assets/push-Byc-1roF.js","assets/rang-BmzJeltf.js","assets/rangliste-BhJ0W92K.js","assets/reiter-CwC3QcV9.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-B6scSirh.js","assets/schach-BQyO5rf4.css","assets/suche-IPaczLQP.js","assets/taeglich-7btbGOkQ.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-ZWzPyAZ0.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-Yvik_E9Q.js","assets/uebersichten-Ba7eUneI.js","assets/uebersichten-D-DgyTQr.css","assets/umzug-D-a7M5gA.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-B_y9IK5U.js","assets/welt-BkGbIy_p.js","assets/werte-Jyde-ANq.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
