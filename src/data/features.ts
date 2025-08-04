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
                    'Struktur, Nutzerführung und Inhalte, die Vertrauen schaffen – und zur Anfrage führen.',
            },
            {
                icon: Mails,
                title: 'E-Mail & Funnel',
                description:
                    'Vom Leadmagnet bis zur automatisierten E-Mail-Strecke: Für mehr Anfragen und weniger Aufwand.',
            },
            {
                icon: Rss,
                title: 'Content & Sichtbarkeit',
                description:
                    'Blogartikel, Webseiten, Formate – gezielt geplant, gut geschrieben, suchmaschinenfreundlich.',
            },
            {
                icon: MessageCircle,
                title: 'Social Media Strategie',
                description: 'Präsenz auf den Kanälen, die für Ihr Unternehmen sinnvoll sind – mit Plan statt Dauerstress.',
            },
            {
                icon: Presentation,
                title: 'Projektleitung & Sparring',
                description: 'Ich begleite Prozesse, halte Projekte auf Kurs und koordiniere, was liegen geblieben ist.',
            },
        ],
    },
};
