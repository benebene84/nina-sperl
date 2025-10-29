import { initAnalytics, trackEvent } from './analytics.js';

// Ensure dataLayer exists before any analytics calls
// This mirrors the previous inline setup from the layout
// and keeps calls idempotent.
window.dataLayer = window.dataLayer || [];

initAnalytics();

trackEvent('page_view', {
    page_path: window.location.pathname,
    page_title: document.title,
});
