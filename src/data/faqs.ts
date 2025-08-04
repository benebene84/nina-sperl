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
                question: '„Wie läuft das ab?“',
                answer: 'Ich mache einen klaren Vorschlag, wir legen gemeinsam Prioritäten fest – und dann geht es los.',
            },
            {
                question: '„Was kostet das?“',
                answer: 'Nach dem Erstgespräch erhalten Sie ein faires, passendes Angebot – mit klarer Leistung.',
            },
            {
                question: '„Wir haben eine Agentur – wie passt das?“',
                answer: "Ich arbeite ergänzend und koordinierend – als Schnittstelle zwischen intern und extern.",
            },
            {
                question: '„Ich habe keine Zeit für Marketing.“',
                answer: 'Perfekt – dann brauchen Sie jemanden, der sich kümmert. Das übernehme ich',
            }
        ],
    },
};
