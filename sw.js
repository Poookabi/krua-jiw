// เก็บเกมทั้งหมดไว้ในเครื่องเพื่อเล่นออฟไลน์ รุ่นใหม่โหลดเบื้องหลังแล้วใช้ตอนเปิดครั้งถัดไป
const V = 'krua-cde8c4b97463', FILES = ["./", "-W_8XJnvUD7dzB2C2_8IZ2MuQ5Q.woff2", "-W_8XJnvUD7dzB2C2_8IZmMuQ5Q.woff2", "-W_8XJnvUD7dzB2C2_8IaWMu.woff2", "-W_8XJnvUD7dzB2C2_8IfWMuQ5Q.woff2", "-W_8XJnvUD7dzB2Ck_kIZ2MuQ5Q.woff2", "-W_8XJnvUD7dzB2Ck_kIZmMuQ5Q.woff2", "-W_8XJnvUD7dzB2Ck_kIaWMu.woff2", "-W_8XJnvUD7dzB2Ck_kIfWMuQ5Q.woff2", "-W_8XJnvUD7dzB2Cv_4IZ2MuQ5Q.woff2", "-W_8XJnvUD7dzB2Cv_4IZmMuQ5Q.woff2", "-W_8XJnvUD7dzB2Cv_4IaWMu.woff2", "-W_8XJnvUD7dzB2Cv_4IfWMuQ5Q.woff2", "-W__XJnvUD7dzB2KYNod.woff2", "-W__XJnvUD7dzB2Kb9odVkI.woff2", "-W__XJnvUD7dzB2KbtodVkI.woff2", "-W__XJnvUD7dzB2KdNodVkI.woff2", "fonts.css", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "manifest.webmanifest"];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('krua-') && n !== V).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async c => (await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
