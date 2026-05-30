/**
 * sw.js
 * Service Worker - School Students Registration PWA
 * Description: Implements caching strategies for offline support.
 *              Uses Cache-First strategy for static assets.
 *              Skips caching for all backend API calls.
 * Author: [Your Name] | Student ID: [Your ID]
 */

// Cache name — update version (v2, v3...) to invalidate old cache
const CACHE_NAME = 'school-reg-cache-v1';

// List of static assets to pre-cache during installation
const STATIC_ASSETS = ['/manifest.json'];

// ── Install Event ─────────────────────────────────────────────────────────────
/**
 * Triggered when Service Worker is first installed.
 * Opens the cache and pre-caches all static assets.
 * skipWaiting() forces the new SW to activate immediately.
 */
self.addEventListener('install', (event) => {
  console.log('[SW] Installing Service Worker...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Pre-caching static assets');
      return cache.addAll(STATIC_ASSETS);
    })
  );
  // Skip waiting phase — activate immediately without waiting for old SW to stop
  self.skipWaiting();
});

// ── Activate Event ────────────────────────────────────────────────────────────
/**
 * Triggered when Service Worker is activated.
 * Removes outdated caches from previous SW versions.
 * clients.claim() lets this SW control all open tabs immediately.
 */
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating Service Worker...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME) // Find old/outdated caches
          .map((name) => caches.delete(name))     // Delete them
      );
    })
  );
  // Take control of all clients immediately
  self.clients.claim();
});

// ── Fetch Event ───────────────────────────────────────────────────────────────
/**
 * Intercepts all network requests made by the app.
 * Strategy:
 *   - API calls (localhost:5000) → Always go to network (no caching)
 *   - Non-GET requests          → Skip (let browser handle)
 *   - Static assets             → Cache-first (serve from cache if available)
 */
self.addEventListener('fetch', (event) => {

  // Skip caching for backend API calls — always fetch fresh data
  if (event.request.url.includes('/api/') ||
      event.request.url.includes('localhost:5000')) {
    return; // Let the browser handle API requests normally
  }

  // Skip non-GET requests (POST, PUT, DELETE etc.)
  if (event.request.method !== 'GET') return;

  // Cache-first strategy for static assets
  event.respondWith(
    caches.match(event.request).then((cached) => {
      // Return cached response if found, otherwise fetch from network
      return cached || fetch(event.request).catch(() => cached);
    })
  );
});