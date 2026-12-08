// Service worker intentionally does NOT cache anything and does NOT intercept requests:
// the app always loads the latest page and prices from the network.
// (An empty fetch handler is only here so browsers treat the page as installable.)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
