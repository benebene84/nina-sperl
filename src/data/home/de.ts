import { siteConfig } from '../config';
import type { HomeContent } from './types';
import aboutMeImage from '../../assets/images/home/nina-sperl.jpg';
import christianeSchneider from '../../assets/images/home/christiane-schneider.jpg';
import juliaThalhofer from '../../assets/images/home/julia-thalhofer.jpg';
import ulrikeJones from '../../assets/images/home/ulrike-jones.jpg';
import sebastianBesendorf from '../../assets/images/home/sebastian-besendorf.jpg';

export const homeDe: HomeContent = {
    seo: {
        title: 'Externe Marketingleitung München | Nina Sperl',
        description:
            'Ich mache sichtbar, was dein Marketing bringt, baue um, was nicht wirkt, und setze es selbst um. Für Unternehmen ohne eigene Marketingabteilung.',
    },
    anchors: {
        about: 'ueber-mich',
        work: 'projekt',
        services: 'zusammenarbeit',
    },
    hero: {
        eyebrow: 'Externe Marketingleitung aus München',
        title: 'Hier ein Post, da eine Anzeige. Ob sich irgendwas verändert, weiß keiner so genau.',
        subtitle: 'Ich mache sichtbar, was dein Marketing bringt.',
        description:
            'Dann baue ich um, was nicht wirkt, und setze es selbst um. Ab dann weißt du, wofür du bezahlst. Für inhabergeführte Unternehmen, die schon Geld in Marketing stecken. Eigene Marketingabteilung nicht nötig.',
        layout: 'split',
        buttons: [
            {
                text: 'Kostenloses Erstgespräch buchen',
                link: siteConfig.calendlyUrl,
                variant: 'primary',
                target: '_blank',
            },
        ],
    },
    outcomes: [
        '10 Jahre Marketing bei Bosch/BSH, von CRM bis Social Media.',
        'Strategie und Umsetzung aus einer Hand.',
        'Vor Ort in München, remote überall sonst.',
    ],
    about: {
        eyebrow: 'Über mich',
        headline: 'Zehn Jahre Bosch. Jetzt ohne Konzern drumherum.',
        description:
            '<p>Bei Bosch/BSH habe ich CRM und E-Mail-Marketing über alle Produkte und Kanäle neu aufgebaut, „Like a Bosch“ im Team mitentwickelt und zuletzt Social Media global verantwortet. Ich wollte dort immer wissen, wie es nach meinem Teil weitergeht.</p><p>Das mache ich jetzt für Unternehmen ohne Marketingabteilung: Ich weiß, was fehlt, baue es und sorge dafür, dass es läuft.</p>',
        aside: {
            title: 'KI nutze ich jeden Tag.',
            body: 'Sie macht die Umsetzung schneller, deshalb bezahlst du bei mir für Entscheidungen und Ergebnisse. Was rausgeht, prüfe ich selbst.',
        },
        image: {
            src: aboutMeImage,
            alt: 'Nina Sperl',
        },
    },
    principle: {
        eyebrow: 'So arbeite ich',
        headline: 'Erst sichtbar machen,<br>dann besser machen.',
        lead: 'Eine gute erste Version geht live. Danach optimieren wir mit echten Zahlen.',
        body: '<p><strong>Aufbau.</strong> Ich schaue mir an, was du gerade machst, was es kostet und was es bringt. Wo das niemand messen kann, richte ich es ein. Dann baue ich um, was nicht wirkt: Kanäle, Kampagnen, Website, Abläufe. Und zwar so, dass es auch ohne mich weiterläuft.</p><p><strong>Betrieb.</strong> Danach schaue ich jeden Monat auf die Zahlen, steuere nach und baue weiter. Dein Team oder deine Dienstleister setzen den Alltag um. Ich gebe die Richtung vor und hake nach.</p>',
    },
    fit: {
        fit: {
            eyebrow: 'Das passt, wenn',
            title: 'Du machst Marketing, aber niemand kann dir sagen, was es bringt.',
            items: [
                'Du gibst Geld für Marketing aus, aber niemand kann dir sagen, was davon Anfragen oder Buchungen bringt.',
                'Es gibt keine Marketingabteilung. Oder es gibt jemanden, der sich nur für die Hälfte zuständig fühlt.',
                'Du weißt, dass da mehr möglich ist, aber nicht, wo du anfangen sollst und wer es übernimmt.',
                'Eine eigene Marketingstelle lohnt sich für dich nicht. Marketing brauchst du trotzdem.',
            ],
            tone: 'primary',
        },
        notFit: {
            eyebrow: 'Eher nicht, wenn',
            title: 'Du suchst vor allem günstige Hände für einzelne Aufgaben.',
            items: [
                'Du hast noch kein festes Marketingbudget.',
                'Du suchst jemanden, der To-dos abarbeitet und nicht mitdenkt.',
                'Du willst lieber nicht so genau wissen, was funktioniert.',
            ],
            tone: 'white',
        },
    },
    caseStudy: {
        eyebrow: 'Ausgewähltes Projekt',
        title: 'Viel Angebot, keine eigene Marketingabteilung.',
        kicker: 'Boutique-Hotel · Ostafrika',
        features: [
            {
                number: '01',
                title: 'Ausgangslage',
                description:
                    'Hotel, mehrere Restaurants und Bars, Aktivitäten, Events. Marketing lief über viele Kanäle gleichzeitig, aber niemand konnte sagen, was davon Buchungen bringt.',
            },
            {
                number: '02',
                title: 'Was ich gebaut habe',
                description:
                    'Ein wöchentliches Kennzahlen-Cockpit für die Geschäftsführung. Das Google-Ads-Konto neu aufgesetzt. Bewertungsmanagement für alle Outlets. Den Newsletter auf ein neues System umgezogen. Einen Social-Media-Ablauf, den das Team selbst weiterführen kann. Eine neue Website und laufend Verbesserungen an den Seiten und am Tracking.',
            },
            {
                number: '03',
                title: 'Ergebnis',
                description:
                    'Kein Tracking, das haben wir geändert: Anbindung an GA4, alles mit Kennzahlen und Tracking-Links hinterlegt. Jeder QR-Code und jeder Link wird erfasst.',
            },
        ],
    },
    services: {
        eyebrow: 'Zusammenarbeit',
        title: 'Erst aufbauen, dann laufen lassen.',
        description:
            'Du bekommst, was sonst eine kleine Marketingabteilung macht. Von einer Person, mit KI für die Umsetzung.',
        features: [
            {
                title: 'Aufbau: Ich mache sichtbar, was wirkt, und baue um.',
                description:
                    '<p>Drei Monate. Ich finde heraus, was dein Marketing bringt, richte Messung ein, wo sie fehlt, und baue Kanäle, Kampagnen und Abläufe so um, dass sie funktionieren. Umsetzung inklusive.</p><p><strong>Monatlicher Festpreis ab 3.200 € zzgl. MwSt., Laufzeit 3 Monate.</strong></p>',
            },
            {
                title: 'Betrieb: Ich halte es auf Kurs.',
                description:
                    '<p>Jeden Monat ein klarer Stand: was läuft, was es bringt, was als Nächstes kommt. Ich steuere nach, baue weiter und stimme mich mit deinem Team und deinen Dienstleistern ab.</p><p><strong>Monatlicher Festpreis ab 1.600 € zzgl. MwSt.</strong></p>',
            },
            {
                title: 'Lieber selbst machen? Feedright.',
                description:
                    '<p>Mein Social-Media-Werkzeug für Claude. Es plant und baut deine Posts aus deinen eigenen Fotos, in deinem Look, und prüft sie, bevor du postest.</p><p><strong>Ab 79 € einmalig.</strong> Einrichtung durch mich für 490 €.</p>',
            },
        ],
    },
    testimonials: {
        eyebrow: 'Kundenstimmen',
        title: 'Ausgewählte Erfahrungen',
        description: 'Ehrliches Feedback von Menschen, die mit mir gearbeitet haben.',
        elements: [
            {
                headline: 'Ulrike Jones - Global Project Lead bei BSH Home Appliances Group',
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
        eyebrow: 'Häufige Fragen',
        title: 'Was du vor unserem ersten Gespräch vielleicht wissen möchtest.',
        faqs: [
            {
                question: 'Wie starten wir?',
                answer: 'Du erzählst mir, was gerade läuft, wo es hängt und was erreicht werden soll. Danach bekommst du eine ehrliche Einschätzung und einen konkreten Vorschlag.',
            },
            {
                question: 'Was kostet die Zusammenarbeit?',
                answer: 'Aufbau ab 3.200 € im Monat für drei Monate, Betrieb ab 1.600 € im Monat, jeweils zzgl. MwSt. Nach dem Erstgespräch bekommst du ein festes Angebot, ohne Nachverhandlungen.',
            },
            {
                question: 'Was passiert nach dem Aufbau?',
                answer: 'Du entscheidest. Ich bleibe im Betrieb dabei, oder dein Team übernimmt. Was ich baue, ist so angelegt, dass es auch ohne mich weiterläuft.',
            },
            {
                question: 'Und wenn sich zeigt, dass etwas nicht funktioniert?',
                answer: 'Dann stellen wir es ab oder um und stecken das Geld in das, was wirkt.',
            },
            {
                question: 'Wir haben bereits ein Team oder eine Agentur. Wozu brauchen wir dich?',
                answer: 'Damit aus guter Einzelarbeit ein gutes Gesamtergebnis wird. Ich gebe Richtung, löse offene Entscheidungen und sorge dafür, dass alle auf dasselbe Ziel hinarbeiten.',
            },
            {
                question: 'Musst du dafür bei uns vor Ort sein?',
                answer: 'Nein. In München komme ich gern vorbei, alles andere läuft remote. Das funktioniert, wenn Zuständigkeiten klar sind und Entscheidungen nicht tagelang herumliegen. Darum kümmere ich mich.',
            },
            {
                question: 'Setzt du auch selbst um?',
                answer: 'Ja. Wenn etwas schnell erledigt werden muss und in meine Expertise fällt, mache ich es selbst. Gleichzeitig achte ich darauf, dass ich nicht zum Flaschenhals für alles werde.',
            },
        ],
    },
    cta: {
        eyebrow: 'Erstgespräch',
        title: 'Erzähl mir, was du gerade alles machst.',
        description:
            'Ich sage dir ehrlich, was davon etwas bringt und was du dir sparen kannst. 30 Minuten, kostenlos.',
        button: {
            text: 'Kostenloses Erstgespräch buchen',
            link: siteConfig.calendlyUrl,
            variant: 'white',
            target: '_blank',
        },
    },
};
