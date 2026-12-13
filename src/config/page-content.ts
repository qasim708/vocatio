import type { Locale } from "@/config/site";

export type ContentBlock = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; text: string }[];
  style?: "cards" | "highlight" | "timeline";
};

export type FAQEntry = {
  question: string;
  answer: string;
};

export type PageContent = {
  eyebrow: string;
  title: string;
  headline: string;
  intro: string[];
  blocks: ContentBlock[];
  cta?: { label: string; href: string };
  faq?: { companiesTitle: string; individualsTitle: string; companies: FAQEntry[]; individuals: FAQEntry[] };
  legalWarning?: string;
  layout?: "founder" | "process" | "faq" | "legal";
};

const de: Record<string, PageContent> = {
  "fuer-unternehmen": {
    eyebrow: "VOCATIO / FÜR UNTERNEHMEN",
    title: "Für Unternehmen",
    headline: "Starke Kommunikation. Passende Fachkräfte.",
    intro: [
      "Der Erfolg eines Unternehmens hängt wesentlich von seinen Mitarbeitern und seiner Kommunikation ab.",
      "Doch geeignete Fachkräfte zu finden, offene Stellen überzeugend zu präsentieren und die eigene Arbeitgebermarke zu stärken, stellt viele Unternehmen vor Herausforderungen.",
      "VOCATIO unterstützt Sie dabei, Ihre Arbeitgeberkommunikation professionell auszurichten und passende Mitarbeiter zu gewinnen.",
    ],
    blocks: [
      {
        title: "Unsere Leistungen für Unternehmen",
        style: "cards",
        steps: [
          { title: "Stellenanzeigen und Stellenkommunikation", text: "Wir erstellen professionelle und zielgruppenorientierte Stellenanzeigen, die Aufgaben, Anforderungen und Arbeitgeber überzeugend darstellen." },
          { title: "Employer Branding", text: "Wir unterstützen Sie dabei, Ihre Arbeitgeberidentität sprachlich und kommunikativ herauszuarbeiten. So können Sie Ihre Stärken als Arbeitgeber sichtbar machen." },
          { title: "Personalvermittlung", text: "Wir unterstützen Sie bei der Suche nach geeigneten Fachkräften und bringen Unternehmensanforderungen und Bewerberprofile zusammen." },
          { title: "Unternehmenskommunikation", text: "Wir erstellen und optimieren Texte für Ihre externe und interne Kommunikation – professionell, verständlich und adressatengerecht." },
        ],
      },
      {
        title: "Warum VOCATIO?",
        paragraphs: [
          "Wir betrachten Personalgewinnung nicht isoliert.",
          "Eine gute Stellenanzeige ist mehr als eine Auflistung von Anforderungen. Sie muss die richtige Zielgruppe ansprechen und gleichzeitig ein realistisches Bild des Unternehmens vermitteln.",
          "Eine erfolgreiche Personalvermittlung beginnt nicht erst beim Vorstellungsgespräch. Sie beginnt mit dem Verständnis für die tatsächlichen Anforderungen einer Position.",
          "Durch meine Verbindung aus Wirtschaftswissenschaften, Personalmanagement und Wirtschaftspädagogik bringe ich unterschiedliche Perspektiven in diese Arbeit ein.",
        ],
      },
      { title: "Unser Ziel", paragraphs: ["Wir möchten Sie dabei unterstützen, Ihre Arbeitgeberkommunikation zu verbessern, geeignete Bewerber anzusprechen und langfristig erfolgreiche Personalentscheidungen zu treffen."] },
    ],
    cta: { label: "Jetzt unverbindlich Kontakt aufnehmen", href: "kontakt" },
  },
  "stellenanzeigen-unternehmenskommunikation": {
    eyebrow: "VOCATIO / STELLENANZEIGEN & KOMMUNIKATION",
    title: "Stellenanzeigen und Unternehmenskommunikation",
    headline: "Die richtigen Worte für die richtigen Menschen.",
    intro: [
      "Professionelle Kommunikation beginnt mit Verständnis. Eine Stellenanzeige entscheidet häufig darüber, ob sich geeignete Kandidaten angesprochen fühlen oder weiterklicken.",
      "Wir unterstützen Sie dabei, Ihre offenen Positionen verständlich, professionell und zielgruppenorientiert zu präsentieren.",
    ],
    blocks: [
      {
        title: "Erstellung von Stellenanzeigen",
        bullets: [
          "Formulierung aussagekräftiger Stellenbeschreibungen",
          "Verständliche Darstellung von Aufgaben und Verantwortlichkeiten",
          "Präzise Formulierung fachlicher und persönlicher Anforderungen",
          "Zielgruppenorientierte Ansprache potenzieller Bewerber",
          "Professionelle und ansprechende Textgestaltung",
        ],
      },
      {
        title: "Optimierung bestehender Stellenanzeigen",
        paragraphs: ["Ihre Stellenanzeigen sind bereits vorhanden, erreichen aber nicht die gewünschten Bewerber? Wir überprüfen Aufbau, Verständlichkeit, Sprache und Zielgruppenansprache und erarbeiten Verbesserungsvorschläge."],
      },
      {
        title: "Unternehmenskommunikation",
        paragraphs: ["Darüber hinaus unterstützen wir Sie bei:"],
        bullets: [
          "Unternehmensbeschreibungen",
          "Firmen- und Leistungsprofilen",
          "Geschäftlichen Anschreiben",
          "Informations- und Kommunikationstexten",
          "Texten für Ihre Internetpräsenz",
        ],
      },
      {
        title: "Employer Branding – als Arbeitgeber überzeugen",
        paragraphs: [
          "Warum sollten sich qualifizierte Menschen gerade für Ihr Unternehmen entscheiden? Gemeinsam arbeiten wir Ihre Arbeitgeberstärken heraus und bringen diese sprachlich auf den Punkt.",
          "Dabei geht es nicht um austauschbare Werbeversprechen, sondern um eine glaubwürdige Darstellung Ihrer Unternehmenskultur, Werte und beruflichen Möglichkeiten.",
          "Gute Kommunikation schafft Aufmerksamkeit. Glaubwürdige Kommunikation schafft Vertrauen.",
        ],
        style: "highlight",
      },
    ],
    cta: { label: "Stellenanzeige oder Textprojekt anfragen", href: "kontakt" },
  },
  "employer-branding": {
    eyebrow: "VOCATIO / EMPLOYER BRANDING",
    title: "Employer Branding",
    headline: "Als Arbeitgeber sichtbar werden. Mit einer Kommunikation, die überzeugt.",
    intro: [
      "Der Wettbewerb um qualifizierte Mitarbeiter beginnt lange vor dem eigentlichen Bewerbungsprozess.",
      "Unternehmen müssen zeigen, wofür sie stehen, was sie auszeichnet und welche beruflichen Perspektiven sie bieten. Genau hier setzt Employer Branding an.",
    ],
    blocks: [
      {
        title: "Was macht Ihr Unternehmen als Arbeitgeber besonders?",
        bullets: [
          "Ihre Werte und Unternehmenskultur",
          "Ihre besonderen Stärken als Arbeitgeber",
          "Ihre beruflichen Entwicklungsmöglichkeiten",
          "Ihre Arbeitsbedingungen und Angebote",
          "Ihre Zielgruppen auf dem Arbeitsmarkt",
        ],
      },
      {
        title: "Unsere Unterstützung",
        style: "cards",
        steps: [
          { title: "Arbeitgeberprofil", text: "Wir formulieren, was Ihr Unternehmen als Arbeitgeber auszeichnet." },
          { title: "Kommunikationskonzepte", text: "Wir helfen Ihnen, Ihre Arbeitgeberbotschaften klar und einheitlich zu vermitteln." },
          { title: "Stellenanzeigen", text: "Wir übertragen Ihre Arbeitgeberidentität in zielgruppenorientierte Stellenanzeigen." },
          { title: "Unternehmenstexte", text: "Wir unterstützen bei der sprachlichen Darstellung Ihrer Leistungen, Werte und beruflichen Perspektiven." },
        ],
      },
      {
        title: "Unser Verständnis von Employer Branding",
        paragraphs: ["Eine starke Arbeitgebermarke entsteht nicht durch große Versprechen, sondern durch eine glaubwürdige Kommunikation. VOCATIO unterstützt Sie dabei, Ihre tatsächlichen Stärken sichtbar zu machen."],
        style: "highlight",
      },
    ],
    cta: { label: "Arbeitgeberkommunikation verbessern", href: "kontakt" },
  },
  personalvermittlung: {
    eyebrow: "VOCATIO / PERSONALVERMITTLUNG",
    title: "Personalvermittlung",
    headline: "Die richtigen Menschen für die richtigen Aufgaben.",
    intro: [
      "Die Besetzung einer offenen Position ist eine wichtige unternehmerische Entscheidung.",
      "Neben fachlichen Qualifikationen spielen Berufserfahrung, Motivation, persönliche Vorstellungen und die Anforderungen des Unternehmens eine entscheidende Rolle.",
      "VOCATIO unterstützt Unternehmen dabei, geeignete Kandidaten zu finden und berufliche Perspektiven mit betrieblichen Anforderungen zusammenzuführen.",
    ],
    blocks: [
      {
        title: "Unser Vermittlungsprozess",
        style: "timeline",
        steps: [
          { title: "Bedarf verstehen", text: "Wir besprechen Ihre offene Position, Ihre Erwartungen und die fachlichen sowie persönlichen Anforderungen." },
          { title: "Kandidaten identifizieren", text: "Auf Basis des Anforderungsprofils unterstützen wir die Suche nach geeigneten Bewerbern." },
          { title: "Qualifikationen und Passung betrachten", text: "Wir betrachten die beruflichen Erfahrungen, Kompetenzen und Vorstellungen der Kandidaten im Verhältnis zur ausgeschriebenen Position." },
          { title: "Zusammenführen", text: "Wir bringen Unternehmen und geeignete Bewerber miteinander in Kontakt und begleiten den weiteren Auswahlprozess." },
          { title: "Erfolgreich besetzen", text: "Unser Ziel ist eine Personalentscheidung, die sowohl für das Unternehmen als auch für den Bewerber eine passende Perspektive bietet." },
        ],
      },
      {
        title: "Was uns auszeichnet",
        paragraphs: [
          "Ich kenne die Personaldienstleistung aus praktischer Verantwortung. Von August 2016 bis Februar 2019 war ich als Abteilungsleiter bei der Kuhn GmbH Personalmanagement tätig.",
          "Zu meinen Aufgaben gehörten unter anderem Kundenakquise, Kundenbetreuung, Mitarbeiterbewerbung und -auswahl, Personalführung, Personaleinsatzplanung und Organisation.",
          "Diese Erfahrungen bilden eine wichtige Grundlage für das Verständnis betrieblicher Personalentscheidungen.",
        ],
      },
      { title: "Für welche Unternehmen?", paragraphs: ["Wir richten uns an Unternehmen, die qualifizierte Mitarbeiter suchen und Wert auf eine persönliche, strukturierte Zusammenarbeit legen."] },
    ],
    cta: { label: "Personalbedarf besprechen", href: "kontakt" },
  },
  "fuer-privatpersonen": {
    eyebrow: "VOCATIO / FÜR PRIVATPERSONEN",
    title: "Für Privatpersonen",
    headline: "Ihre berufliche Zukunft beginnt mit einem überzeugenden Auftritt.",
    intro: [
      "Eine Bewerbung ist mehr als ein Lebenslauf und ein Anschreiben. Sie ist die Möglichkeit, die eigene Persönlichkeit, beruflichen Erfahrungen und Kompetenzen überzeugend darzustellen.",
      "VOCATIO begleitet Sie auf Ihrem beruflichen Weg – von der ersten Bewerbung bis zur beruflichen Neuorientierung.",
    ],
    blocks: [
      {
        title: "Unsere Angebote",
        style: "cards",
        steps: [
          { title: "Bewerbungsunterlagen", text: "Wir erstellen und optimieren professionelle Lebensläufe und Anschreiben, die Ihre Qualifikationen und persönlichen Stärken verständlich präsentieren." },
          { title: "Bewerbungscoaching", text: "Wir unterstützen Sie dabei, Ihre beruflichen Kompetenzen zu erkennen, Ihre Bewerbungsstrategie zu entwickeln und sich überzeugend zu präsentieren." },
          { title: "Karrierecoaching", text: "Sie möchten sich beruflich verändern, neue Perspektiven entwickeln oder Ihre nächsten Schritte planen? Wir begleiten Sie bei der Reflexion Ihrer beruflichen Möglichkeiten." },
        ],
      },
      {
        title: "Für wen ist unser Angebot geeignet?",
        bullets: [
          "Berufseinsteiger",
          "Auszubildende und Absolventen",
          "Berufserfahrene",
          "Menschen in beruflichen Veränderungsphasen",
          "Wiedereinsteiger",
          "Bewerber mit dem Wunsch nach beruflicher Neuorientierung",
        ],
      },
      {
        title: "Unsere Philosophie",
        paragraphs: [
          "Jeder Mensch bringt individuelle Erfahrungen, Fähigkeiten und Potenziale mit. Unser Anspruch ist es, diese sichtbar zu machen und gemeinsam eine überzeugende berufliche Perspektive zu entwickeln.",
          "Ihre Fähigkeiten verdienen eine überzeugende Präsentation.",
        ],
        style: "highlight",
      },
    ],
    cta: { label: "Individuelle Beratung anfragen", href: "kontakt" },
  },
  bewerbungsunterlagen: {
    eyebrow: "VOCATIO / BEWERBUNGSUNTERLAGEN",
    title: "Bewerbungsunterlagen",
    headline: "Professionell. Individuell. Aussagekräftig.",
    intro: [
      "Der erste Eindruck entscheidet häufig darüber, ob eine Bewerbung näher betrachtet wird. Ein professioneller Lebenslauf und ein überzeugendes Anschreiben helfen Ihnen, Ihre Erfahrungen und Kompetenzen strukturiert zu präsentieren.",
    ],
    blocks: [
      {
        title: "Lebenslauf",
        paragraphs: ["Wir unterstützen Sie bei der Erstellung und Überarbeitung eines übersichtlichen, professionellen und individuellen Lebenslaufs.", "Dabei achten wir auf:"],
        bullets: [
          "Struktur und Übersichtlichkeit",
          "Vollständigkeit und Verständlichkeit",
          "Aussagekräftige Tätigkeitsbeschreibungen",
          "Hervorhebung relevanter Kompetenzen",
          "Einheitliche und professionelle Gestaltung",
        ],
      },
      {
        title: "Anschreiben",
        paragraphs: ["Ein gutes Anschreiben stellt eine Verbindung zwischen Ihrem Profil und der angestrebten Position her.", "Wir unterstützen Sie dabei:"],
        bullets: [
          "Ihre Motivation überzeugend auszudrücken",
          "Ihre Eignung nachvollziehbar darzustellen",
          "Ihre Erfahrungen gezielt hervorzuheben",
          "Individuell auf Stellenangebote einzugehen",
          "Sprachlich präzise und authentisch zu formulieren",
        ],
      },
      {
        title: "Bewerbungsunterlagen für besondere Situationen",
        paragraphs: ["Auch bei beruflichen Veränderungen, längeren Beschäftigungspausen oder einem Quereinstieg unterstützen wir Sie dabei, Ihre berufliche Entwicklung nachvollziehbar darzustellen."],
      },
      {
        title: "Individuell statt standardisiert",
        paragraphs: ["Wir arbeiten nicht mit austauschbaren Standardformulierungen. Ihre Bewerbung soll Ihre tatsächlichen Qualifikationen, Erfahrungen und Stärken widerspiegeln."],
        style: "highlight",
      },
    ],
    cta: { label: "Bewerbungsunterlagen anfragen", href: "kontakt" },
  },
  "bewerbungs-karrierecoaching": {
    eyebrow: "VOCATIO / COACHING",
    title: "Bewerbungs- und Karrierecoaching",
    headline: "Klarheit gewinnen. Potenziale erkennen. Chancen nutzen.",
    intro: [
      "Nicht immer ist klar, welcher berufliche Weg der richtige ist. Manchmal fehlt die passende Bewerbungsstrategie. Manchmal bestehen Unsicherheiten bei der eigenen beruflichen Ausrichtung oder beim Auftreten im Bewerbungsprozess.",
      "VOCATIO bietet Ihnen eine individuelle Begleitung.",
    ],
    blocks: [
      {
        title: "Bewerbungscoaching",
        bullets: [
          "Ihre persönliche Bewerbungsstrategie",
          "Die Auswahl geeigneter Stellenangebote",
          "Die Darstellung Ihrer beruflichen Kompetenzen",
          "Die Vorbereitung auf Vorstellungsgespräche",
          "Typische Fragen im Bewerbungsprozess",
          "Ihr professionelles Auftreten",
        ],
      },
      {
        title: "Karrierecoaching",
        paragraphs: ["Sie möchten sich beruflich neu orientieren? Gemeinsam betrachten wir:"],
        bullets: [
          "Ihre bisherigen beruflichen Erfahrungen",
          "Ihre Interessen und Fähigkeiten",
          "Ihre persönlichen Vorstellungen",
          "Mögliche berufliche Entwicklungswege",
          "Ihre nächsten konkreten Schritte",
        ],
      },
      {
        title: "Pädagogische Kompetenz als Grundlage",
        paragraphs: ["Durch mein Studium der Wirtschaftspädagogik und meine praktische Unterrichtserfahrung bringe ich ein besonderes Verständnis für Lern- und Entwicklungsprozesse mit. Mein Anspruch ist es, Inhalte verständlich zu vermitteln, individuelle Voraussetzungen zu berücksichtigen und Menschen bei ihrer Weiterentwicklung zu begleiten."],
      },
      {
        title: "Unsere Zusammenarbeit",
        paragraphs: ["Im Mittelpunkt stehen Sie und Ihre berufliche Situation. Wir entwickeln keine pauschalen Lösungen, sondern orientieren uns an Ihren persönlichen Zielen."],
        style: "highlight",
      },
    ],
    cta: { label: "Coachinggespräch anfragen", href: "kontakt" },
  },
  "ueber-vocatio": {
    eyebrow: "VOCATIO / ÜBER UNS",
    title: "Über VOCATIO",
    headline: "Kompetenz. Erfahrung. Leidenschaft.",
    intro: [
      "VOCATIO verbindet drei Bereiche, die im beruflichen Alltag eng miteinander zusammenhängen: Wirtschaft, Personal und Kommunikation.",
      "Unsere Überzeugung ist, dass erfolgreiche berufliche Verbindungen entstehen, wenn Menschen und Unternehmen wirklich zueinander passen.",
    ],
    blocks: [
      {
        title: "Unsere drei Kompetenzbereiche",
        style: "cards",
        steps: [
          { title: "Wirtschaftliches Verständnis", text: "Unternehmen müssen wirtschaftlich handeln, ihre Ziele erreichen und geeignete Mitarbeiter finden. Wir berücksichtigen betriebliche Anforderungen und wirtschaftliche Zusammenhänge." },
          { title: "Pädagogische Kompetenz", text: "Berufliche Entwicklung bedeutet Lernen, Veränderung und Weiterentwicklung. Wir legen Wert auf eine verständliche, individuelle und zielorientierte Begleitung." },
          { title: "Sprachliche Präzision", text: "Ob Stellenanzeige, Bewerbungsanschreiben oder Unternehmensprofil: Sprache vermittelt Informationen, schafft Orientierung und beeinflusst den ersten Eindruck." },
        ],
      },
      {
        title: "Unsere Philosophie",
        paragraphs: [
          "Wir glauben an eine professionelle Zusammenarbeit auf Augenhöhe. Unternehmen benötigen Menschen, die zu ihren Anforderungen passen. Bewerber benötigen Unterstützung, um ihre Fähigkeiten überzeugend darzustellen.",
          "VOCATIO möchte beide Seiten zusammenbringen.",
        ],
        style: "highlight",
      },
      { title: "Vertrauen. Dialog. Erfolg.", paragraphs: ["Drei Kompetenzen. Ein Ziel. Menschen und Unternehmen erfolgreich verbinden."] },
    ],
  },
  "michael-franke": {
    eyebrow: "VOCATIO / FIRMENGRÜNDER",
    title: "Michael Franke",
    headline: "Gründer und Inhaber von VOCATIO",
    intro: [
      "Hinter VOCATIO stehe ich, Michael Franke. Mein beruflicher Werdegang verbindet wirtschaftswissenschaftliche Grundlagen, praktische Erfahrungen im Personalmanagement und eine akademische sowie berufliche Qualifikation im Bereich der Wirtschaftspädagogik.",
      "Diese Kombination prägt meine Arbeitsweise und bildet das Fundament von VOCATIO.",
    ],
    layout: "founder",
    blocks: [
      {
        title: "Mein akademischer Hintergrund",
        paragraphs: [
          "Mein Studium der Wirtschaftswissenschaften an der Universität Leipzig schloss ich 2016 mit dem Bachelor of Science ab. Im September 2022 folgte der Masterabschluss in Wirtschaftspädagogik an der Universität Konstanz.",
          "Im Studium beschäftigte ich mich unter anderem mit betriebs- und wirtschaftspädagogischen Fragestellungen, Didaktik, pädagogischer Psychologie, wirtschaftswissenschaftlichen Zusammenhängen und sprachlichen Kompetenzen.",
        ],
      },
      {
        title: "Meine praktische Erfahrung im Personalmanagement",
        paragraphs: ["Von August 2016 bis Februar 2019 war ich als Abteilungsleiter bei der Kuhn GmbH Personalmanagement in Ulm tätig.", "Dabei sammelte ich praktische Erfahrungen in der Zusammenarbeit mit Unternehmen aus Industrie, Handwerk und Handel."],
        bullets: [
          "Akquise und Betreuung von Unternehmenskunden",
          "Mitarbeitergewinnung und Bewerberauswahl",
          "Einstellung und Entlassung von Mitarbeitern",
          "Personalführung und Organisation",
          "Personaleinsatzplanung und -überwachung",
          "Verwaltungsaufgaben im Personalmanagement",
        ],
      },
      {
        title: "Meine pädagogische Erfahrung",
        paragraphs: [
          "Von November 2022 bis Juli 2023 war ich als Lehrkraft an den ProGenius Privaten Beruflichen Schulen tätig. Dort unterrichtete ich das Fach Deutsch in verschiedenen kaufmännischen Schularten und Bildungsgängen.",
          "Diese Tätigkeit ergänzte mein wirtschaftliches und personalbezogenes Profil um praktische Erfahrungen in der Vermittlung von Wissen und der Begleitung von Lernprozessen.",
        ],
      },
      {
        title: "Weitere Qualifikationen",
        bullets: [
          "IHK-Seminar „Betriebliche Bildungsarbeit mit Auszubildenden“ im Januar 2022 mit 20 Unterrichtsstunden.",
          "Nachweis der inhaltlichen Anforderungen der Ausbildereignungsverordnung durch eine staatliche Prüfung vom 30. September 2022; Befreiung von der Ausbildereignungsprüfung gemäß § 6 Absatz 3 AEVO.",
        ],
      },
      {
        title: "Warum ich VOCATIO gegründet habe",
        paragraphs: [
          "In meinem beruflichen Werdegang habe ich unterschiedliche Perspektiven kennengelernt: die Anforderungen von Unternehmen, die Bedeutung geeigneter Mitarbeiter, die Herausforderungen beruflicher Entwicklung und die Wirkung professioneller Kommunikation.",
          "Aus diesen Erfahrungen entstand die Idee zu VOCATIO. Ich möchte meine wirtschaftlichen, personalbezogenen und pädagogischen Kompetenzen miteinander verbinden und sowohl Unternehmen als auch Privatpersonen einen konkreten Mehrwert bieten.",
          "Mein Anspruch ist es, Menschen und Unternehmen nicht nur zusammenzubringen, sondern ihre jeweiligen Anforderungen und Möglichkeiten wirklich zu verstehen.",
          "Ich freue mich auf den persönlichen Austausch.",
        ],
        style: "highlight",
      },
    ],
    cta: { label: "Kontakt aufnehmen", href: "kontakt" },
  },
  arbeitsweise: {
    eyebrow: "VOCATIO / UNSERE ARBEITSWEISE",
    title: "Unsere Arbeitsweise und der Ablauf",
    headline: "Persönlich, strukturiert und zielorientiert.",
    intro: ["Gute Ergebnisse beginnen mit einem guten Gespräch.", "Ob Unternehmen oder Privatperson: Jede Zusammenarbeit beginnt mit dem Verständnis für die jeweilige Ausgangssituation."],
    layout: "process",
    blocks: [
      {
        title: "Für Unternehmen",
        style: "timeline",
        steps: [
          { title: "Persönliches Erstgespräch", text: "Wir lernen Ihr Unternehmen kennen und besprechen Ihre Anforderungen." },
          { title: "Bedarf und Zielsetzung", text: "Wir definieren gemeinsam, welche Unterstützung benötigt wird – beispielsweise bei einer Stellenanzeige, der Arbeitgeberkommunikation oder der Personalvermittlung." },
          { title: "Individuelle Umsetzung", text: "Wir entwickeln eine passende Lösung auf Grundlage Ihrer Anforderungen." },
          { title: "Abstimmung", text: "Wir besprechen die Ergebnisse und berücksichtigen Ihr Feedback." },
          { title: "Abschluss und weitere Zusammenarbeit", text: "Bei Bedarf bleiben wir Ihr Ansprechpartner für weitere Projekte." },
        ],
      },
      {
        title: "Für Privatpersonen",
        style: "timeline",
        steps: [
          { title: "Kennenlernen", text: "Wir sprechen über Ihre berufliche Situation und Ihre Ziele." },
          { title: "Analyse", text: "Wir betrachten Ihre bisherigen Erfahrungen, Qualifikationen und individuellen Herausforderungen." },
          { title: "Individuelle Unterstützung", text: "Wir arbeiten an Ihren Bewerbungsunterlagen oder Ihrer beruflichen Orientierung." },
          { title: "Optimierung", text: "Wir stimmen die Ergebnisse gemeinsam ab und nehmen erforderliche Anpassungen vor." },
          { title: "Nächste Schritte", text: "Sie erhalten eine klare Grundlage für Ihren weiteren beruflichen Weg." },
        ],
      },
      { title: "Unsere Grundsätze", bullets: ["Persönliche Kommunikation", "Individuelle Lösungen", "Verlässliche Abstimmung", "Verständliche Beratung", "Professionelle Umsetzung"], style: "highlight" },
    ],
  },
  faq: {
    eyebrow: "VOCATIO / FAQ",
    title: "Häufige Fragen",
    headline: "Ihre Fragen – unsere Antworten.",
    intro: ["Was möchten Sie über VOCATIO wissen?"],
    layout: "faq",
    blocks: [],
    faq: {
      companiesTitle: "Fragen von Unternehmen",
      individualsTitle: "Fragen von Privatpersonen",
      companies: [
        { question: "Welche Unternehmen können die Leistungen von VOCATIO nutzen?", answer: "VOCATIO richtet sich an Unternehmen unterschiedlicher Branchen und Größen, die Unterstützung bei Personalgewinnung, Stellenkommunikation oder Employer Branding suchen." },
        { question: "Unterstützt VOCATIO auch bei einzelnen Stellenanzeigen?", answer: "Ja. Sie können auch einzelne Stellenanzeigen erstellen oder bestehende Texte professionell überarbeiten lassen." },
        { question: "Was umfasst die Personalvermittlung?", answer: "Wir unterstützen bei der Definition des Personalbedarfs, der Suche nach geeigneten Kandidaten und der Zusammenführung von Unternehmen und Bewerbern." },
        { question: "Wie läuft eine Zusammenarbeit ab?", answer: "Im ersten Gespräch klären wir Ihren Bedarf. Anschließend stimmen wir die Leistungen und das weitere Vorgehen individuell mit Ihnen ab." },
        { question: "Was kostet eine Zusammenarbeit?", answer: "Die Kosten richten sich nach dem jeweiligen Leistungsumfang. Sie erhalten ein individuelles Angebot." },
      ],
      individuals: [
        { question: "Kann ich meinen vorhandenen Lebenslauf optimieren lassen?", answer: "Ja. Wir können bestehende Lebensläufe überprüfen, sprachlich verbessern und professionell strukturieren." },
        { question: "Erstellt VOCATIO auch komplette Bewerbungsunterlagen?", answer: "Ja. Je nach Bedarf unterstützen wir bei Lebenslauf, Anschreiben und der gesamten Bewerbungspräsentation." },
        { question: "Kann ich auch ohne konkretes Stellenangebot ein Coaching buchen?", answer: "Ja. Auch bei einer allgemeinen beruflichen Neuorientierung oder der Entwicklung einer Bewerbungsstrategie können wir gemeinsam arbeiten." },
        { question: "Ist das Coaching individuell?", answer: "Ja. Die Inhalte orientieren sich an Ihrer persönlichen Ausgangssituation und Ihren beruflichen Zielen." },
        { question: "Wie kann ich Kontakt aufnehmen?", answer: "Sie können uns über das Kontaktformular oder per E-Mail kontaktieren." },
      ],
    },
    cta: { label: "Kontakt aufnehmen", href: "kontakt" },
  },
  stellenangebote: {
    eyebrow: "VOCATIO / STELLENANGEBOTE",
    title: "Stellenangebote",
    headline: "Neue berufliche Perspektiven entdecken.",
    intro: ["Durchsuchen Sie Stellen nach Beruf, Ort, Branche und Beschäftigungsform. Die aktuell veröffentlichten Einträge sind klar als Beispiel- oder Demostellen gekennzeichnet."],
    blocks: [],
  },
  "ki-karriere-hub": {
    eyebrow: "VOCATIO / KI-KARRIERE-HUB",
    title: "KI-Karriere-Hub",
    headline: "Digitale Werkzeuge. Persönliche Perspektiven.",
    intro: ["Der AI Career Hub unterstützt bei Lebenslauf, Anschreiben, Berufswahl und Interviewvorbereitung. Ohne konfiguriertes KI-Modell arbeitet der Bereich bewusst im realistischen Demomodus."],
    blocks: [],
  },
  "termin-anfrage": {
    eyebrow: "VOCATIO / TERMIN",
    title: "Termin anfragen",
    headline: "Persönlich sprechen. Klar weiterkommen.",
    intro: ["Wählen Sie eine gewünschte Leistung und einen Zeitpunkt. Die Anfrage wird erst nach Einrichtung des E-Mail-Dienstes verbindlich übermittelt; noch angezeigte Plätze sind keine automatische Terminbestätigung."],
    blocks: [],
  },
  erfolgsgeschichten: {
    eyebrow: "VOCATIO / ERFOLGSGESCHICHTEN",
    title: "Erfolgsgeschichten",
    headline: "Ergebnisse entstehen durch passende Perspektiven.",
    intro: ["Hier werden später geprüfte Erfolgsgeschichten von Bewerbern und Unternehmen veröffentlicht."],
    blocks: [{ title: "Platzhalter für eine verifizierte Erfolgsgeschichte", paragraphs: ["Bis VOCATIO echte, schriftlich freigegebene Kundengeschichten erhält, werden keine erfundenen Testimonials oder Erfolgsgarantien dargestellt."], style: "highlight" }],
  },
  "cookie-richtlinie": {
    eyebrow: "VOCATIO / DATENSCHUTZ",
    title: "Cookie-Richtlinie",
    headline: "Transparenz über eingesetzte Technologien.",
    intro: ["Die aktuelle Website setzt für das Seitenverhalten keine Tracking- oder Marketing-Cookies ein. Technisch notwendige Funktionen können durch Hosting-Anbieter verarbeitet werden."],
    layout: "legal",
    blocks: [{ title: "Aktueller Stand", paragraphs: ["Vor dem Einsatz von Analyse-, Marketing- oder externen Cookies muss ein entsprechendes Consent-Management und eine datenschutzrechtliche Prüfung eingerichtet werden."], style: "highlight" }],
  },
  kontakt: {
    eyebrow: "VOCATIO / KONTAKT",
    title: "Kontakt",
    headline: "Sprechen wir darüber!",
    intro: ["Ob Sie als Unternehmen Unterstützung bei der Personalgewinnung suchen oder als Privatperson Ihre beruflichen Möglichkeiten verbessern möchten – ich freue mich auf Ihre Nachricht."],
    blocks: [
      { title: "Für Unternehmen", paragraphs: ["Sie suchen qualifizierte Mitarbeiter, möchten Ihre Stellenanzeigen optimieren oder Ihre Arbeitgeberkommunikation verbessern? Lassen Sie uns über Ihren Bedarf sprechen."] },
      { title: "Für Privatpersonen", paragraphs: ["Sie wünschen sich professionelle Bewerbungsunterlagen oder Unterstützung bei Ihrer beruflichen Entwicklung? Ich begleite Sie gerne."] },
    ],
  },
  impressum: {
    eyebrow: "VOCATIO / RECHTLICHES",
    title: "Impressum",
    headline: "Angaben gemäß § 5 DDG",
    intro: [],
    layout: "legal",
    legalWarning: "Entwurf – vor Veröffentlichung anhand der tatsächlichen Unternehmensdaten vervollständigen und rechtlich überprüfen.",
    blocks: [
      { title: "Anbieter", paragraphs: ["VOCATIO", "Inhaber: Michael Franke", "[Rechtsform ergänzen]", "[Anschrift]", "[Postleitzahl und Ort]", "Deutschland"] },
      { title: "Kontakt", paragraphs: ["Telefon: [Telefonnummer eintragen]", "E-Mail: michael-franke1988@t-online.de"] },
      { title: "Umsatzsteuer", paragraphs: ["Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: [falls vorhanden eintragen]"] },
      { title: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV", paragraphs: ["Michael Franke", "[Anschrift]"] },
      { title: "Streitbeilegung", paragraphs: ["[Hier die einschlägigen gesetzlichen Angaben zur Verbraucherstreitbeilegung ergänzen.]"] },
    ],
  },
  datenschutz: {
    eyebrow: "VOCATIO / RECHTLICHES",
    title: "Datenschutzerklärung",
    headline: "Der Schutz Ihrer personenbezogenen Daten ist uns wichtig.",
    intro: ["Mit dieser Datenschutzerklärung informieren wir Sie darüber, welche personenbezogenen Daten beim Besuch unserer Internetseite erhoben und verarbeitet werden."],
    layout: "legal",
    legalWarning: "Inhaltlicher Entwurf, keine abschließend geprüfte Datenschutzerklärung. Hosting, Kontaktformular, Cookies, externe Dienste, Bewerberdatenverarbeitung und tatsächliche Löschfristen müssen vor Veröffentlichung ergänzt und geprüft werden.",
    blocks: [
      { title: "1. Verantwortlicher", paragraphs: ["VOCATIO", "Michael Franke", "[Anschrift]", "michael-franke1988@t-online.de"] },
      { title: "2. Erhebung und Speicherung personenbezogener Daten", paragraphs: ["Beim Besuch unserer Internetseite können technisch erforderliche Daten verarbeitet werden. Hierzu gehören beispielsweise:"], bullets: ["IP-Adresse", "Datum und Uhrzeit des Zugriffs", "Aufgerufene Seiten", "Browsertyp und Browserversion", "Verwendetes Betriebssystem", "Referrer-URL", "Die Verarbeitung erfolgt, soweit rechtlich zulässig, zur Bereitstellung und technischen Sicherheit unserer Internetseite."] },
      { title: "3. Kontaktaufnahme", paragraphs: ["Wenn Sie uns per E-Mail oder Kontaktformular kontaktieren, verarbeiten wir die von Ihnen übermittelten Daten zur Bearbeitung Ihrer Anfrage. Hierzu können insbesondere Name, E-Mail-Adresse, Telefonnummer und Nachrichteninhalt gehören. Die Verarbeitung erfolgt auf Grundlage der jeweils einschlägigen datenschutzrechtlichen Bestimmungen."] },
      { title: "4. Bewerbungsunterlagen", paragraphs: ["Wenn Sie uns im Rahmen einer Anfrage Bewerbungsunterlagen oder andere personenbezogene Informationen übermitteln, verwenden wir diese ausschließlich zur Bearbeitung Ihres konkreten Anliegens beziehungsweise im vereinbarten Umfang. Eine Weitergabe an Dritte, insbesondere potenzielle Arbeitgeber, erfolgt nur auf einer entsprechenden rechtlichen Grundlage und gegebenenfalls mit Ihrer vorherigen Zustimmung."] },
      { title: "5. Weitergabe von Daten", paragraphs: ["Personenbezogene Daten werden grundsätzlich nicht ohne entsprechende rechtliche Grundlage an Dritte weitergegeben. Eine Weitergabe kann erfolgen, wenn dies zur Erfüllung einer vertraglichen oder vorvertraglichen Verpflichtung erforderlich ist oder eine sonstige gesetzliche Grundlage besteht."] },
      { title: "6. Cookies, Tracking und externe Dienste", paragraphs: ["Die gegenwärtige Implementierung verwendet für Seitenaufrufe keine Analyse-, Werbe- oder Marketing-Cookies und kein Tracking. Technisch notwendige Server- und Hostingdaten können durch den eingesetzten Hosting-Anbieter verarbeitet werden.", "Wenn Sie das Kontaktformular nutzen, werden Ihre Angaben serverseitig über den konfigurierten E-Mail-Dienst Resend an den Empfänger übermittelt. Dabei können technische Verbindungsdaten an den Dienstanbieter übertragen werden. Die konkrete Übermittlung, Auftragsverarbeitung und Hosting-Konfiguration müssen vor Veröffentlichung geprüft und in dieser Erklärung ergänzt werden.", "[Tatsächlich eingesetzte Cookies, Analysewerkzeuge und externe Dienste vor Veröffentlichung ergänzen oder entfernen.]"] },
      { title: "7. Ihre Rechte", paragraphs: ["Sie haben im Rahmen der gesetzlichen Voraussetzungen insbesondere folgende Rechte:"], bullets: ["Recht auf Auskunft", "Recht auf Berichtigung", "Recht auf Löschung", "Recht auf Einschränkung der Verarbeitung", "Recht auf Datenübertragbarkeit", "Recht auf Widerspruch", "Recht auf Widerruf erteilter Einwilligungen", "Recht auf Beschwerde bei einer Datenschutzaufsichtsbehörde"] },
      { title: "8. Speicherdauer", paragraphs: ["Personenbezogene Daten werden nur so lange gespeichert, wie dies für den jeweiligen Verarbeitungszweck erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen. [Tatsächliche Löschfristen ergänzen.]"] },
      { title: "9. Datensicherheit", paragraphs: ["Wir treffen angemessene technische und organisatorische Maßnahmen, um personenbezogene Daten vor Verlust, Missbrauch und unberechtigtem Zugriff zu schützen."] },
      { title: "10. Aktualität dieser Datenschutzerklärung", paragraphs: ["Wir behalten uns vor, diese Datenschutzerklärung anzupassen, wenn sich unsere Internetseite, die Datenverarbeitung oder die rechtlichen Anforderungen ändern.", "Stand: [Datum eintragen]"] },
    ],
  },
};

const en: Record<string, PageContent> = {
  "for-companies": {
    eyebrow: "VOCATIO / FOR COMPANIES",
    title: "For companies",
    headline: "Strong communication. The right people.",
    intro: [
      "A company’s success depends significantly on its people and its communication.",
      "Yet finding qualified specialists, presenting vacancies convincingly and strengthening an employer brand can be challenging.",
      "VOCATIO helps you align your employer communication professionally and attract suitable employees.",
    ],
    blocks: [
      {
        title: "Our services for companies",
        style: "cards",
        steps: [
          { title: "Job advertisements and recruitment communication", text: "We create professional, target-group-oriented job advertisements that present responsibilities, requirements and the employer convincingly." },
          { title: "Employer branding", text: "We help articulate your identity as an employer through clear language and communication, making your strengths visible." },
          { title: "Recruitment", text: "We support your search for qualified specialists and bring company requirements and candidate profiles together." },
          { title: "Corporate communication", text: "We create and refine external and internal communication: professional, clear and tailored to its audience." },
        ],
      },
      {
        title: "Why VOCATIO?",
        paragraphs: [
          "We do not treat recruitment in isolation.",
          "A good job advertisement is more than a list of requirements. It needs to reach the right audience while presenting a realistic picture of the company.",
          "Successful recruitment does not begin at the interview. It begins with understanding the actual requirements of a role.",
          "My background in economics, human-resources management and economics education brings different perspectives to this work.",
        ],
      },
      { title: "Our objective", paragraphs: ["We aim to help you improve employer communication, reach suitable applicants and make successful long-term hiring decisions."] },
    ],
    cta: { label: "Get in touch without obligation", href: "contact" },
  },
  "corporate-communication": {
    eyebrow: "VOCATIO / JOB ADVERTISING & COMMUNICATION",
    title: "Job advertisements and corporate communication",
    headline: "The right words for the right people.",
    intro: [
      "Professional communication begins with understanding. A job advertisement often determines whether suitable candidates feel addressed or move on.",
      "We help you present open positions clearly, professionally and with the target audience in mind.",
    ],
    blocks: [
      { title: "Creating job advertisements", bullets: ["Writing informative job descriptions", "Clearly explaining tasks and responsibilities", "Precisely defining professional and personal requirements", "Addressing potential applicants with the target audience in mind", "Professional, engaging text design"] },
      { title: "Optimising existing job advertisements", paragraphs: ["Already have job advertisements but are not reaching the applicants you need? We review structure, clarity, language and audience fit, then develop recommendations for improvement."] },
      { title: "Corporate communication", paragraphs: ["We also support you with:"], bullets: ["Company descriptions", "Company and service profiles", "Business letters", "Information and communication texts", "Website content"] },
      { title: "Employer branding – stand out as an employer", paragraphs: ["Why should qualified people choose your company? Together, we identify your strengths as an employer and express them clearly.", "This is not about interchangeable marketing promises, but a credible presentation of your company culture, values and career opportunities.", "Good communication creates attention. Credible communication creates trust."], style: "highlight" },
    ],
    cta: { label: "Ask about a job advertisement or text project", href: "contact" },
  },
  "employer-branding": {
    eyebrow: "VOCATIO / EMPLOYER BRANDING",
    title: "Employer branding",
    headline: "Be visible as an employer—with communication that resonates.",
    intro: ["Competition for qualified employees begins long before the formal application process.", "Companies need to show what they stand for, what makes them distinctive and what professional opportunities they offer. That is where employer branding comes in."],
    blocks: [
      { title: "What makes your company distinctive as an employer?", bullets: ["Your values and company culture", "Your strengths as an employer", "Professional development opportunities", "Working conditions and benefits", "Your target groups in the employment market"] },
      { title: "How we can support you", style: "cards", steps: [
        { title: "Employer profile", text: "We articulate what distinguishes your company as an employer." },
        { title: "Communication concepts", text: "We help communicate your employer messages clearly and consistently." },
        { title: "Job advertisements", text: "We translate your employer identity into job advertisements for the right audiences." },
        { title: "Company content", text: "We help express your services, values and career opportunities effectively." },
      ] },
      { title: "Our approach to employer branding", paragraphs: ["A strong employer brand is built on credible communication, not grand promises. VOCATIO helps make your genuine strengths visible."], style: "highlight" },
    ],
    cta: { label: "Improve your employer communication", href: "contact" },
  },
  recruitment: {
    eyebrow: "VOCATIO / RECRUITMENT",
    title: "Recruitment",
    headline: "The right people for the right roles.",
    intro: ["Filling a vacancy is an important business decision.", "Alongside professional qualifications, work experience, motivation, personal expectations and the company’s requirements all matter.", "VOCATIO helps companies identify suitable candidates and bring professional aspirations together with business needs."],
    blocks: [
      { title: "Our recruitment process", style: "timeline", steps: [
        { title: "Understand the need", text: "We discuss the vacancy, your expectations and the professional and personal requirements." },
        { title: "Identify candidates", text: "Based on the role profile, we support the search for suitable applicants." },
        { title: "Consider qualifications and fit", text: "We consider candidates’ experience, skills and expectations in relation to the advertised role." },
        { title: "Bring people together", text: "We connect companies and suitable candidates and support the next steps in selection." },
        { title: "Make a successful appointment", text: "Our aim is a hiring decision that offers a suitable perspective for both the company and the candidate." },
      ] },
      { title: "What sets us apart", paragraphs: ["I know personnel services from practical responsibility. From August 2016 to February 2019, I worked as a department manager at Kuhn GmbH Personalmanagement.", "My responsibilities included client acquisition and support, employee applications and selection, staff management, workforce planning and organisation.", "This experience is an important basis for understanding business hiring decisions."] },
      { title: "Who we work with", paragraphs: ["We support companies seeking qualified employees and valuing a personal, structured collaboration."] },
    ],
    cta: { label: "Discuss your recruitment needs", href: "contact" },
  },
  "for-individuals": {
    eyebrow: "VOCATIO / FOR INDIVIDUALS",
    title: "For individuals",
    headline: "Your professional future begins with a convincing introduction.",
    intro: ["An application is more than a CV and cover letter. It is an opportunity to present your personality, professional experience and skills convincingly.", "VOCATIO supports you on your professional journey—from your first application to a career change."],
    blocks: [
      { title: "Our services", style: "cards", steps: [
        { title: "Application documents", text: "We create and refine professional CVs and cover letters that present your qualifications and personal strengths clearly." },
        { title: "Application coaching", text: "We help you recognise your professional skills, develop an application strategy and present yourself confidently." },
        { title: "Career coaching", text: "Considering a career change, new perspectives or your next steps? We help you reflect on your professional options." },
      ] },
      { title: "Who is this for?", bullets: ["People starting their careers", "Apprentices and graduates", "Experienced professionals", "People going through a career transition", "People returning to work", "Applicants seeking a new professional direction"] },
      { title: "Our philosophy", paragraphs: ["Everyone brings individual experience, abilities and potential. Our aim is to make these visible and develop a convincing professional perspective together.", "Your abilities deserve a compelling presentation."], style: "highlight" },
    ],
    cta: { label: "Request an individual consultation", href: "contact" },
  },
  "application-documents": {
    eyebrow: "VOCATIO / APPLICATION DOCUMENTS",
    title: "Application documents",
    headline: "Professional. Individual. Persuasive.",
    intro: ["A first impression often determines whether an application receives closer attention. A professional CV and convincing cover letter help present your experience and skills in a clear, structured way."],
    blocks: [
      { title: "CV", paragraphs: ["We help create or refine a clear, professional and individual CV.", "We focus on:"], bullets: ["Structure and readability", "Completeness and clarity", "Informative descriptions of responsibilities", "Highlighting relevant skills", "Consistent, professional design"] },
      { title: "Cover letter", paragraphs: ["A good cover letter connects your profile with the role you are applying for.", "We help you:"], bullets: ["Express your motivation convincingly", "Explain your suitability clearly", "Highlight relevant experience", "Tailor your application to specific vacancies", "Write precisely and authentically"] },
      { title: "Applications for particular situations", paragraphs: ["We can also help explain your professional development clearly when you are changing careers, returning after a longer break or moving into a new field."] },
      { title: "Individual, not standardised", paragraphs: ["We do not rely on interchangeable standard wording. Your application should reflect your actual qualifications, experience and strengths."], style: "highlight" },
    ],
    cta: { label: "Enquire about application documents", href: "contact" },
  },
  coaching: {
    eyebrow: "VOCATIO / COACHING",
    title: "Application and career coaching",
    headline: "Gain clarity. Recognise potential. Make the most of opportunities.",
    intro: ["It is not always clear which career path is right. Sometimes an application strategy is missing; sometimes there is uncertainty about professional direction or how to present yourself in the application process.", "VOCATIO offers individual guidance."],
    blocks: [
      { title: "Application coaching", bullets: ["Your personal application strategy", "Selecting suitable vacancies", "Presenting your professional skills", "Preparing for job interviews", "Typical questions in the application process", "Your professional presence"] },
      { title: "Career coaching", paragraphs: ["Considering a new professional direction? Together, we explore:"], bullets: ["Your professional experience to date", "Your interests and abilities", "Your personal expectations", "Possible career paths", "Concrete next steps"] },
      { title: "Educational expertise as a foundation", paragraphs: ["My studies in economics education and practical teaching experience have given me a particular understanding of learning and development. I aim to explain ideas clearly, take individual circumstances into account and support people as they develop."] },
      { title: "Working together", paragraphs: ["You and your professional situation are at the centre. We do not offer one-size-fits-all solutions; we work towards your individual goals."], style: "highlight" },
    ],
    cta: { label: "Request a coaching conversation", href: "contact" },
  },
  about: {
    eyebrow: "VOCATIO / ABOUT",
    title: "About VOCATIO",
    headline: "Expertise. Experience. Commitment.",
    intro: ["VOCATIO brings together three closely connected areas of professional life: business, people and communication.", "We believe successful professional connections happen when people and companies are genuinely right for one another."],
    blocks: [
      { title: "Our three areas of expertise", style: "cards", steps: [
        { title: "Economic understanding", text: "Companies need to operate sustainably, achieve their objectives and find suitable employees. We take business requirements and economic relationships into account." },
        { title: "Educational expertise", text: "Professional development involves learning, change and growth. We value clear, individual and goal-oriented guidance." },
        { title: "Linguistic precision", text: "Whether it is a job advertisement, cover letter or company profile, language communicates information, provides direction and shapes first impressions." },
      ] },
      { title: "Our philosophy", paragraphs: ["We believe in professional collaboration on equal terms. Companies need people who fit their requirements. Applicants need support in presenting their skills convincingly.", "VOCATIO aims to bring both sides together."], style: "highlight" },
      { title: "Trust. Dialogue. Success.", paragraphs: ["Three competencies. One goal: connecting people and companies successfully."] },
    ],
  },
  "michael-franke": {
    eyebrow: "VOCATIO / FOUNDER",
    title: "Michael Franke",
    headline: "Founder and owner of VOCATIO",
    intro: ["I am Michael Franke, the person behind VOCATIO. My professional path combines an academic foundation in economics, practical human-resources experience and academic and professional qualifications in economics education.", "This combination shapes my way of working and is the foundation of VOCATIO."],
    layout: "founder",
    blocks: [
      { title: "Academic background", paragraphs: ["I completed a Bachelor of Science in Economics at Leipzig University in 2016. In September 2022, I completed a Master’s degree in Economics Education at the University of Konstanz.", "My studies included business and economics education, didactics, educational psychology, economic contexts and language skills."] },
      { title: "Practical experience in human-resources management", paragraphs: ["From August 2016 to February 2019, I worked as a department manager at Kuhn GmbH Personalmanagement in Ulm.", "I gained practical experience working with companies in industry, skilled trades and commerce."], bullets: ["Acquiring and supporting business clients", "Recruitment and candidate selection", "Hiring and dismissing employees", "Staff management and organisation", "Workforce planning and monitoring", "Human-resources administration"] },
      { title: "Teaching experience", paragraphs: ["From November 2022 to July 2023, I worked as a teacher at ProGenius Private Berufliche Schulen, teaching German in various commercial school programmes.", "This role added practical experience in teaching and supporting learning to my business and HR background."] },
      { title: "Further qualifications", bullets: ["IHK seminar “Betriebliche Bildungsarbeit mit Auszubildenden” in January 2022, comprising 20 teaching hours.", "State examination confirming the content requirements of the German trainer aptitude regulation (AEVO), dated 30 September 2022; exemption from the AEVO examination under § 6(3) AEVO."] },
      { title: "Why I founded VOCATIO", paragraphs: ["My career has given me different perspectives: the requirements companies face, the importance of suitable employees, the challenges of professional development and the impact of professional communication.", "These experiences inspired VOCATIO. I want to combine my business, HR and educational expertise to offer practical value to both companies and individuals.", "My aim is not merely to bring people and companies together, but to understand their respective needs and opportunities.", "I look forward to a personal conversation."], style: "highlight" },
    ],
    cta: { label: "Get in touch", href: "contact" },
  },
  "how-it-works": {
    eyebrow: "VOCATIO / HOW WE WORK",
    title: "Our working process",
    headline: "Personal. Structured. Goal-oriented.",
    intro: ["Good results begin with a good conversation.", "Whether you are a company or an individual, every collaboration begins with understanding your starting point."],
    layout: "process",
    blocks: [
      { title: "For companies", style: "timeline", steps: [
        { title: "Personal initial meeting", text: "We get to know your company and discuss your requirements." },
        { title: "Needs and objectives", text: "Together, we define the support needed—for example, a job advertisement, employer communication or recruitment." },
        { title: "Individual implementation", text: "We develop a suitable solution based on your requirements." },
        { title: "Review", text: "We discuss the results and take your feedback into account." },
        { title: "Completion and continued collaboration", text: "If needed, we remain your point of contact for further projects." },
      ] },
      { title: "For individuals", style: "timeline", steps: [
        { title: "Getting to know you", text: "We talk about your professional situation and goals." },
        { title: "Analysis", text: "We consider your experience, qualifications and individual challenges." },
        { title: "Individual support", text: "We work on your application documents or professional direction." },
        { title: "Refinement", text: "We review the results together and make any necessary adjustments." },
        { title: "Next steps", text: "You receive a clear basis for your next professional steps." },
      ] },
      { title: "Our principles", bullets: ["Personal communication", "Individual solutions", "Reliable coordination", "Clear guidance", "Professional delivery"], style: "highlight" },
    ],
  },
  faq: {
    eyebrow: "VOCATIO / FAQ",
    title: "Frequently asked questions",
    headline: "Your questions, answered.",
    intro: ["What would you like to know about VOCATIO?"],
    layout: "faq",
    blocks: [],
    faq: {
      companiesTitle: "Questions from companies",
      individualsTitle: "Questions from individuals",
      companies: [
        { question: "Which companies can use VOCATIO’s services?", answer: "VOCATIO works with companies of different industries and sizes that need support with recruitment, job communication or employer branding." },
        { question: "Can VOCATIO help with a single job advertisement?", answer: "Yes. You can commission an individual job advertisement or have existing copy professionally revised." },
        { question: "What does recruitment include?", answer: "We support the definition of hiring needs, the search for suitable candidates and the introduction of companies and applicants." },
        { question: "How does working together proceed?", answer: "We clarify your needs in an initial conversation. We then agree on the services and next steps individually." },
        { question: "How much does a project cost?", answer: "Costs depend on the scope of the work. You will receive an individual proposal." },
      ],
      individuals: [
        { question: "Can I have my existing CV improved?", answer: "Yes. We can review existing CVs, improve the language and structure them professionally." },
        { question: "Does VOCATIO create complete application documents?", answer: "Yes. Depending on your needs, we can support you with your CV, cover letter and overall application presentation." },
        { question: "Can I book coaching without a specific vacancy?", answer: "Yes. We can also work together on general career reorientation or developing an application strategy." },
        { question: "Is the coaching individual?", answer: "Yes. The content is tailored to your personal starting point and professional goals." },
        { question: "How can I get in touch?", answer: "You can contact us using the contact form or by email." },
      ],
    },
    cta: { label: "Contact us", href: "contact" },
  },
  jobs: {
    eyebrow: "VOCATIO / JOBS",
    title: "Jobs",
    headline: "Discover new professional opportunities.",
    intro: ["Search vacancies by title, location, industry and employment type. Published entries are clearly identified as example or demo vacancies."],
    blocks: [],
  },
  "ai-career-hub": {
    eyebrow: "VOCATIO / AI CAREER HUB",
    title: "AI Career Hub",
    headline: "Digital tools. Personal perspectives.",
    intro: ["The AI Career Hub supports CV review, cover letters, career assessment and interview preparation. Without a configured AI model, it operates transparently in demo mode."],
    blocks: [],
  },
  appointment: {
    eyebrow: "VOCATIO / APPOINTMENT",
    title: "Request an appointment",
    headline: "Talk personally. Move forward clearly.",
    intro: ["Choose a service and preferred time. Requests are transmitted only after email delivery is configured; visible availability is not an automatic appointment confirmation."],
    blocks: [],
  },
  "success-stories": {
    eyebrow: "VOCATIO / SUCCESS STORIES",
    title: "Success stories",
    headline: "Results come from the right perspectives.",
    intro: ["Verified success stories from candidates and companies will be published here."],
    blocks: [{ title: "Placeholder for a verified success story", paragraphs: ["Until VOCATIO receives real, written customer permission, no invented testimonials or success guarantees are displayed."], style: "highlight" }],
  },
  "cookie-policy": {
    eyebrow: "VOCATIO / PRIVACY",
    title: "Cookie policy",
    headline: "Transparency about website technologies.",
    intro: ["The current website does not use tracking or marketing cookies for normal page visits. Technically necessary hosting functions may be processed by the hosting provider."],
    layout: "legal",
    blocks: [{ title: "Current status", paragraphs: ["Before analytics, marketing or external cookies are used, a consent management solution and privacy review must be implemented."], style: "highlight" }],
  },
  contact: {
    eyebrow: "VOCATIO / CONTACT",
    title: "Contact",
    headline: "Let’s talk.",
    intro: ["Whether you are a company looking for recruitment support or an individual seeking to improve your professional opportunities, I look forward to hearing from you."],
    blocks: [
      { title: "For companies", paragraphs: ["Looking for qualified employees, want to improve your job advertisements or strengthen employer communication? Let’s discuss your needs."] },
      { title: "For individuals", paragraphs: ["Would you like professional application documents or support with your professional development? I would be pleased to help."] },
    ],
  },
  imprint: {
    eyebrow: "VOCATIO / LEGAL",
    title: "Imprint",
    headline: "Information pursuant to Section 5 DDG",
    intro: [],
    layout: "legal",
    legalWarning: "Draft: complete using the actual company information and obtain legal review before publication.",
    blocks: [
      { title: "Provider", paragraphs: ["VOCATIO", "Owner: Michael Franke", "[Insert legal form]", "[Address]", "[Postcode and town]", "Germany"] },
      { title: "Contact", paragraphs: ["Telephone: [Insert telephone number]", "Email: michael-franke1988@t-online.de"] },
      { title: "VAT", paragraphs: ["VAT identification number pursuant to Section 27a of the German VAT Act: [Insert if applicable]"] },
      { title: "Responsible for content pursuant to Section 18(2) MStV", paragraphs: ["Michael Franke", "[Address]"] },
      { title: "Consumer dispute resolution", paragraphs: ["[Insert the applicable statutory information on consumer dispute resolution.]"] },
    ],
  },
  privacy: {
    eyebrow: "VOCATIO / LEGAL",
    title: "Privacy policy",
    headline: "Protecting your personal data matters to us.",
    intro: ["This privacy policy explains which personal data may be collected and processed when you visit our website."],
    layout: "legal",
    legalWarning: "This is a content draft, not a final privacy policy. Hosting, contact forms, cookies, external services, applicant-data processing and actual retention periods must be completed and reviewed before publication.",
    blocks: [
      { title: "1. Controller", paragraphs: ["VOCATIO", "Michael Franke", "[Address]", "michael-franke1988@t-online.de"] },
      { title: "2. Collection and storage of personal data", paragraphs: ["When you visit our website, technically necessary information may be processed, including:"], bullets: ["IP address", "Date and time of access", "Pages visited", "Browser type and version", "Operating system", "Referrer URL", "Where legally permitted, this processing serves the provision and technical security of our website."] },
      { title: "3. Contacting us", paragraphs: ["If you contact us by email or through the contact form, we process the information you provide to handle your enquiry. This may include your name, email address, telephone number and message. Processing is based on the applicable data-protection rules."] },
      { title: "4. Application documents", paragraphs: ["If you send us application documents or other personal information as part of an enquiry, we use them only to handle your specific request or within the agreed scope. We share them with third parties, particularly potential employers, only where there is an appropriate legal basis and, where applicable, your prior consent."] },
      { title: "5. Sharing data", paragraphs: ["As a rule, personal data is not shared with third parties without an appropriate legal basis. Data may be shared where necessary to fulfil a contractual or pre-contractual obligation or where another legal basis applies."] },
      { title: "6. Cookies, tracking and external services", paragraphs: ["The current implementation does not use analytics, advertising or marketing cookies or tracking on page visits.", "When you use the contact form, your details are transmitted server-side by the configured Resend email service to the recipient. Technical connection data may be processed by that provider. The actual delivery, data-processing agreement and hosting configuration must be reviewed and added to this notice before publication.", "[Add or remove all cookies, analytics tools and external services that are actually used before publication.]"] },
      { title: "7. Your rights", paragraphs: ["Subject to statutory requirements, you have, in particular, the following rights:"], bullets: ["Right of access", "Right to rectification", "Right to erasure", "Right to restriction of processing", "Right to data portability", "Right to object", "Right to withdraw consent", "Right to lodge a complaint with a data-protection supervisory authority"] },
      { title: "8. Retention period", paragraphs: ["Personal data is retained only for as long as necessary for the relevant purpose or as required by statutory retention obligations. [Insert actual deletion and retention periods.]"] },
      { title: "9. Data security", paragraphs: ["We take appropriate technical and organisational measures to protect personal data against loss, misuse and unauthorised access."] },
      { title: "10. Updates to this privacy policy", paragraphs: ["We may update this privacy policy if our website, data processing or legal requirements change.", "Last updated: [Insert date]"] },
    ],
  },
};

export function getPageContent(locale: Locale, slug: string): PageContent | undefined {
  return (locale === "de" ? de : en)[slug];
}
