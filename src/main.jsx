import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const appScriptStartedAt = performance.now();

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    const navigation = performance.getEntriesByType('navigation')[0];
    const metrics = Object.freeze({
      coreVisibleMs: Number((performance.now() - appScriptStartedAt).toFixed(2)),
      firstInteractiveMs: Number(performance.now().toFixed(2)),
      domContentLoadedMs: navigation ? Number(navigation.domContentLoadedEventEnd.toFixed(2)) : null,
      loadEventMs: navigation ? Number(navigation.loadEventEnd.toFixed(2)) : null,
    });
    window.__APP_METRICS__ = metrics;
    document.documentElement.dataset.coreVisibleMs = String(metrics.coreVisibleMs);
    document.documentElement.dataset.firstInteractiveMs = String(metrics.firstInteractiveMs);
    document.documentElement.dataset.domContentLoadedMs = String(metrics.domContentLoadedMs ?? '');
    document.documentElement.dataset.loadEventMs = String(metrics.loadEventMs ?? '');
  });
});

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((error) => {
      console.warn('Service Worker 注册失败：', error);
    });
  });
}
