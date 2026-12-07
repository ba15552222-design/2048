/* 2048 بالعربي — كل الملفات من الكاش، يشتغل بدون نت */
var CACHE = 'game2048-ar-v1';
var ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './style/main.css',
  './style/arabic.css',
  './style/fonts/clear-sans.css',
  './style/fonts/ClearSans-Light-webfont.woff',
  './style/fonts/ClearSans-Regular-webfont.woff',
  './style/fonts/ClearSans-Bold-webfont.woff',
  './js/bind_polyfill.js',
  './js/classlist_polyfill.js',
  './js/animframe_polyfill.js',
  './js/keyboard_input_manager.js',
  './js/html_actuator.js',
  './js/grid.js',
  './js/tile.js',
  './js/local_storage_manager.js',
  './js/game_manager.js',
  './js/application.js',
  './js/pwa.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  './favicon.ico'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(ASSETS);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        if (req.mode === 'navigate') return caches.match('./index.html');
      });
    })
  );
});
