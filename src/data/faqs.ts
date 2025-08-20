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
                answer: 'Wir starten mit einem Erstgespräch, klären Ihre Ziele, und ich mache einen konkreten Vorschlag. Danach legen wir Prioritäten fest und gehen direkt in die Umsetzung.',
            },
            {
                question: 'Was kostet das?',
                answer: 'Nach unserem Kennenlernen erhalten Sie ein individuelles Angebot, passend zu Ihrer Situation und mit klar definiertem Umfang. Transparent und planbar.',
            },
            {
                question: 'Wir haben bereits eine Agentur – wie passt das?',
                answer: 'Ich arbeite ergänzend, strategisch und koordinierend. Oft braucht es jemanden, der intern mitdenkt, externe Partner:innen steuert und dafür sorgt, dass alles zusammenläuft.',
            },
            {
                question: 'Wir haben keine Zeit für Marketing.',
                answer: 'Dann ist es höchste Zeit, sich Unterstützung zu holen. Ich übernehme das für Sie: strukturiert, verlässlich und mit einem klaren Plan.',
            },
        ],
    },
    aboutMe: {
        id: 'aboutMe',
        faqs: [
            {
                question: 'Müssen wir unsere komplette Website neu machen?',
                answer: '<strong>Nicht unbedingt.</strong> Oft reicht es, gezielt zu überarbeiten: Texte, Struktur, Nutzerführung, CTAs. Ich prüfe, was sinnvoll ist – und was bleiben kann.',
            },
            {
                question: 'Brauchen wir Social Media – und wenn ja: welches?',
                answer: '<strong>Nur, wenn es wirklich zu Ihnen passt.</strong> Ich empfehle gezielt Kanäle, die Wirkung zeigen – nicht solche, die nur bespielt werden „weil man’s muss“.',
            },
            {
                question: 'Wie läuft die Zusammenarbeit ab?',
                answer: 'Wir starten mit einem klaren Fahrplan, setzen realistische Prioritäten und arbeiten in Etappen. Transparent, strukturiert und immer mit Blick auf Ergebnisse.',
            },
            {
                question: 'Wir haben niemanden im Team für Marketing. Geht das trotzdem?',
                answer: '<strong>Absolut.</strong> Genau dafür bin ich da – als externe Partnerin mit strategischem Blick und Umsetzungsstärke. Ich denke mit, strukturiere und setze um.',
            },
            {
                question: 'Was bringt uns das am Ende konkret?',
                answer: 'Eine klare Positionierung, eine professionelle Online-Präsenz, Systeme, die entlasten – und Sichtbarkeit, die zu Anfragen führt.',
            },
            {
                question: 'Wie viel Zeit müssen wir intern einplanen?',
                answer: '<strong>Weniger, als Sie denken</strong> – aber etwas Mitarbeit ist nötig, gerade am Anfang. Ich übernehme so viel wie möglich, aber ganz ohne Austausch geht’s nicht.',
            },
            {
                question: 'Wir haben bereits eine Agentur – wie passt Ihre Arbeit da rein?',
                answer: '<strong>Sehr gut.</strong> Ich arbeite gerne ergänzend oder koordinierend – als Schnittstelle zwischen internem Team, Agentur und dem großen Ganzen.',
            },
            {
                question: 'Wie schnell sehen wir Ergebnisse?',
                answer: 'Das hängt vom Projekt ab. Erste Effekte zeigen sich meist nach wenigen Wochen – zum Beispiel bessere Nutzerführung oder erste Anfragen über Ihre Website.',
            },
            {
                question: 'Bieten Sie auch einzelne Leistungen an – oder nur komplette Pakete?',
                answer: 'Ich schnüre keine starren Pakete. Wir schauen, was Sie wirklich brauchen – und bauen genau das passend auf. Punktuell oder umfassend.',
            },
            {
                question: 'Was kostet das Ganze?',
                answer: 'Nach einem ersten Gespräch erhalten Sie ein transparentes Angebot – passend zu Ihrem Ziel, Ihrer Ausgangslage und dem Aufwand.',
            },
            {
                question: 'Wie läuft die Abstimmung ab, wenn ich keine Zeit habe?',
                answer: 'Dann halten wir den Aufwand für Sie so gering wie möglich. Ich arbeite strukturiert vor, hole gezielt Ihr Feedback ein – und bringe Ihr Marketing trotzdem ins Laufen.',
            },
            {
                question: 'Übernehmen Sie auch die technische Umsetzung?',
                answer: ' Ich übernehme vieles selbst – zum Beispiel in WordPress, Mailtools oder Canva. Für spezielle technische Aufgaben ziehe ich auf Wunsch verlässliche Partner:innen hinzu. Sie müssen sich um nichts kümmern.',
            },
            {
                question: 'Was unterscheidet dich von einer Agentur?',
                answer: 'Ich bin Ihre direkte Ansprechpartnerin – strategisch wie operativ. Statt großer Teams, wechselnder Zuständigkeiten und Pitch-Folien gibt’s bei mir Klartext, kurze Wege und ehrliche Umsetzung. Persönlich, flexibel und mit Fokus auf Ergebnisse.',
            },
        ],
    },
};
