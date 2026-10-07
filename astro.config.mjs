import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// Get the site URL from environment variable or use a default for local development
const site = process.env.PUBLIC_SITE_URL || 'https://www.ninasperl.de';

const toHome = { status: 301, destination: '/' };

export default defineConfig({
    site,
    redirects: {
        '/ueber-mich': toHome,
        '/angebot': toHome,
        '/insights': toHome,
        '/insights/warum-schoenes-design-nicht-reicht': toHome,
        '/insights/sichtbar-werden-ohne-social-media': toHome,
        '/insights/marketing-intern-extern': toHome,
        '/category/marketing': toHome,
        '/kontakt': toHome,
        '/offline-stark-online-unsichtbar': toHome,
        '/kostenfreie-marketing-analyse': toHome,
        '/legal': { status: 301, destination: '/legal/impressum' },
    },
    i18n: {
        defaultLocale: 'de',
        locales: ['de', 'en'],
        routing: {
            prefixDefaultLocale: false,
        },
    },
    vite: {
        plugins: [tailwindcss()],
    },
    markdown: {
        shikiConfig: {
            theme: 'github-dark',
            wrap: true,
            langs: [],
            transformers: [],
        },
    },
    integrations: [
        sitemap({
            changefreq: 'weekly',
            priority: 0.7,
            lastmod: new Date(),
            filter: (page) => !page.includes('/404'),
            entryLimit: 10000,
            i18n: {
                defaultLocale: 'de',
                locales: {
                    de: 'de-DE',
                    en: 'en',
                },
            },
        }),
    ],
    image: {
        // Allow all remote patterns (https and http)
        remotePatterns: [
            {
                protocol: 'https',
            },
            {
                protocol: 'http',
            },
        ],
    },
});
