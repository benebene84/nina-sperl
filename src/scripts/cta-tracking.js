import { trackEvent } from './analytics.js';

const btn = document.getElementById('cta');
btn?.addEventListener('click', () => {
    trackEvent('sticky_cta_button_click');
});

const stageBtn = document.getElementById('stage-cta');
stageBtn?.addEventListener('click', () => {
    trackEvent('stage_cta_button_click');
});

const ctaBottomBtn = document.getElementById('cta_bottom');
ctaBottomBtn?.addEventListener('click', () => {
    trackEvent('cta_bottom_button_click');
});
