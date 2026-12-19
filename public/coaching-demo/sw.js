// Le service worker de la web app, écrit à la main (repris de la preuve web/poc-video, sans Workbox).
// Modèle : le build (vite-precache.ts) remplace la liste et la version, puis écrit dist/sw.js.
// 1. L'appli coaché est gardée dans le cache « appli-<version> » : elle s'ouvre sans réseau.
//    Le code du site coach (/coach) n'y est pas : il passe par le réseau.
// 2. Navigation : le réseau d'abord (3 s au plus), sinon index.html du cache.
// 3. /hors-ligne/videos/* : les démos du programme, depuis le cache « videos-v1 », en 200, 206 ou 416.
//    Safari exige les réponses 206 pour <video>, et toutes les avances rapides en dépendent.
//    Une nouvelle version de l'appli ne touche jamais à ce cache.
const VERSION = "474e3568ea14";
const PRECACHE = ["/coaching-demo/","/coaching-demo/assets/Espace-BJkCBoQ1.css","/coaching-demo/assets/Espace-ZGcZ2cBN.js","/coaching-demo/assets/api-BIgyQFlQ.js","/coaching-demo/assets/cadrage-BQ6TpZvI.js","/coaching-demo/assets/coache-Dz86imBm.css","/coaching-demo/assets/coache-KKYC44y5.js","/coaching-demo/assets/dates-B-Ox6LnE.css","/coaching-demo/assets/dates-CAISXfKb.js","/coaching-demo/assets/ideesRegles-Ct4VDMf3.js","/coaching-demo/assets/index-CmoOUz3C.js","/coaching-demo/assets/index-Csov5Ive.css","/coaching-demo/assets/parcoursRegles-LsMPEXl-.js","/coaching-demo/fonts/bricolage.woff2","/coaching-demo/fonts/instrument-italic.woff2","/coaching-demo/fonts/instrument.woff2","/coaching-demo/icones/icone-180.png","/coaching-demo/icones/icone-192.png","/coaching-demo/icones/icone-512.png","/coaching-demo/index.html","/coaching-demo/livio.jpg","/coaching-demo/manifest.webmanifest"];
const CACHE_APPLI = `appli-${VERSION}`;
const CACHE_VIDEOS = 'videos-v1';
const DELAI_NAVIGATION = 3000;
// Le dossier de l'appli (« /coaching/ » ou « / ») : la portée du service worker.
const BASE = new URL(self.registration.scope).pathname.replace(/\/$/, '');
const sansBase = (p) => (BASE && (p === BASE || p.startsWith(BASE + '/')) ? p.slice(BASE.length) || '/' : p);

self.addEventListener('install', (ev) => {
  ev.waitUntil(
    caches
      .open(CACHE_APPLI)
      .then((c) => c.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil(
    caches
      .keys()
      .then((noms) => Promise.all(noms.filter((n) => n.startsWith('appli-') && n !== CACHE_APPLI).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

/** Lit l'en-tête Range « bytes=a-b », « bytes=a- » ou « bytes=-n ». null si absent ou illisible. */
function lirePlage(entete, taille) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(entete || '');
  if (!m || (m[1] === '' && m[2] === '')) return null;
  let debut;
  let fin;
  if (m[1] === '') {
    debut = Math.max(0, taille - Number(m[2]));
    fin = taille - 1;
  } else {
    debut = Number(m[1]);
    fin = m[2] === '' ? taille - 1 : Math.min(Number(m[2]), taille - 1);
  }
  return { debut, fin };
}

async function servirVideo(requete) {
  const cache = await caches.open(CACHE_VIDEOS);
  const enCache = await cache.match(requete.url, { ignoreSearch: true, ignoreVary: true });
  if (!enCache) return new Response('Pas sur l’appareil', { status: 404 });
  // Le Blob d'une réponse en cache reste sur le disque : slice() ne charge que la plage demandée.
  const blob = await enCache.blob();
  const taille = blob.size;
  const type = enCache.headers.get('content-type') || 'video/mp4';
  const entete = requete.headers.get('range');
  if (!entete) {
    return new Response(blob, { status: 200, headers: { 'content-type': type, 'content-length': String(taille), 'accept-ranges': 'bytes' } });
  }
  const p = lirePlage(entete, taille);
  if (!p || p.debut >= taille || p.debut > p.fin) {
    return new Response('', { status: 416, headers: { 'content-range': `bytes */${taille}` } });
  }
  return new Response(blob.slice(p.debut, p.fin + 1), {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'content-type': type,
      'content-length': String(p.fin - p.debut + 1),
      'content-range': `bytes ${p.debut}-${p.fin}/${taille}`,
      'accept-ranges': 'bytes',
    },
  });
}

/** Une page : le réseau d'abord, avec un délai court ; sinon la copie de index.html. */
async function servirNavigation(ev) {
  const cache = await caches.open(CACHE_APPLI);
  const copie = () => cache.match(BASE + '/index.html');
  try {
    const reseau = fetch(ev.request);
    const r = await Promise.race([
      reseau,
      new Promise((ok) => setTimeout(() => ok(null), DELAI_NAVIGATION)),
    ]);
    if (r && r.ok) return r;
    const c = await copie();
    if (c) return c;
    return (await reseau) || new Response('Hors connexion', { status: 503 });
  } catch {
    return (await copie()) || new Response('Hors connexion', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }
}

/** Un fichier de l'appli : la copie du cache (noms hachés, jamais périmée), sinon le réseau. */
async function servirFichier(requete) {
  const cache = await caches.open(CACHE_APPLI);
  const c = await cache.match(requete, { ignoreSearch: true });
  return c || fetch(requete);
}

const garde = new Set(PRECACHE);

self.addEventListener('fetch', (ev) => {
  if (ev.request.method !== 'GET') return;
  const u = new URL(ev.request.url);
  if (u.origin !== location.origin) return; // Convex et son stockage : le réseau, sans intermédiaire
  const chemin = sansBase(u.pathname);
  if (chemin.startsWith('/hors-ligne/videos/')) return ev.respondWith(servirVideo(ev.request));
  if (ev.request.mode === 'navigate') {
    // Le site coach, la page de l'équipe et le portail admin ne sont pas gardés : toujours le réseau.
    if (chemin === '/coach' || chemin.startsWith('/coach/') || chemin === '/equipe' || chemin === '/equipe/' || chemin === '/admin' || chemin === '/admin/') return;
    return ev.respondWith(servirNavigation(ev));
  }
  if (garde.has(u.pathname)) ev.respondWith(servirFichier(ev.request));
});
