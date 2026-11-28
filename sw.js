const CACHE_NAME = 'center-attendance-v1';
const ASSETS = [
  './',
  './login.html',
  './register.html',
  './index.html',
  './scan.html',
  './groups.html',
  './all-students.html',
  './fees.html',
  './exams.html',
  './absence-report.html',
  './qr-list.html',
  './manifest.json',
  'https://cdn.tailwindcss.com',
  'https://unpkg.com/@supabase/supabase-js@2',
  'https://unpkg.com/html5-qrcode'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});