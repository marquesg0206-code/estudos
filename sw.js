/* App offline: sempre tenta a versão nova na internet; sem conexão, usa a cópia salva. */
const CACHE = 'estudos-app-v39-astra-crew';
const portraits=['pip','atlas','lumi','nox','pixel'].map(key=>'./assets/crew/'+key+'.png');
const SHELL = [...portraits,'./assets/radar.js','./assets/astra.css','./assets/astra.js','./assets/billing.js','./assets/plans.js','./assets/plans.css','./assets/profiles.js','./assets/start.css','./assets/start.js','./assets/home.css','./assets/home.js','./assets/app.js','./assets/base.css','./assets/orbita.css','./assets/theme.js','./assets/plan.js','./assets/adaptive.js','./assets/adaptive.css','./assets/backup.js','./assets/jszip.min.js','./assets/revisao.css','./assets/aviation.css','./assets/fonts/InterVariable.woff2','./assets/fonts/Inter-SemiBoldItalic.woff2','./assets/fonts/JetBrainsMono-Bold.woff2','./assets/fonts/JetBrainsMono-Medium.woff2','./assets/flight-map.js','./assets/flight.js','./assets/flight.css', './assets/study-time.js', './assets/study-time.css', './assets/companions-3d.js', './assets/companion-mesh.js', './assets/ibge.js', './assets/sync.js', './assets/interface.css', './assets/companions.js', './assets/workspace.js', './assets/workspace.css', './assets/knowledge.js', './assets/knowledge.css', './', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon.svg', './icons/favicon.ico', './icons/apple-touch-icon.png'];
const LIBS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(path=>new Request(path,{cache:'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('estudos-app-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function save(req, res) {
  if (res && (res.ok || res.type === 'opaque')) await (await caches.open(CACHE)).put(req, res.clone()).catch(() => {});
  return res;
}

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (url.origin === location.origin) {
    // Keep models lazy. SW Cache.put rejects partial video responses.
    if (url.pathname.includes('/assets/crew/')) {
      if (req.headers.has('range')) return;
      e.respondWith(caches.open(CACHE).then(async cache=>{
        const hit=await cache.match(req);
        if(hit)return hit;
        const response=await fetch(req);
        return response.status===200?save(req,response):response;
      }));
      return;
    }
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => { if (r.status >= 500) throw new Error("Servidor indisponível"); return save(req, r); }).catch(async () =>
      (await caches.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
  } else if (LIBS.includes(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => save(req, r))));
  }
  /* as buscas de questões, vídeos e correção vão direto para a internet */
});
