// Guarda modelos y texturas para que el juego abra rápido y resista cortes de red. El código siempre se pide primero a la red.
const C = 'ttw-af76f95c50';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && !x.startsWith('ttw-tr-')).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
<<<<<<< HEAD
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('config.json') || /\.(mp4|mp3)$/.test(u.pathname)) return; // el video y la música se piden por trozos y Safari no acepta otra cosa
=======
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('config.json') || u.pathname.includes('/tr/') || u.pathname.endsWith('.mp4')) return; // los idiomas los guarda ui/translate.ts; el video se pide por trozos y Safari no acepta otra cosa
>>>>>>> origin/main
  const fixed = /\/(a|assets)\//.test(u.pathname);
  e.respondWith(caches.open(C).then(async c => {
    const hit = await c.match(e.request); if (fixed && hit) return hit;
    try { const r = await fetch(e.request); if (r.ok && r.status === 200) c.put(e.request, r.clone()); return r; } catch (x) { if (hit) return hit; throw x; }
  }));
});
