export type Job = {
  slug: string;
  title: { de: string; en: string };
  company: { de: string; en: string };
  location: { de: string; en: string };
  industry: { de: string; en: string };
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  level: "Entry-level" | "Experienced";
  description: { de: string; en: string };
  responsibilities: { de: string[]; en: string[] };
  requirements: { de: string[]; en: string[] };
  application: { de: string; en: string };
  featured?: boolean;
};

export const demoJobs: Job[] = [
  {
    slug: "kundenberater-industrie",
    title: { de: "Kundenberater Industrie (m/w/d)", en: "Industrial Customer Consultant (m/f/d)" },
    company: { de: "Beispiel-Unternehmen aus dem Industrieumfeld", en: "Example company in the industrial sector" },
    location: { de: "Ulm oder hybrid", en: "Ulm or hybrid" },
    industry: { de: "Industrie", en: "Industry" },
    type: "Full-time",
    level: "Experienced",
    description: {
      de: "Diese Demovakanter zeigt eine mögliche Stellenstruktur auf der VOCATIO-Plattform. Das Unternehmen und die Ausschreibung sind noch nicht als reale Stellenvermittlung bestätigt.",
      en: "This demo vacancy illustrates a possible job structure on the VOCATIO platform. The company and vacancy have not yet been confirmed as a live recruitment opportunity.",
    },
    responsibilities: {
      de: ["Kundenkontakte und Bedarfsanalyse", "Koordination von Angeboten und Projekten", "Unterstützung bei der langfristigen Kundenbetreuung"],
      en: ["Client contact and needs analysis", "Coordination of proposals and projects", "Support for long-term client relationships"],
    },
    requirements: {
      de: ["Kommunikationsstärke", "Interesse an technischen und industriellen Themen", "Strukturierte Arbeitsweise"],
      en: ["Strong communication skills", "Interest in technical and industrial topics", "Structured working style"],
    },
    application: {
      de: "Bewerben Sie sich über das Formular der Stellenseite. Diese Demo-Bewerbung wird noch nicht an einen externen Arbeitgeber übermittelt.",
      en: "Apply through the vacancy form. This demo application is not yet transmitted to an external employer.",
    },
    featured: true,
  },
  {
    slug: "werkstudent-personal",
    title: { de: "Werkstudent Personalmanagement (m/w/d)", en: "Working Student – Human Resources (m/f/d)" },
    company: { de: "Beispiel-Unternehmen aus dem Handwerk", en: "Example company in the skilled trades" },
    location: { de: "Region Ulm", en: "Ulm region" },
    industry: { de: "Personalmanagement", en: "Human resources" },
    type: "Part-time",
    level: "Entry-level",
    description: {
      de: "Mögliche Werkstudentenstelle zur Unterstützung allgemeiner Personalprozesse. Dies ist eine klar gekennzeichnete Demo-Stelle.",
      en: "Possible working-student role supporting general people processes. This is a clearly marked demo vacancy.",
    },
    responsibilities: {
      de: ["Unterstützung bei Bewerberunterlagen", "Vorbereitung von Terminen", "Pflege strukturierter Bewerberdaten"],
      en: ["Support with applicant documents", "Preparation of appointments", "Maintenance of structured candidate records"],
    },
    requirements: {
      de: ["Interesse am Personalmanagement", "Gute Organisation", "Verbindliche Kommunikation"],
      en: ["Interest in human resources", "Good organisation", "Reliable communication"],
    },
    application: {
      de: "Diese Demo-Stelle demonstriert die Bewerbungsstrecke von VOCATIO.",
      en: "This demo vacancy demonstrates the VOCATIO application journey.",
    },
  },
  {
    slug: "bewerbungscoach",
    title: { de: "Career Coach / Bewerbungscoach (m/w/d)", en: "Career Coach / Application Coach (m/f/d)" },
    company: { de: "VOCATIO – Beispielprofil", en: "VOCATIO – Example profile" },
    location: { de: "Deutschland / remote", en: "Germany / remote" },
    industry: { de: "Beratung", en: "Consulting" },
    type: "Contract",
    level: "Experienced",
    description: {
      de: "Beispielprofil für eine beratende Tätigkeit rund um Bewerbungsunterlagen, Karriereplanung und Interviewvorbereitung.",
      en: "Example profile for consulting work covering application documents, career planning and interview preparation.",
    },
    responsibilities: {
      de: ["Analyse individueller Karrieresituationen", "Begleitung bei Bewerbungsunterlagen", "Vorbereitung auf Vorstellungsgespräche"],
      en: ["Analysis of individual career situations", "Support with application documents", "Interview preparation"],
    },
    requirements: {
      de: ["Erfahrung in Beratung oder Coaching", "Sprachliche Präzision", "Empathische Kommunikation"],
      en: ["Experience in consulting or coaching", "Linguistic precision", "Empathic communication"],
    },
    application: {
      de: "Demonstrationsstelle: Bewerbung führt noch nicht zu einer realen Einstellung.",
      en: "Demonstration vacancy: application does not lead to a live hiring process.",
    },
  },
];
