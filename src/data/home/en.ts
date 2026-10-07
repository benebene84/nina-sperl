import { siteConfig } from '../config';
import type { HomeContent } from './types';
import aboutMeImage from '../../assets/images/home/nina-sperl.jpg';
import christianeSchneider from '../../assets/images/home/christiane-schneider.jpg';
import juliaThalhofer from '../../assets/images/home/julia-thalhofer.jpg';
import ulrikeJones from '../../assets/images/home/ulrike-jones.jpg';
import sebastianBesendorf from '../../assets/images/home/sebastian-besendorf.jpg';

export const homeEn: HomeContent = {
    seo: {
        title: 'Nina Sperl | Fractional Marketing Lead',
        description: 'I set priorities, align teams and partners, and get marketing projects across the finish line.',
    },
    anchors: {
        about: 'about',
        work: 'work',
        services: 'services',
    },
    hero: {
        eyebrow: 'Fractional Marketing Lead',
        title: 'Too many marketing projects. Not enough actually getting finished?',
        subtitle: 'I get your marketing across the finish line.',
        description:
            'I set clear priorities, resolve open decisions and keep teams and partners moving until the website, campaign or content is genuinely live. For owner-led businesses that already invest in marketing and need more output from it.',
        layout: 'split',
        buttons: [
            {
                text: 'Discuss a project',
                link: siteConfig.calendlyUrl,
                variant: 'primary',
                target: '_blank',
            },
        ],
    },
    outcomes: ['Clearer decisions.', 'Less drift.', 'More delivered.'],
    about: {
        eyebrow: 'About me – and why that matters to you',
        headline:
            'Ten years of brand leadership at Bosch/BSH. Now applied to businesses that do not need a full-time marketing department.',
        description:
            '<p>I have developed content, led campaigns, built websites, designed funnels and positioned brands myself. That means I can tell what a strong solution needs – and whether an idea will hold up beyond the presentation.</p><p>More importantly, I see when work starts to drift: when a decision is missing, two partners are solving the same problem, or a strong idea gets diluted in execution. I step in, create clarity and move the work forward.</p><p>The outcome should not be another deck on your desk. The campaign should be live. The website should work. The content should get produced. And you should know what marketing is working on – and why.</p>',
        aside: {
            title: 'AI where it genuinely helps.',
            body: 'I build AI into workflows when it removes repetitive work or improves quality. If the traditional route works better, we use the traditional route.',
        },
        image: {
            src: aboutMeImage,
            alt: 'Nina Sperl',
        },
    },
    principle: {
        eyebrow: 'How I work',
        headline: 'Better done<br>than perfect.',
        lead: 'A strong first version teaches us more than a perfect version that never launches.',
        body: '<p>I have seen teams spend months pushing work from 100 to 110 percent internally – only to discover after launch that the market needs something else. Or that the opportunity has already moved on.</p><p>I prefer a clear MVP: professional enough to represent the business well, focused enough to launch quickly. From there, we improve based on real behaviour, data and feedback – not assumptions made in a meeting room.</p><p><strong>Not half-finished. Not careless. Pragmatic, responsible and close to the market.</strong></p>',
    },
    fit: {
        fit: {
            eyebrow: 'A good fit if',
            title: 'Your marketing is busy. But too little is making it over the line.',
            items: [
                'You already invest in marketing, but too much time is lost in coordination and unclear decisions.',
                'You work with several partners or a small team, but no one owns the bigger picture.',
                'You need senior marketing leadership and hands-on support without a full-time hire.',
            ],
            tone: 'primary',
        },
        notFit: {
            eyebrow: 'Probably not a fit if',
            title: 'You mainly need inexpensive hands for isolated tasks.',
            items: [
                'You do not have a defined marketing budget yet.',
                'Your main priority is the cheapest execution resource.',
                'You need someone to simply work through a task list.',
            ],
            tone: 'white',
        },
    },
    caseStudy: {
        eyebrow: 'Selected work',
        title: 'From fragmented outlets to one brand with a clear voice.',
        kicker: 'Boutique resort · East Africa',
        features: [
            {
                number: '01',
                title: 'The starting point',
                description:
                    'Accommodation, restaurants, experiences and events – but no internal marketing structure, consistent brand identity or reliable content pipeline.',
            },
            {
                number: '02',
                title: 'My role',
                description:
                    'I lead day-to-day marketing and strategic direction, coordinate partners and the creative team, and steer campaigns, productions and shoots.',
            },
            {
                number: '03',
                title: 'What changed',
                description:
                    'Campaigns, website work and content production now follow shared priorities. Separate activities are becoming one brand with a clear voice.',
            },
        ],
        quote: {
            text: '“Client testimonial to follow.”',
            attribution: 'Owner & Creative Director · Boutique Resort',
        },
    },
    services: {
        eyebrow: 'Ways to work together',
        title: 'Ongoing leadership or a focused project.',
        features: [
            {
                title: 'I keep your marketing on course.',
                description:
                    '<p>I help decide what needs to happen first, assign clear ownership and follow through until the work is done.</p><p>That means fewer reactive one-offs, less duplicated effort and more output tied to a shared goal.</p>',
            },
            {
                title: 'I get a defined project delivered.',
                description:
                    '<p>A positioning, campaign or website relaunch. We define what needs to exist at the end – and I take ownership of getting there.</p><p>Strategy, coordination and hands-on execution come together.</p>',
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
                quote: 'Ich hatte das Vergnügen, mehrere Jahre mit Nina zusammenzuarbeiten, und kann sie uneingeschränkt empfehlen. Sie ist sehr zuverlässig und bringt starke strategische wie operative Expertise im Marketing mit. Besonders beeindruckt haben mich ihre Fähigkeiten im Online-Marketing, insbesondere im E-Mail-Marketing und in den sozialen Medien. Ihr strukturierter Ansatz und ihr Gespür für wirkungsvolle Inhalte haben unsere Projekte spürbar bereichert.',
                image: {
                    src: ulrikeJones,
                    alt: 'Ulrike Jones',
                },
            },
            {
                headline: 'Sebastian B. - Creative Director',
                quote: 'Die Zusammenarbeit mit Nina war unkompliziert und effektiv. Ich hatte bei Nina nie das Gefühl nur “Dienstleister” zu sein, sondern es war eine strategische Partnerschaft auf Augenhöhe. Glücklicherweise wusste Nina, was sie wollte, konnte es klar kommunizieren und hat trotzdem Raum für Ideen gelassen.  [...] Wer also eine Brand Managerin sucht, die sowohl das große Bild als auch die Details im Blick hat, ist bei ihr richtig. Ich habe immer gerne mit Nina zusammengearbeitet!',
                image: {
                    src: sebastianBesendorf,
                    alt: 'Sebastian B.',
                },
            },
            {
                headline: 'Christiane Schneider - Institut für Kinderwunsch Coaching',
                quote: 'Ich arbeite mit Nina am Aufbau meines Blogs sowie meiner Pinterest-Präsenz – und bin sehr zufrieden! [...]Die Zusammenarbeit ist durchweg angenehm, professionell und auf Augenhöhe. Nina kommuniziert klar, hält Timings ein und passt sich flexibel an, wenn es nötig ist. Sie ist für mich nicht einfach eine Dienstleisterin, sondern eine echte Partnerin – strategisch, mitdenkend und entlastend. Klare Empfehlung für alle, die sich digitale Sichtbarkeit mit Substanz und Struktur wünschen!',
                image: {
                    src: christianeSchneider,
                    alt: 'Christiane Schneider',
                },
            },
            {
                headline: 'Julia Thalhofer - Lilamaas Fotografie',
                quote: 'Ich muss ein großes Lob aussprechen! Nina hat mich sehr gut beraten und mir vor allem Pinterest so gut erklärt wie niemand anderes. Sie hat mich immer auf den neusten Stand gebracht und mich tatkräftig unterstützt. Wir konnten super gut zusammenarbeiten und hatten auch viel Freude bei dem realisieren meiner Vorstellungen. Ich würde Nina immer weiter empfehlen! Professionell, einfühlsam und stark in der Umsetzung! Vielen Dank liebe Nina!',
                image: {
                    src: juliaThalhofer,
                    alt: 'Julia Thalhofer',
                },
            },
        ],
    },
    faqs: {
        eyebrow: 'Frequently asked questions',
        title: 'What you may want to know before we talk.',
        faqs: [
            {
                question: 'How do we start?',
                answer: 'You tell me what is running, where things are stuck and what the business actually needs to achieve. I then give you an honest assessment and a concrete proposal – not an inflated strategy deck.',
            },
            {
                question: 'What does it cost?',
                answer: 'That depends on the number of workstreams, people and partners I manage, and how much I execute myself. After our first conversation, you receive a clear and transparent proposal.',
            },
            {
                question: 'We already have an agency or team. Why would we need you?',
                answer: 'Because strong individual work still needs direction. I set priorities, resolve open decisions and make sure everyone is working towards the same business outcome.',
            },
            {
                question: 'Can you lead remotely?',
                answer: 'Yes. I manage complex marketing workstreams fully remotely and across countries and time zones. Clear ownership and fast decisions matter more than sharing an office.',
            },
            {
                question: 'Are you hands-on as well?',
                answer: 'Yes. If something sits within my expertise and is faster to do directly, I do it. At the same time, I make sure I do not become the bottleneck for everything.',
            },
        ],
    },
    cta: {
        eyebrow: 'Too many open threads and no one holding them together?',
        title: 'Let’s get your marketing moving again.',
        description:
            'Tell me what is currently competing for attention. I will be honest about where I would start – and whether I am the right person to help.',
        button: {
            text: 'Discuss a project',
            link: siteConfig.calendlyUrl,
            variant: 'white',
            target: '_blank',
        },
    },
};
