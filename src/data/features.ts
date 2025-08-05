import { Zap, Heart, Coffee, Smile, MonitorSmartphone, Mails, Rss, MessageCircle, Presentation } from 'lucide-astro';

// Define the LucideIcon type based on the structure of Lucide icons
type LucideIcon = typeof Zap;

export interface Feature {
    icon: LucideIcon;
    title: string;
    description: string;
}

export interface FeatureList {
    id: string;
    features: Feature[];
}

// Example feature lists
export const featureLists: Record<string, FeatureList> = {
    main: {
        id: 'main',
        features: [
            {
                icon: MonitorSmartphone,
                title: 'Website & Texte',
                description:
                    'Klarer Aufbau, Inhalte, die verstanden werden – und eine Website, die nicht nur nett aussieht, sondern verkauft.',
            },
            {
                icon: Mails,
                title: 'E-Mail & Funnel',
                description:
                    'Systeme, die Interessent:innen in Kund:innen verwandeln – automatisiert, DSGVO-konform und menschlich.',
            },
            {
                icon: Rss,
                title: 'Content & Sichtbarkeit',
                description:
                    'Positionierung, die online ankommt – in Blogartikeln, Webseiten oder gezieltem Fachcontent.',
            },
            {
                icon: MessageCircle,
                title: 'Social Media Strategie',
                description: 'Präsenz auf den Kanälen, die wirklich zu Ihnen passen. Kein Druck, sondern Klarheit.',
            },
            {
                icon: Presentation,
                title: 'Projektleitung & Sparring',
                description: 'Ich halte Marketingvorhaben auf Kurs – damit sie nicht irgendwo stecken bleiben.',
            },
        ],
    },
    offer: {
        id: 'offer',
        features: [
            {
                icon: MonitorSmartphone,
                title: 'Website & Texte',
                description:
                    'Ich entwickle oder überarbeite Ihre Website – mit einer klaren Struktur, verständlichen Inhalten und Handlungsführung, die nicht überfordert, sondern führt.',
            },
            {
                icon: Mails,
                title: 'E-Mail & Funnel',
                description:
                    'Sie gewinnen neue Kontakte – aber verlieren sie wieder? Ich entwickle ein System, das Interessent:innen in Kund:innen verwandelt: mit Leadmagnet, E-Mail-Serie und klarem Ziel.',
            },
            {
                icon: Rss,
                title: 'Content & Sichtbarkeit',
                description:
                    'Ich helfe Ihnen, Inhalte zu entwickeln, die gefunden werden – bei Google, auf Ihrer Seite, über Empfehlungen. Klar positioniert, strategisch aufgebaut.',
            },
            {
                icon: MessageCircle,
                title: 'Social Media Strategie',
                description: 'Nicht jedes Unternehmen muss auf Instagram. Aber die richtigen Kanäle gezielt zu bespielen, lohnt sich – wenn man weiß, warum. Ich helfe Ihnen, das sinnvoll anzugehen.',
            },
            {
                icon: Presentation,
                title: 'Projektleitung & Sparring',
                description: 'Ich koordiniere externe Partner, halte Prozesse auf Kurs und begleite die Umsetzung – damit das, was geplant wird, auch fertig wird.',
            },
        ],
    },
};
