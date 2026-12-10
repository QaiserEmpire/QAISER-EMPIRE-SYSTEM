const CACHE_NAME = 'qaiser-empire-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => {
      return new Response('Tiada sambungan internet. Sila semak rangkaian anda.');
    })
  );
});
