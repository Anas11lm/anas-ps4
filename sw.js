(function () {
  'use strict';
  var CACHE_NAME = 'anas-ps4-v1';
  var CORE_ASSETS = [
    './',
    './index.html',
    './pages/firmware.html',
    './pages/exploit-host.html',
    './pages/services.html',
    './pages/contact.html',
    './assets/css/style.css',
    './assets/js/app.js',
    './assets/js/host-launch.js',
    './assets/icons/favicon.svg',
    './assets/images/hero-console.svg',
    './assets/images/service-controller.svg'
  ];

  self.addEventListener('install', function (event) {
    event.waitUntil(
      caches.open(CACHE_NAME).then(function (cache) {
        return cache.addAll(CORE_ASSETS);
      }).then(function () {
        return self.skipWaiting();
      })
    );
  });

  self.addEventListener('activate', function (event) {
    event.waitUntil(
      caches.keys().then(function (keys) {
        return Promise.all(
          keys.filter(function (key) { return key !== CACHE_NAME; })
            .map(function (key) { return caches.delete(key); })
        );
      }).then(function () {
        return self.clients.claim();
      })
    );
  });

  self.addEventListener('fetch', function (event) {
    if (event.request.method !== 'GET') { return; }
    var reqUrl = new URL(event.request.url);
    if (reqUrl.origin !== self.location.origin) { return; }

    event.respondWith(
      caches.match(event.request).then(function (cached) {
        var fetchPromise = fetch(event.request).then(function (response) {
          if (response && response.status === 200 && response.type === 'basic') {
            var copy = response.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put(event.request, copy);
            });
          }
          return response;
        })['catch'](function () {
          return cached;
        });
        return cached || fetchPromise;
      })
    );
  });
}());
