import { siteConfig } from './config';

export type Locale = 'de' | 'en';

export type MenuItem = {
    name: string;
    link: string;
};

export type ChromeCopy = {
    nav: MenuItem[];
    cta: {
        name: string;
        link: string;
        target?: string;
    };
    cookie: {
        message: string;
        acceptAll: string;
        acceptNecessary: string;
    };
};

export const localeMeta: Record<Locale, { htmlLang: string; ogLocale: string }> = {
    de: { htmlLang: 'de', ogLocale: 'de_DE' },
    en: { htmlLang: 'en', ogLocale: 'en' },
};

export const homePaths: Record<Locale, string> = {
    de: '/',
    en: '/en',
};

export const chrome: Record<Locale, ChromeCopy> = {
    de: {
        nav: [
            { name: 'Über mich', link: '/#ueber-mich' },
            { name: 'Projekt', link: '/#projekt' },
            { name: 'Zusammenarbeit', link: '/#zusammenarbeit' },
            { name: 'EN', link: '/en' },
        ],
        cta: {
            name: 'Erstgespräch buchen',
            link: siteConfig.calendlyUrl,
            target: '_blank',
        },
        cookie: {
            message:
                'Wir verwenden Cookies, um die Website bereitzustellen und zu verbessern. Du kannst notwendige Cookies zulassen oder alle akzeptieren.',
            acceptAll: 'Alle akzeptieren',
            acceptNecessary: 'Nur notwendige',
        },
    },
    en: {
        nav: [
            { name: 'About', link: '/en#about' },
            { name: 'Work', link: '/en#work' },
            { name: 'Working together', link: '/en#services' },
            { name: 'DE', link: '/' },
        ],
        cta: {
            name: 'Book an intro call',
            link: siteConfig.calendlyUrl,
            target: '_blank',
        },
        cookie: {
            message:
                'We use cookies to provide and improve the website. You can allow necessary cookies or accept all.',
            acceptAll: 'Accept all',
            acceptNecessary: 'Necessary only',
        },
    },
};

export function getLocale(value?: string | null): Locale {
    return value === 'en' ? 'en' : 'de';
}
