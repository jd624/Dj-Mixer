const CACHE_NAME = 'shami-music-v1';

const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './covers/hawaya.jpg',
  './covers/bftiki.jpg',
  './covers/wein.jpg',
  './covers/doctor.jpg',
  './songs/hawaya-1.mp3',
  './songs/hawaya-2.mp3',
  './songs/hawaya-3.mp3',
  './songs/hawaya-4.mp3',
  './songs/hawaya-5.mp3',
  './songs/hawaya-6.mp3',
  './songs/hawaya-7.mp3',
  './songs/hawaya-8.mp3',
  './songs/bftiki.mp3',
  './songs/wein.mp3',
  './songs/doctor.mp3'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});