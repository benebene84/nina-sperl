import { Zap, Shield, Heart, Coffee, Smile, Type, TabletSmartphone, CodeXml } from 'lucide-astro';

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
                icon: Zap,
                title: 'Website & Texte',
                description:
                    'Struktur, Nutzerführung und Inhalte, die Vertrauen schaffen – und zur Anfrage führen.',
            },
            {
                icon: Shield,
                title: 'E-Mail & Funnel',
                description:
                    'Vom Leadmagnet bis zur automatisierten E-Mail-Strecke: Für mehr Anfragen und weniger Aufwand.',
            },
            {
                icon: TabletSmartphone,
                title: 'Content & Sichtbarkeit',
                description:
                    'Blogartikel, Webseiten, Formate – gezielt geplant, gut geschrieben, suchmaschinenfreundlich.',
            },
            {
                icon: Smile,
                title: 'Social Media Strategie',
                description: 'Präsenz auf den Kanälen, die für Ihr Unternehmen sinnvoll sind – mit Plan statt Dauerstress.',
            },
            {
                icon: Smile,
                title: 'Projektleitung & Sparring',
                description: 'Ich begleite Prozesse, halte Projekte auf Kurs und koordiniere, was liegen geblieben ist.',
            },
        ],
    },
    secondary: {
        id: 'secondary',
        features: [
            {
                icon: Heart,
                title: 'Made with Love',
                description: 'Crafted with attention to detail',
            },
            {
                icon: Coffee,
                title: 'Always Fresh',
                description: 'Regular updates and improvements',
            },
            {
                icon: Smile,
                title: 'User Friendly',
                description: 'Intuitive and easy to use',
            },
        ],
    },
};
