const CACHE_NAME = 'vitalcalcs-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/calculators/bmi-calculator.html',
  '/calculators/calorie-calculator.html',
  '/calculators/body-fat-calculator.html',
  '/calculators/ideal-weight-calculator.html',
  '/calculators/calories-burned-calculator.html',
  '/calculators/macro-calculator.html',
  '/calculators/pregnancy-due-date-calculator.html',
  '/calculators/ovulation-calculator.html',
  '/calculators/sleep-calculator.html',
  '/calculators/heart-rate-zone-calculator.html',
  '/calculators/vo2-max-calculator.html',
  '/calculators/water-intake-calculator.html',
  '/calculators/protein-intake-calculator.html',
  '/calculators/intermittent-fasting-calculator.html',
  '/calculators/waist-to-hip-ratio-calculator.html',
  '/calculators/blood-pressure-calculator.html',
  '/calculators/diabetes-risk-calculator.html',
  '/calculators/cholesterol-ratio-calculator.html',
  '/calculators/lean-body-mass-calculator.html',
  '/calculators/walking-calorie-calculator.html',
  '/calculators/running-pace-calculator.html',
  '/calculators/one-rep-max-calculator.html',
  '/calculators/age-calculator.html',
  '/calculators/due-date-calculator.html',
  '/calculators/bmi-for-children-calculator.html',
  '/calculators/body-surface-area-calculator.html',
  '/calculators/creatinine-clearance-calculator.html',
  '/calculators/target-heart-rate-calculator.html',
  '/calculators/basal-metabolic-rate-calculator.html',
  '/calculators/healthy-weight-calculator.html'
];

// Install — cache all pages
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

// Activate — clean old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch — cache first, fall back to network
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request).then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      });
    }).catch(() => caches.match('/index.html'))
  );
});
