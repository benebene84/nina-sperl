import type { ImageMetadata } from 'astro';
import type { FaqItem } from '@data/faqs';

export interface HomeContent {
    seo: {
        title: string;
        description: string;
    };
    anchors: {
        about: string;
        work: string;
        services: string;
    };
    hero: {
        eyebrow: string;
        title: string;
        subtitle: string;
        description: string;
        layout: 'split';
        buttons: {
            text: string;
            link: string;
            variant: 'primary';
            target?: string;
        }[];
    };
    outcomes: string[];
    about: {
        eyebrow: string;
        headline: string;
        description: string;
        aside: {
            title: string;
            body: string;
        };
        image: {
            src: ImageMetadata;
            alt: string;
        };
    };
    principle: {
        eyebrow: string;
        headline: string;
        lead: string;
        body: string;
    };
    fit: {
        fit: {
            eyebrow: string;
            title: string;
            items: string[];
            tone: 'primary';
        };
        notFit: {
            eyebrow: string;
            title: string;
            items: string[];
            tone: 'white';
        };
    };
    caseStudy: {
        eyebrow: string;
        title: string;
        kicker: string;
        features: {
            number: string;
            title: string;
            description: string;
        }[];
        quote?: {
            text: string;
            attribution: string;
        };
    };
    services: {
        eyebrow: string;
        title: string;
        description?: string;
        features: {
            title: string;
            description: string;
        }[];
    };
    testimonials: {
        eyebrow: string;
        title: string;
        description: string;
        elements: {
            headline: string;
            quote: string;
            image: {
                src: ImageMetadata;
                alt: string;
            };
        }[];
    };
    faqs: {
        eyebrow: string;
        title: string;
        faqs: FaqItem[];
    };
    cta: {
        eyebrow: string;
        title: string;
        description: string;
        button: {
            text: string;
            link: string;
            variant: 'white';
            target?: '_blank' | '_self';
        };
    };
}
