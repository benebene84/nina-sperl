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
                description:
                    'Nicht jedes Unternehmen muss auf Instagram. Aber die richtigen Kanäle gezielt zu bespielen, lohnt sich – wenn man weiß, warum. Ich helfe Ihnen, das sinnvoll anzugehen.',
            },
            {
                icon: Presentation,
                title: 'Projektleitung & Sparring',
                description:
                    'Ich koordiniere externe Partner, halte Prozesse auf Kurs und begleite die Umsetzung – damit das, was geplant wird, auch fertig wird.',
            },
        ],
    },
};
