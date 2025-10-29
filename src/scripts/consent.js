import { configureConsentManager, createConsentManagerStore } from 'c15t';

// Initialize c15t in offline mode
const consentManager = configureConsentManager({
    mode: 'offline',
});

export const store = createConsentManagerStore(consentManager, {
    initialGdprTypes: ['necessary'],
    scripts: [
        {
            id: 'google-analytics',
            src: 'https://www.googletagmanager.com/gtag/js?id=G-GVB01DFXL3',
            category: 'marketing',
        },
    ],
});

function hideBanner() {
    const banner = document.getElementById('cookie-banner');
    if (banner) {
        banner.style.display = 'none';
    }
}

function showBanner() {
    const banner = document.getElementById('cookie-banner');
    if (banner) {
        banner.style.display = '';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (store.getState().hasConsented('necessary') || store.getState().hasConsented('marketing')) {
        hideBanner();
        return;
    }

    showBanner();

    const acceptAll = document.getElementById('cookie-accept-all');
    const acceptNecessary = document.getElementById('cookie-accept-necessary');

    acceptAll?.addEventListener('click', () => {
        try {
            store.getState().setConsent('necessary', true);
            store.getState().setConsent('marketing', true);
        } catch {}
        hideBanner();
    });

    acceptNecessary?.addEventListener('click', () => {
        try {
            store.getState().setConsent('necessary', true);
            store.getState().setConsent('marketing', false);
        } catch {}
        hideBanner();
    });
});

// Expose store for debugging/usage elsewhere if needed
globalThis.c15tStore = store;
