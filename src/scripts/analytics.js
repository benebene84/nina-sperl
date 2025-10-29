function gtag() {
    if (typeof window !== 'undefined') {
        window.dataLayer.push(arguments);
    }
}

export function initAnalytics() {
    gtag('js', new Date());
    gtag('config', 'G-GVB01DFXL3');
}

export function trackEvent(event, data) {
    gtag('event', event, data);
}
