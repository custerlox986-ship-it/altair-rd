const CACHE = 'altair-rd-v8';
const IMG_CACHE = 'altair-rd-img-v8';
const ASSETS = [
  './', './index.html', './styles.css', './app.js', './manifest.json',
  './data/usa-geo.js', './data/usa-hist.js', './data/usa-lit.js', './data/usa-sci.js',
  './data/usa-people.js', './data/usa-education.js', './data/usa-culture.js', './data/usa-gov.js', './data/usa-music.js',
  './data/usa-soc.js', './data/usa-econ.js', './data/exam-lab.js',
  './data/uk-geo.js', './data/uk-hist.js', './data/uk-lit.js', './data/uk-sci.js',
  './data/uk-people.js', './data/uk-culture.js', './data/uk-education.js', './data/uk-economy.js', './data/uk-gov.js', './data/uk-music.js', './data/uk-nations.js',
  './data/uk-lang.js', './data/uk-soc.js', './data/uk-media.js', './data/uk-arts.js', './data/uk-world.js',
  './data/idioms-1.js', './data/idioms-2.js', './data/idioms-3.js', './data/idioms-4.js',
  './data/idioms-5.js', './data/idioms-6.js', './data/idioms-7.js', './data/idioms-8.js',
  './data/idioms-9.js', './data/idioms-10.js', './data/idioms-11.js'
];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS).catch(() => {})));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE && k !== IMG_CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const isImg = /\/img\/[^/]+\.(jpe?g|png|webp)$/i.test(new URL(req.url).pathname);
  if (isImg) {
    e.respondWith(
      caches.open(IMG_CACHE).then(c => c.match(req).then(hit => hit ||
        fetch(req).then(res => { c.put(req, res.clone()); return res; })
          .catch(() => new Response('', { status: 504 }))))
    );
    return;
  }
  e.respondWith(
    fetch(req).then(res => {
      if (res && res.status === 200) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(req).then(cached => {
      if (cached) return cached;
      if (req.mode === 'navigate') return caches.match('./index.html');
      return new Response('', { status: 504 });
    }))
  );
});
