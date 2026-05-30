/**
 * Application Entry Point
 * Renders the React app and registers the PWA Service Worker
 */
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { registerServiceWorker } from './serviceWorkerRegistration.ts'

// Register PWA Service Worker on app startup
registerServiceWorker();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)