import { siteConfig } from '../config';
import type { HomeContent } from './types';
import aboutMeImage from '../../assets/images/home/nina-sperl.jpg';
import christianeSchneider from '../../assets/images/home/christiane-schneider.jpg';
import juliaThalhofer from '../../assets/images/home/julia-thalhofer.jpg';
import ulrikeJones from '../../assets/images/home/ulrike-jones.jpg';
import sebastianBesendorf from '../../assets/images/home/sebastian-besendorf.jpg';

export const homeDe: HomeContent = {
    seo: {
        title: 'Nina Sperl | Externe Marketingleitung',
        description:
            'Ich setze Prioritäten, steuere Team und Dienstleister und bringe Marketingprojekte wirklich ins Ziel.',
    },
    anchors: {
        about: 'ueber-mich',
        work: 'projekt',
        services: 'zusammenarbeit',
    },
    hero: {
        eyebrow: 'Externe Marketingleitung / Fractional Marketing Lead',
        title: 'Zu viele Marketingprojekte. Zu wenig, das wirklich fertig wird?',
        subtitle: 'Ich bringe dein Marketing ins Ziel.',
        description:
            'Ich setze klare Prioritäten, löse offene Entscheidungen und halte Team und Dienstleister auf Kurs – bis Website, Kampagne oder Content wirklich live sind. Für inhabergeführte Unternehmen, die bereits ins Marketing investieren und jetzt mehr Output daraus brauchen.',
        layout: 'split',
        buttons: [
            {
                text: 'Projekt besprechen',
                link: siteConfig.calendlyUrl,
                variant: 'primary',
                target: '_blank',
            },
        ],
    },
    outcomes: ['Klarere Entscheidungen.', 'Weniger Leerlauf.', 'Mehr Umsetzung.'],
    about: {
        eyebrow: 'Über mich – und was du davon hast',
        headline:
            'Zehn Jahre Markenführung bei Bosch/BSH. Heute bringe ich dieses Niveau in Unternehmen, die keine eigene Marketingleitung brauchen.',
        description:
            '<p>Ich habe selbst Content entwickelt, Kampagnen gesteuert, Websites aufgebaut, Funnels konzipiert und Marken positioniert. Deshalb kann ich einschätzen, was eine gute Lösung braucht – und ob ein Vorschlag wirklich trägt oder nur gut klingt.</p><p>Vor allem aber sehe ich, wenn Dinge auseinanderlaufen: wenn Entscheidungen fehlen, zwei Dienstleister am gleichen Thema arbeiten oder eine gute Idee in der Umsetzung verwässert. Dann sortiere ich, entscheide mit dir und bringe das Thema weiter.</p><p>Am Ende soll nicht noch ein Konzept auf deinem Tisch liegen. Die Kampagne soll live sein. Die Website soll funktionieren. Der Content soll produziert werden. Und du sollst wissen, woran dein Marketing gerade arbeitet und warum.</p>',
        aside: {
            title: 'KI setze ich ein. Aber nicht fürs Etikett.',
            body: 'Ich baue KI dort in Prozesse ein, wo sie Arbeit abnimmt oder Qualität absichert – zum Beispiel mit Review-Agenten in einer Content-Pipeline. Wenn der klassische Weg besser ist, bleibt es beim klassischen Weg.',
        },
        image: {
            src: aboutMeImage,
            alt: 'Nina Sperl',
        },
    },
    principle: {
        eyebrow: 'Mein Arbeitsprinzip',
        headline: 'Better done<br>than perfect.',
        lead: 'Eine gute erste Version bringt uns weiter als die perfekte Version, die nie live geht.',
        body: '<p>Ich habe im Konzern oft genug erlebt, wie lange intern an 100 oder 110 Prozent gearbeitet wird – nur um nach dem Launch festzustellen, dass der Markt etwas anderes braucht. Oder dass man schlicht zu spät dran ist.</p><p>Deshalb arbeite ich lieber mit einem klaren MVP: gut genug, um das Unternehmen professionell zu vertreten, und fokussiert genug, um schnell live zu gehen. Ab dann optimieren wir anhand echter Reaktionen, Daten und Rückmeldungen – nicht nach Bauchgefühl im Konferenzraum.</p><p><strong>Nicht halb fertig. Nicht beliebig. Sondern pragmatisch, verantwortungsvoll und nah am Markt.</strong></p>',
    },
    fit: {
        fit: {
            eyebrow: 'Das passt, wenn',
            title: 'Dein Marketing macht viel. Aber es kommt zu wenig davon wirklich ins Ziel.',
            items: [
                'Marketing läuft bereits – kostet aber zu viel Abstimmung und bringt zu wenig verlässlichen Output.',
                'Du arbeitest mit mehreren Dienstleister:innen oder einem kleinen Team, aber niemand setzt klare Prioritäten.',
                'Du willst schneller zu guten Entscheidungen kommen, ohne gleich eine eigene Marketingleitung einzustellen.',
            ],
            tone: 'primary',
        },
        notFit: {
            eyebrow: 'Eher nicht, wenn',
            title: 'Du suchst vor allem günstige Hände für einzelne Aufgaben.',
            items: [
                'Du hast noch kein festes Marketingbudget.',
                'Du suchst vor allem möglichst günstige Unterstützung.',
                'Du brauchst jemanden, der einfach nur eine To-do-Liste abarbeitet.',
            ],
            tone: 'white',
        },
    },
    caseStudy: {
        eyebrow: 'Ausgewähltes Projekt',
        title: 'Von fragmentierten Outlets zu einer Marke mit klarer Stimme.',
        kicker: 'Boutique-Resort · Ostafrika',
        features: [
            {
                number: '01',
                title: 'Ausgangslage',
                description:
                    'Unterkunft, Gastronomie, Aktivitäten und Events – aber keine interne Marketingstruktur, keine einheitliche Markenidentität und keine verlässliche Content-Pipeline.',
            },
            {
                number: '02',
                title: 'Meine Rolle',
                description:
                    'Ich führe Tagesgeschäft und strategische Richtung, koordiniere Dienstleister und Kreativteam und steuere Content-Produktion, Kampagnen und Shootings.',
            },
            {
                number: '03',
                title: 'Was heute anders läuft',
                description:
                    'Kampagnen, Website und Content-Produktion folgen gemeinsamen Prioritäten. Aus Einzelmaßnahmen entsteht eine Marke mit klarer Stimme.',
            },
        ],
        quote: {
            text: '„Testimonial folgt.“',
            attribution: 'Owner & Creative Director · Boutique-Resort',
        },
    },
    services: {
        eyebrow: 'Zusammenarbeit',
        title: 'Laufende Führung oder ein klar abgegrenztes Projekt.',
        features: [
            {
                title: 'Ich halte dein Marketing dauerhaft auf Kurs.',
                description:
                    '<p>Ich entscheide mit dir, was zuerst passieren muss, verteile klare Verantwortlichkeiten und hake nach, bis etwas wirklich fertig ist.</p><p>So entstehen weniger spontane Einzelaktionen, weniger doppelte Arbeit und mehr Output, der auf ein gemeinsames Ziel einzahlt.</p>',
            },
            {
                title: 'Ich bringe ein konkretes Projekt ins Ziel.',
                description:
                    '<p>Zum Beispiel eine Positionierung, Kampagne oder einen Website-Relaunch. Wir definieren, was am Ende stehen muss – und ich übernehme den Weg dorthin.</p><p>Strategie, Koordination und meine eigene Umsetzung kommen aus einer Hand.</p>',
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
                answer: 'Du erzählst mir, was gerade läuft, wo es hängt und was eigentlich erreicht werden soll. Danach bekommst du von mir eine ehrliche Einschätzung und einen konkreten Vorschlag – kein aufgeblähtes Konzept.',
            },
            {
                question: 'Was kostet die Zusammenarbeit?',
                answer: 'Das hängt davon ab, wie viele Themen und Beteiligte ich steuere und wie viel ich selbst umsetze. Nach unserem Gespräch bekommst du ein klares Angebot. Keine Überraschungen und kein Nachverhandeln bei jedem kleinen To-do.',
            },
            {
                question: 'Wir haben bereits ein Team oder eine Agentur. Wozu brauchen wir dich?',
                answer: 'Damit aus guter Einzelarbeit ein gutes Gesamtergebnis wird. Ich gebe Richtung, löse offene Entscheidungen und sorge dafür, dass alle auf dasselbe Ziel hinarbeiten.',
            },
            {
                question: 'Musst du dafür bei uns vor Ort sein?',
                answer: 'Nein. Ich führe komplexe Marketingprojekte auch vollständig remote. Das funktioniert, wenn Zuständigkeiten klar sind und Entscheidungen nicht tagelang herumliegen – genau darum kümmere ich mich.',
            },
            {
                question: 'Setzt du auch selbst um?',
                answer: 'Ja. Wenn etwas schnell erledigt werden muss und in meine Expertise fällt, mache ich es selbst. Gleichzeitig achte ich darauf, dass ich nicht zum Flaschenhals für alles werde.',
            },
        ],
    },
    cta: {
        eyebrow: 'Zu viele offene Themen und niemand hält sie zusammen?',
        title: 'Dann lass uns dein Marketing endlich wieder ins Arbeiten bringen.',
        description:
            'Erzähl mir, was gerade gleichzeitig auf deinem Tisch liegt. Ich sage dir ehrlich, wo ich ansetzen würde – und ob ich dafür die Richtige bin.',
        button: {
            text: 'Projekt besprechen',
            link: siteConfig.calendlyUrl,
            variant: 'white',
            target: '_blank',
        },
    },
};
