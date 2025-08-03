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
                title: 'Pinterest Marketing',
                description:
                    'Durch ansprechende Pins, thematische Pinnwände und gezielte Keywords können Unternehmen ihre Reichweite erhöhen, Traffic auf ihre Website lenken und langfristig Kunden gewinnen. Besonders effektiv ist Pinterest für Lifestyle-, Mode-, Food- und DIY-Themen.',
            },
            {
                icon: Shield,
                title: 'Email / Funnel Management',
                description:
                    'E-Mail- und Funnel-Management umfasst den strategischen Aufbau und die Pflege automatisierter E-Mail-Kampagnen, um Interessenten systematisch zu Kunden zu machen. Dabei werden Kontakte durch einen Sales Funnel geführt – vom ersten Kontakt bis zum Kaufabschluss.',
            },
            {
                icon: TabletSmartphone,
                title: 'Content Creation',
                description:
                    'Ziel ist es, die Zielgruppe zu informieren, zu unterhalten oder zum Handeln zu bewegen – etwa durch Blogartikel, Social-Media-Posts oder Website-Inhalte. Hochwertiger Content stärkt die Markenpräsenz, verbessert die Sichtbarkeit bei Suchmaschinen und fördert die Kundenbindung.',
            },
            {
                icon: Smile,
                title: 'Meinen Mann lieben',
                description: 'Und mich für seine Arbeit erkenntlich zeigen.',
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
