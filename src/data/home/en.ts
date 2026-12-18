import { siteConfig } from '../config';
import type { HomeContent } from './types';
import aboutMeImage from '../../assets/images/home/nina-sperl.jpg';
import christianeSchneider from '../../assets/images/home/christiane-schneider.jpg';
import juliaThalhofer from '../../assets/images/home/julia-thalhofer.jpg';
import ulrikeJones from '../../assets/images/home/ulrike-jones.jpg';
import sebastianBesendorf from '../../assets/images/home/sebastian-besendorf.jpg';

export const homeEn: HomeContent = {
    seo: {
        title: 'Freelance Head of Marketing, Munich | Nina Sperl',
        description:
            'I make visible what your marketing achieves, rebuild what isn\'t working and do the work myself. For businesses without an in-house marketing team.',
    },
    anchors: {
        about: 'about',
        work: 'work',
        services: 'services',
    },
    hero: {
        eyebrow: 'External head of marketing, based in Munich',
        title: 'A post here, an ad there. Whether any of it changes anything, nobody quite knows.',
        subtitle: 'I make visible what your marketing achieves.',
        description:
            'Then I rebuild what isn\'t working and do the work myself. From then on, you know what you are paying for. For owner-led businesses that already put money into marketing. No in-house marketing team required.',
        layout: 'split',
        buttons: [
            {
                text: 'Book a free intro call',
                link: siteConfig.calendlyUrl,
                variant: 'primary',
                target: '_blank',
            },
        ],
    },
    outcomes: [
        '10 years of marketing at Bosch/BSH, from CRM to social media.',
        'Strategy and execution from one person.',
        'In person in Munich, remote everywhere else.',
    ],
    about: {
        eyebrow: 'About me',
        headline: 'Ten years at Bosch. Now without the corporation around it.',
        description:
            '<p>At Bosch/BSH I rebuilt CRM and email marketing across all products and channels, co-developed “Like a Bosch” as part of the team and finally led social media globally. I always wanted to know what happened after my part was done.</p><p>That is what I do now for businesses without a marketing department: I know what is missing, I build it and I make sure it runs.</p>',
        aside: {
            title: 'I use AI every day.',
            body: 'It makes the execution faster, so you pay me for decisions and results. I check everything before it goes out.',
        },
        image: {
            src: aboutMeImage,
            alt: 'Nina Sperl',
        },
    },
    principle: {
        eyebrow: 'How I work',
        headline: 'First make it visible,<br>then make it better.',
        lead: 'A good first version goes live. Then we improve it with real numbers.',
        body: '<p><strong>Build.</strong> I look at what you are doing, what it costs and what it brings in. Where nobody can measure it, I set that up. Then I rebuild what isn\'t working: channels, campaigns, website, processes. And I build it so it keeps running without me.</p><p><strong>Run.</strong> After that I look at the numbers every month, adjust and keep building. Your team or your agencies handle the day-to-day. I set the direction and follow up.</p>',
    },
    fit: {
        fit: {
            eyebrow: 'This is for you if',
            title: 'You do marketing, but nobody can tell you what it achieves.',
            items: [
                'You spend money on marketing, but nobody can tell you which part brings in enquiries or bookings.',
                'There is no marketing department. Or there is someone who feels responsible for half of it.',
                'You know there is more potential, but not where to start or who should take it on.',
                'A full-time marketing hire does not make sense for you. You still need marketing.',
            ],
            tone: 'primary',
        },
        notFit: {
            eyebrow: 'Probably not if',
            title: 'You are mainly looking for cheap hands for individual tasks.',
            items: [
                'You don\'t have a fixed marketing budget yet.',
                'You are looking for someone to tick off to-dos without thinking along.',
                'You would rather not know exactly what works.',
            ],
            tone: 'white',
        },
    },
    caseStudy: {
        eyebrow: 'Selected project',
        title: 'Plenty on offer, no in-house marketing team.',
        kicker: 'Boutique hotel · East Africa',
        features: [
            {
                number: '01',
                title: 'Starting point',
                description:
                    'Hotel, several restaurants and bars, activities, events. Marketing ran across many channels at once, but nobody could say which of it brought in bookings.',
            },
            {
                number: '02',
                title: 'What I built',
                description:
                    'A weekly KPI cockpit for management. A rebuilt Google Ads account. Review management for every outlet. The newsletter moved to a new system. A social media workflow the team can run themselves. A new website, with ongoing improvements to the pages and the tracking.',
            },
            {
                number: '03',
                title: 'Result',
                description:
                    'There was no tracking. That has changed: GA4 connected, everything backed by KPIs and tracking links. Every QR code and every link is now measured.',
            },
        ],
    },
    services: {
        eyebrow: 'Working together',
        title: 'Build it first, then let it run.',
        description:
            'You get what a small marketing department would do. From one person, using AI for the execution.',
        features: [
            {
                title: 'Build: I make visible what works and rebuild the rest.',
                description:
                    '<p>Three months. I find out what your marketing achieves, set up measurement where it is missing and rebuild channels, campaigns and processes until they work. Execution included.</p><p><strong>Fixed monthly fee from €3,200 plus VAT, 3-month term.</strong></p>',
            },
            {
                title: 'Run: I keep it on course.',
                description:
                    '<p>A clear status every month: what is running, what it brings in, what comes next. I adjust, keep building and coordinate with your team and agencies.</p><p><strong>Fixed monthly fee from €1,600 plus VAT.</strong></p>',
            },
            {
                title: 'Rather do it yourself? Feedright.',
                description:
                    '<p>My social media tool for Claude. It plans and builds your posts from your own photos, in your look, and checks them before you post.</p><p><strong>From €79, one-off.</strong> Set-up by me for €490.</p>',
            },
        ],
    },
    testimonials: {
        eyebrow: 'Client voices',
        title: 'Selected experiences',
        description: 'Honest feedback from people I have worked with.',
        elements: [
            {
                headline: 'Ulrike Jones - Global Project Lead at BSH Home Appliances Group',
                quote: 'Ich hatte das Vergnügen, mehrere Jahre mit Nina zusammenzuarbeiten, und kann sie uneingeschränkt empfehlen. Sie ist sehr zuverlässig und bringt starke strategische wie operative Expertise im Marketing mit.',
                image: {
                    src: ulrikeJones,
                    alt: 'Ulrike Jones',
                },
            },
            {
                headline: 'Sebastian B. - Creative Director',
                quote: 'Ich hatte bei Nina nie das Gefühl nur “Dienstleister” zu sein, sondern es war eine strategische Partnerschaft auf Augenhöhe. [...] Wer also eine Brand Managerin sucht, die sowohl das große Bild als auch die Details im Blick hat, ist bei ihr richtig.',
                image: {
                    src: sebastianBesendorf,
                    alt: 'Sebastian B.',
                },
            },
            {
                headline: 'Christiane Schneider - Institut für Kinderwunsch Coaching',
                quote: 'Sie ist für mich nicht einfach eine Dienstleisterin, sondern eine echte Partnerin – strategisch, mitdenkend und entlastend. Klare Empfehlung für alle, die sich digitale Sichtbarkeit mit Substanz und Struktur wünschen!',
                image: {
                    src: christianeSchneider,
                    alt: 'Christiane Schneider',
                },
            },
            {
                headline: 'Julia Thalhofer - Lilamaas Fotografie',
                quote: 'Nina hat mich sehr gut beraten und mir vor allem Pinterest so gut erklärt wie niemand anderes. Professionell, einfühlsam und stark in der Umsetzung!',
                image: {
                    src: juliaThalhofer,
                    alt: 'Julia Thalhofer',
                },
            },
        ],
    },
    faqs: {
        eyebrow: 'FAQ',
        title: 'What you might want to know before we talk.',
        faqs: [
            {
                question: 'How do we start?',
                answer: 'You tell me what is running, where it is stuck and what you want to achieve. Then you get an honest assessment and a concrete proposal.',
            },
            {
                question: 'What does it cost?',
                answer: 'Build from €3,200 a month for three months, run from €1,600 a month, both plus VAT. After the intro call you get a fixed quote, without renegotiation.',
            },
            {
                question: 'What happens after the build phase?',
                answer: 'You decide. I stay on for the running phase, or your team takes over. Everything I build is set up to keep running without me.',
            },
            {
                question: 'And if something turns out not to work?',
                answer: 'Then we switch it off or change it and put the money into what works.',
            },
            {
                question: 'We already have a team or an agency. Why do we need you?',
                answer: 'So that good individual work adds up to a good overall result. I set direction, resolve open decisions and make sure everyone works towards the same goal.',
            },
            {
                question: 'Do you need to be on site?',
                answer: 'No. In Munich I am happy to come by, everything else runs remotely. It works when responsibilities are clear and decisions don\'t sit around for days. That is what I take care of.',
            },
            {
                question: 'Do you do the work yourself?',
                answer: 'Yes. If something needs doing quickly and is within my expertise, I do it myself. At the same time I make sure I don\'t become the bottleneck for everything.',
            },
        ],
    },
    cta: {
        eyebrow: 'Intro call',
        title: 'Tell me everything you are working on right now.',
        description:
            'I will tell you honestly which of it brings results and what you can skip. 30 minutes, free of charge.',
        button: {
            text: 'Book a free intro call',
            link: siteConfig.calendlyUrl,
            variant: 'white',
            target: '_blank',
        },
    },
};
