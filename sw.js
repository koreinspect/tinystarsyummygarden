const CACHE = 'tiny-stars-yummy-garden-v3';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png','./img/acerola.webp','./img/apple.webp','./img/apricot.webp','./img/artichoke.webp','./img/arugula.webp','./img/asparagus.webp','./img/avocado.webp','./img/bamboo-shoots.webp','./img/banana.webp','./img/beetroot.webp','./img/bell-pepper.webp','./img/bitter-gourd.webp','./img/blackberry.webp','./img/blueberry.webp','./img/bok-choy.webp','./img/bottle-gourd.webp','./img/breadfruit.webp','./img/broccoli.webp','./img/brussels-sprouts.webp','./img/cabbage.webp','./img/cantaloupe.webp','./img/carrot.webp','./img/cassava.webp','./img/cauliflower.webp','./img/celery.webp','./img/cherry.webp','./img/chili.webp','./img/coconut.webp','./img/collard-greens.webp','./img/coriander.webp','./img/corn.webp','./img/cranberry.webp','./img/cucumber.webp','./img/custard-apple.webp','./img/date.webp','./img/dragon-fruit.webp','./img/durian.webp','./img/eggplant.webp','./img/fennel.webp','./img/fig.webp','./img/garlic.webp','./img/gooseberry.webp','./img/grapes.webp','./img/green-beans.webp','./img/green-onion.webp','./img/green-peas.webp','./img/guava.webp','./img/honeydew.webp','./img/jackfruit.webp','./img/kale.webp','./img/kiwi.webp','./img/kohlrabi.webp','./img/leek.webp','./img/lemon.webp','./img/lettuce.webp','./img/lime.webp','./img/longan.webp','./img/loquat.webp','./img/lychee.webp','./img/mango.webp','./img/mangosteen.webp','./img/mint.webp','./img/mulberry.webp','./img/mushroom.webp','./img/mustard-greens.webp','./img/okra.webp','./img/onion.webp','./img/orange.webp','./img/papaya.webp','./img/parsnip.webp','./img/passion-fruit.webp','./img/peach.webp','./img/pear.webp','./img/persimmon.webp','./img/pineapple.webp','./img/plum.webp','./img/pomegranate.webp','./img/pomelo.webp','./img/potato.webp','./img/pumpkin.webp','./img/quince.webp','./img/radish.webp','./img/rambutan.webp','./img/raspberry.webp','./img/rhubarb.webp','./img/rutabaga.webp','./img/sapodilla.webp','./img/seaweed.webp','./img/shallot.webp','./img/soursop.webp','./img/spinach.webp','./img/squash.webp','./img/star-fruit.webp','./img/strawberry.webp','./img/sweet-potato.webp','./img/swiss-chard.webp','./img/tamarind.webp','./img/tangerine.webp','./img/taro.webp','./img/tomato.webp','./img/turnip.webp','./img/watercress.webp','./img/watermelon.webp','./img/young-coconut.webp','./img/zucchini.webp','./img/bg.webp','./img/logo.webp','./apple-touch-icon.png','./fonts/fredoka-latin-400-normal.woff2','./fonts/fredoka-latin-500-normal.woff2','./fonts/fredoka-latin-600-normal.woff2','./fonts/fredoka-latin-700-normal.woff2','./img/3d/1f300','./img/3d/1f30a','./img/3d/1f331','./img/3d/1f333','./img/3d/1f33f','./img/3d/1f344','./img/3d/1f347','./img/3d/1f34e','./img/3d/1f3c5','./img/3d/1f423','./img/3d/1f428','./img/3d/1f430','./img/3d/1f431','./img/3d/1f435','./img/3d/1f43b','./img/3d/1f43c','./img/3d/1f469-200d-1f373','./img/3d/1f46a','./img/3d/1f4a1','./img/3d/1f4aa','./img/3d/1f4d6','./img/3d/1f4d8','./img/3d/1f4dd','./img/3d/1f501','./img/3d/1f507','./img/3d/1f508','./img/3d/1f50a','./img/3d/1f512','./img/3d/1f5fa-fe0f','./img/3d/1f69c','./img/3d/1f6d2','./img/3d/1f7eb','./img/3d/1f914','./img/3d/1f944','./img/3d/1f955','./img/3d/1f98a','./img/3d/1f9b8','./img/3d/1f9d2','./img/3d/1f9fa','./img/3d/25b6-fe0f','./img/3d/2705','./img/3d/2716-fe0f','./img/3d/2754','./img/3d/2b05-fe0f','./img/3d/2b50'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // pages: network first so updates show straight away; fall back to cache offline
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const url = new URL(e.request.url);
      if (res && (res.ok || res.type === 'opaque') && (url.origin === location.origin || url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com'))) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
