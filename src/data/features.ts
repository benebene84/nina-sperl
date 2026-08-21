import { Zap, Heart, Coffee, Smile, MonitorSmartphone, Mails, Rss, MessageCircle, Presentation } from 'lucide-astro';

// Define the LucideIcon type based on the structure of Lucide icons
type LucideIcon = typeof Zap;

export interface Feature {
    icon?: LucideIcon;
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
                    'Eine Website, die nicht nur gut aussieht, sondern verkauft: mit klarer Struktur, verständlichen Inhalten und zielgerichteter Nutzerführung.',
            },
            {
                icon: Mails,
                title: 'E-Mail & Funnel',
                description:
                    'Ich entwickle E-Mail-Systeme, die aus Interessent:innen echte Kund:innen machen. Automatisiert, datenschutzkonform und persönlich.',
            },
            {
                icon: Rss,
                title: 'Content & Sichtbarkeit',
                description:
                    'Fachartikel, Blogposts oder Website-Texte, die Ihre Positionierung stärken und Sie bei Google sichtbar machen – mit Plan, statt nur irgendwie.',
            },
            {
                icon: MessageCircle,
                title: 'Social Media Strategie',
                description:
                    'Sie müssen nicht auf jedem Kanal tanzen. Ich helfe Ihnen, sichtbar zu werden:  wo es für Ihr Unternehmen sinnvoll ist.',
            },
            {
                icon: Presentation,
                title: 'Projektleitung & Sparring',
                description:
                    'Ich bringe Struktur in Ihre Marketingvorhaben, plane mit, halte auf Kurs und sorge dafür, dass die Dinge nicht wieder liegen bleiben.',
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
                    'Ein klarer Aufbau, verständliche Inhalte und eine Website, die nicht nur nett aussieht – sondern überzeugt und verkauft.',
            },
            {
                icon: Mails,
                title: 'E-Mail & Funnel',
                description:
                    'Systeme, die Interessent:innen in Kund:innen verwandeln. DSGVO-konform, menschlich, automatisiert – und mit Fokus auf Wirkung.',
            },
            {
                icon: Rss,
                title: 'Content & Sichtbarkeit',
                description:
                    'Positionierung, die online ankommt: In Blogartikeln, Webseiten oder Formaten, die Ihnen Reichweite bringen.',
            },
            {
                icon: MessageCircle,
                title: 'Social Media Strategie',
                description:
                    'Wenn Social Media sinnvoll ist, entwickeln wir eine klare Präsenz – ohne Dauerstress, aber mit klarer Linie.',
            },
            {
                icon: Presentation,
                title: 'Projektleitung & Sparring',
                description:
                    'Ich halte Marketingprojekte auf Kurs, priorisiere, strukturiere und begleite Sie operativ – damit aus Planung echte Umsetzung wird.',
            },
        ],
    },
};
