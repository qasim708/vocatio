import type { Locale } from "@/config/site";

type HomepageCopy = {
  eyebrow: string;
  headline: string;
  intro: string;
  economyIntro: string;
  companyCta: string;
  applicantCta: string;
  companyTitle: string;
  companyHeadline: string;
  companyText: string;
  applicantTitle: string;
  applicantHeadline: string;
  applicantText: string;
  recruitmentTitle: string;
  recruitmentHeadline: string;
  recruitmentText: string;
  competenciesTitle: string;
  competencies: {
    title: string;
    text: string;
  }[];
  commitmentEyebrow: string;
  commitmentTitle: string;
  commitmentText: string;
  processEyebrow: string;
  processTitle: string;
  companyProcessTitle: string;
  individualProcessTitle: string;
  companySteps: string[];
  individualSteps: string[];
  founderEyebrow: string;
  founderTitle: string;
  founderText: string;
  founderCta: string;
  contactEyebrow: string;
  contactTitle: string;
  contactText: string;
  contactCta: string;
};

export const homepageCopy: Record<Locale, HomepageCopy> = {
  de: {
    eyebrow: "Kommunikation. Karriere. Verbindung.",
    headline: "Menschen verbinden. Karrieren gestalten. Unternehmen stärken.",
    intro:
      "Wir verbinden Menschen, Unternehmen und berufliche Perspektiven.",
    economyIntro:
      "VOCATIO unterstützt Unternehmen bei der professionellen Personalgewinnung und Unternehmenskommunikation. Gleichzeitig begleiten wir Privatpersonen bei ihrer beruflichen Entwicklung, mit überzeugenden Bewerbungsunterlagen und individuellem Karrierecoaching.",
    companyCta: "Unsere Unternehmensleistungen",
    applicantCta: "Unsere Angebote für Bewerber",
    companyTitle: "Für Unternehmen",
    companyHeadline: "Starke Kommunikation. Passende Fachkräfte.",
    companyText:
      "Wir unterstützen Unternehmen bei der Erstellung wirkungsvoller Stellenanzeigen, professioneller Unternehmenskommunikation und Employer-Branding-Inhalten. Darüber hinaus vermitteln wir geeignete Fachkräfte und unterstützen bei der Besetzung offener Positionen.",
    applicantTitle: "Für Privatpersonen",
    applicantHeadline: "Professionelle Bewerbung. Neue Perspektiven.",
    applicantText:
      "Wir entwickeln individuelle Bewerbungsunterlagen, optimieren Lebensläufe und Anschreiben und begleiten Menschen bei beruflichen Veränderungen. Mit unserem Bewerbungscoaching bringen wir persönliche Stärken überzeugend zur Geltung.",
    recruitmentTitle: "Personalvermittlung",
    recruitmentHeadline: "Die richtigen Menschen für die richtigen Aufgaben.",
    recruitmentText:
      "Eine erfolgreiche Personalentscheidung beginnt mit dem Verständnis für Menschen und Unternehmen. Wir bringen Anforderungen, Qualifikationen und persönliche Perspektiven zusammen.",
    competenciesTitle: "Was VOCATIO besonders macht",
    competencies: [
      {
        title: "Wirtschaftliches Verständnis",
        text: "Wir verstehen betriebliche Anforderungen und wirtschaftliche Zusammenhänge.",
      },
      {
        title: "Pädagogische Kompetenz",
        text: "Wir wissen, wie Menschen lernen, sich entwickeln und ihre Fähigkeiten entfalten.",
      },
      {
        title: "Sprachliche Präzision",
        text: "Wir formulieren verständlich, überzeugend und zielgruppenorientiert.",
      },
    ],
    commitmentEyebrow: "Unser Anspruch",
    commitmentTitle: "Drei Kompetenzen. Ein Ziel.",
    commitmentText:
      "Wir glauben, dass beruflicher Erfolg dort entsteht, wo fachliche Anforderungen, persönliche Stärken und gegenseitige Erwartungen zusammenpassen.",
    processEyebrow: "Persönlich. Strukturiert. Zielorientiert.",
    processTitle: "Gute Ergebnisse beginnen mit einem guten Gespräch.",
    companyProcessTitle: "Für Unternehmen",
    individualProcessTitle: "Für Privatpersonen",
    companySteps: [
      "Persönliches Erstgespräch",
      "Bedarf und Zielsetzung",
      "Individuelle Umsetzung",
      "Abstimmung",
      "Weitere Zusammenarbeit",
    ],
    individualSteps: [
      "Kennenlernen",
      "Analyse",
      "Individuelle Unterstützung",
      "Optimierung",
      "Nächste Schritte",
    ],
    founderEyebrow: "Michael Franke",
    founderTitle: "Wirtschaftliche, personelle und pädagogische Perspektiven.",
    founderText:
      "Hinter VOCATIO stehe ich, Michael Franke. Mein beruflicher Werdegang verbindet wirtschaftswissenschaftliche Grundlagen, praktische Erfahrungen im Personalmanagement und eine akademische sowie berufliche Qualifikation im Bereich der Wirtschaftspädagogik.",
    founderCta: "Mehr über Michael Franke",
    contactEyebrow: "Persönlicher Austausch",
    contactTitle: "Sprechen wir über Ihre Perspektive.",
    contactText:
      "Ob Sie als Unternehmen Unterstützung bei der Personalgewinnung suchen oder als Privatperson Ihre beruflichen Möglichkeiten verbessern möchten – ich freue mich auf Ihre Nachricht.",
    contactCta: "Kontakt aufnehmen",
  },
  en: {
    eyebrow: "Communication. Career. Connection.",
    headline: "Connecting People. Building Careers. Strengthening Businesses.",
    intro: "We connect people, businesses and professional opportunities.",
    economyIntro:
      "VOCATIO supports companies with professional recruitment and corporate communication. At the same time, we guide individuals in their professional development with convincing application documents and individual career coaching.",
    companyCta: "Our services for companies",
    applicantCta: "Our services for applicants",
    companyTitle: "For companies",
    companyHeadline: "Strong communication. Suitable specialists.",
    companyText:
      "We support companies in creating effective job advertisements, professional corporate communication and employer-branding content. We also help identify suitable specialists and fill open positions.",
    applicantTitle: "For individuals",
    applicantHeadline: "Professional applications. New perspectives.",
    applicantText:
      "We develop individual application documents, optimise CVs and cover letters, and support people through professional change. With our application coaching, we help personal strengths come across convincingly.",
    recruitmentTitle: "Recruitment",
    recruitmentHeadline: "The right people for the right tasks.",
    recruitmentText:
      "A successful hiring decision begins with understanding people and organisations. We bring requirements, qualifications and personal perspectives together.",
    competenciesTitle: "What makes VOCATIO distinctive",
    competencies: [
      {
        title: "Economic understanding",
        text: "We understand operational requirements and economic interrelationships.",
      },
      {
        title: "Educational expertise",
        text: "We understand how people learn, develop and unlock their abilities.",
      },
      {
        title: "Linguistic precision",
        text: "We communicate clearly, convincingly and with the target audience in mind.",
      },
    ],
    commitmentEyebrow: "Our commitment",
    commitmentTitle: "Three competencies. One goal.",
    commitmentText:
      "We believe professional success emerges where specialist requirements, personal strengths and mutual expectations fit together.",
    processEyebrow: "Personal. Structured. Goal-oriented.",
    processTitle: "Good results begin with a good conversation.",
    companyProcessTitle: "For companies",
    individualProcessTitle: "For individuals",
    companySteps: [
      "Personal initial meeting",
      "Requirements and objectives",
      "Individual implementation",
      "Review and feedback",
      "Continued collaboration",
    ],
    individualSteps: [
      "Getting to know you",
      "Analysis",
      "Individual support",
      "Optimisation",
      "Next steps",
    ],
    founderEyebrow: "Michael Franke",
    founderTitle: "Economic, personnel and educational perspectives.",
    founderText:
      "Behind VOCATIO is Michael Franke. My professional career combines economic foundations, practical human-resources experience and academic and professional qualifications in economics education.",
    founderCta: "Learn more about Michael Franke",
    contactEyebrow: "Personal conversation",
    contactTitle: "Let us talk about your perspective.",
    contactText:
      "Whether you are looking for support with recruitment as a company or wish to improve your professional opportunities as an individual, I look forward to hearing from you.",
    contactCta: "Get in touch",
  },
};
