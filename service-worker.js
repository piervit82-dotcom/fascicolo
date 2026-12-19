/* =========================================================
   InRegola — Service Worker
   Mette in cache l'app per farla partire anche offline.
   I dati (documenti, registri, etichette, storico ispezioni)
   stanno in IndexedDB sul dispositivo: restano disponibili
   a prescindere dalla rete.

   AGGIORNAMENTI: quando modifichi l'app, alza il numero di
   versione qui sotto (es. da 'inregola-v31' a 'inregola-v31').
   I dispositivi scaricheranno la nuova versione e cancelleranno
   la cache vecchia al riavvio successivo.
   ========================================================= */
const CACHE = 'inregola-v46';
const ASSETS = [
  './',
  './index.html',
  './app.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './qrcode.js',
  './regole.js?v=46'
];

// installazione: precarico i file dell'app
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

// attivazione: elimino le cache delle versioni precedenti
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// richieste: prima la cache (offline-first), con aggiornamento in background
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  // salvataggio online (Firebase): queste richieste non vanno mai in cache,
  // altrimenti l'app leggerebbe dati vecchi. Gli script di Firebase invece
  // (www.gstatic.com) restano in cache, cosi' l'app parte anche senza linea.
  const host = new URL(req.url).hostname;
  if (/(^|\.)googleapis\.com$|firebaseapp\.com$|(^|\.)google\.com$/.test(host)) return;

  // norme.json porta i bollettini: sempre prima dalla rete, cosi' gli
  // aggiornamenti normativi arrivano senza aspettare un riavvio dell'app
  if (req.url.indexOf('norme.json') !== -1) {
    e.respondWith(
      fetch(req).then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }

  // le pagine dell'app: prima la rete (cosi' la versione nuova arriva subito),
  // se la rete non risponde entro 4 secondi o manca, uso la copia salvata
  const url = new URL(req.url);
  const pagina = req.mode === 'navigate' || /\.html$/.test(url.pathname) || url.pathname.endsWith('/');
  if (pagina && url.origin === self.location.origin) {
    e.respondWith(
      caches.match(req).then(cached => {
        const dallaRete = fetch(req, {cache: 'no-store'}).then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(req, copy));
          }
          return res;
        });
        if (!cached) return dallaRete.catch(() => caches.match('./app.html'));
        const attesa = new Promise(r => setTimeout(() => r(cached), 4000));
        return Promise.race([dallaRete.catch(() => cached), attesa]);
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(cached => {
      const fromNet = fetch(req).then(res => {
        // salvo in cache le risposte valide, inclusi i font di Google
        // (opaque cross-origin compresi), cosi' restano disponibili offline
        if (res && (res.status === 200 || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => cached); // offline: ripiego sulla cache
      return cached || fromNet;
    })
  );
});

/* =========================================================
   v39 — NOTIFICHE DELLE SCADENZE
   Il controllo del mattino manda una notifica sola con le
   scadenze del giorno. Toccandola si apre lo Scadenziario.
   ========================================================= */
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { notification: { body: e.data ? e.data.text() : '' } }; }
  const n = d.notification || {};
  const dati = d.data || {};
  const titolo = n.title || dati.titolo || 'EssereInRegola';
  const opz = {
    body: n.body || dati.testo || 'Hai delle scadenze da guardare.',
    icon: n.icon || './icon-192.png',
    badge: './icon-192.png',
    tag: n.tag || dati.tag || 'scadenze',
    data: { url: dati.url || (d.fcmOptions && d.fcmOptions.link) || './app.html?vai=scadenze' }
  };
  e.waitUntil(self.registration.showNotification(titolo, opz));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './app.html?vai=scadenze';
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(lista => {
      for (const c of lista) {
        if (c.url.indexOf('app.html') !== -1 && 'focus' in c) { c.postMessage({ vai: 'scadenze' }); return c.focus(); }
      }
      return self.clients.openWindow(url);
    })
  );
});
