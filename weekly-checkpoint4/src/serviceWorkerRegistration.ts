/**
 * Service Worker Registration
 * Registers and manages the PWA service worker lifecycle
 */

/**
 * Register the service worker with the browser
 * Called once at app startup from main.tsx
 */
export const registerServiceWorker = (): void => {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('[SW] Registered successfully. Scope:', registration.scope);
        })
        .catch((error) => {
          console.error('[SW] Registration failed:', error);
        });
    });
  } else {
    console.warn('[SW] Service Workers are not supported in this browser.');
  }
};

/**
 * Unregister the service worker (for cleanup/reset)
 */
export const unregisterServiceWorker = (): void => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready
      .then((registration) => {
        registration.unregister();
        console.log('[SW] Service Worker unregistered.');
      })
      .catch((error) => {
        console.error('[SW] Unregistration failed:', error);
      });
  }
};