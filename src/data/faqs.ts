export interface FaqItem {
    question: string;
    answer: string;
}

export interface FaqList {
    id: string;
    faqs: FaqItem[];
}

export const faqLists: Record<string, FaqList> = {
    main: {
        id: 'main',
        faqs: [
            {
                question: 'Wie läuft das ab?',
                answer: 'Sie erzählen mir, wo Sie stehen – ich mache einen klaren Vorschlag. Dann starten wir.',
            },
            {
                question: 'Was kostet das?',
                answer: 'Sie erhalten ein faires, transparentes Angebot nach dem Erstgespräch – modular, ohne Überraschungen.',
            },
            {
                question: 'Wir haben eine Agentur – wie passt das?',
                answer: "Ich arbeite als Koordinatorin, Sparringspartnerin oder Ergänzung – damit intern & extern besser zusammenarbeiten.",
            },
            {
                question: 'Wir haben keine Zeit für Marketing.',
                answer: 'Dann wird es höchste Zeit, dass jemand sich kümmert – und dafür sorge ich.',
            }
        ],
    },
    aboutMe: {
        id: 'aboutMe',
        faqs: [
            {
                question: 'Müssen wir unsere komplette Website neu machen?',
                answer: '<strong>Nicht zwangsläufig.</strong> Oft genügt es, Ihre vorhandene Website gezielt zu überarbeiten: bessere Texte, klarere Struktur, stärkere Handlungsführung. Ich analysiere, was bleiben kann – und was besser werden sollte.',
            },
            {
                question: 'Brauchen wir Social Media – und wenn ja: welches?',
                answer: '<strong>Nicht jedes Unternehmen muss überall sichtbar sein.</strong> Wir prüfen gemeinsam, ob Social Media für Ihre Zielgruppe sinnvoll ist – und wenn ja, wo. Kein Aktionismus, sondern Präsenz mit Plan.',
            },
            {
                question: 'Wie läuft die Zusammenarbeit mit dir ab?',
                answer: '<strong>Sie sagen mir, wo Sie stehen – ich entwickle eine konkrete Strategie.</strong> Danach begleite ich die Umsetzung Schritt für Schritt. Ich arbeite selbstständig, halte Sie auf dem Laufenden und sorge für Klarheit im Prozess.',
            },
            {
                question: 'Wir haben niemanden im Team für Marketing. Geht das trotzdem?',
                answer: '<strong>Ja.</strong> Genau dafür bin ich da. Ich bringe Struktur, koordiniere ggf. externe Partner und halte die Fäden in der Hand – damit Sie sich auf Ihr Tagesgeschäft konzentrieren können.',
            },
            {
                question: 'Was bringt uns das am Ende konkret?',
                answer: '<strong>Ein Marketing, das funktioniert.</strong> Eine Website, die gefunden wird. Inhalte, die Vertrauen aufbauen. Systeme, die Anfragen bringen. Kein „Wir müssten mal…“, sondern: „Das läuft jetzt.“',
            },
            {
                question: 'Wie viel Zeit müssen wir intern einplanen?',
                answer: '<strong>Weniger, als Sie denken.</strong> Ich arbeite effizient, mit Wochenzielen, klaren Prioritäten und in Etappen. Sie geben Rückmeldung, ich setze um – und wir bleiben jederzeit auf dem gleichen Stand.',
            },
            {
                question: 'Wir haben bereits eine Agentur – wie passt deine Arbeit da rein?',
                answer: '<strong>Perfekt.</strong> Ich bin keine Konkurrenz zur Agentur – sondern die Verbindung zwischen Ihrer internen Realität und der externen Umsetzung. Ich sorge dafür, dass alle Beteiligten am gleichen Ziel arbeiten: Sie behalten den Überblick, ich bringe Struktur rein – und die Agentur bekommt klare Vorgaben, statt lose To-dos. Ob Strategie, Briefing, Content oder Koordination: Ich bin die Instanz dazwischen, die mitdenkt, mitsteuert – und im Zweifel auch mit übersetzt.',
            },
            {
                question: 'Wie schnell sehen wir Ergebnisse?',
                answer: 'Marketing ist kein Sofortverkauf – aber richtig umgesetzt, merken Sie schnell einen Unterschied: bessere Anfragen, klarere Rückmeldungen, mehr Vertrauen. Wir besprechen realistische Ziele und legen messbare Meilensteine fest.',
            },
            {
                question: 'Bieten Sie auch einzelne Leistungen an – oder nur komplette Pakete?',
                answer: 'Ich denke immer ganzheitlich, aber nicht alles muss auf einmal passieren. Je nach Bedarf kann ich einzelne Bereiche übernehmen – z. B. Texte, Funnel, Website-Struktur oder Projektleitung.',
            },
            {
                question: 'Was kostet das Ganze?',
                answer: 'Ich arbeite mit Paketpreisen oder Projektpauschalen – transparent und planbar. Nach dem Kennenlerngespräch bekommen Sie ein Angebot, das zu Ihrer Situation passt.',
            },
            {
                question: 'Wie läuft die Abstimmung ab, wenn ich keine Zeit habe?',
                answer: 'Ich arbeite eigenständig, mit klarer Struktur, Wochenplänen und kurzer Abstimmung per E-Mail oder Video. Sie müssen nicht viel vorbereiten – ich halte Sie auf dem Laufenden, ohne Sie zu überfordern.',
            },
            {
                question: 'Übernehmen Sie auch die technische Umsetzung?',
                answer: 'Ich kümmere mich um Inhalte, Struktur und Nutzerführung. Ich kann viel im Bereich Design und Technik selbst machen. Für spezielle Anforderungen arbeite ich mit Spezialist:innen zusammen – oder koordiniere Ihre bestehenden Partner.',
            },
            {
                question: 'Was unterscheidet dich von einer Agentur?',
                answer: 'Bei mir gibt’s keine PowerPoint-Folien ohne Ergebnis. Ich denke strategisch, aber ich setze auch selbst um. Ich arbeite hands-on, effizient und auf Augenhöhe – ohne unnötige Overhead-Prozesse.',
            }
        ],
    },
};
