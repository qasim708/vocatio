import type { Locale } from "@/config/site";

export type PageRoute = {
  deSlug: string;
  enSlug: string;
  deTitle: string;
  enTitle: string;
};

export const pageRoutes: PageRoute[] = [
  { deSlug: "stellenangebote", enSlug: "jobs", deTitle: "Stellenangebote", enTitle: "Jobs" },
  { deSlug: "ki-karriere-hub", enSlug: "ai-career-hub", deTitle: "KI-Karriere-Hub", enTitle: "AI Career Hub" },
  { deSlug: "termin-anfrage", enSlug: "appointment", deTitle: "Termin anfragen", enTitle: "Request an appointment" },
  { deSlug: "erfolgsgeschichten", enSlug: "success-stories", deTitle: "Erfolgsgeschichten", enTitle: "Success stories" },
  { deSlug: "cookie-richtlinie", enSlug: "cookie-policy", deTitle: "Cookie-Richtlinie", enTitle: "Cookie policy" },
  { deSlug: "fuer-unternehmen", enSlug: "for-companies", deTitle: "Für Unternehmen", enTitle: "For companies" },
  { deSlug: "stellenanzeigen-unternehmenskommunikation", enSlug: "corporate-communication", deTitle: "Stellenanzeigen und Unternehmenskommunikation", enTitle: "Job advertisements and corporate communication" },
  { deSlug: "employer-branding", enSlug: "employer-branding", deTitle: "Employer Branding", enTitle: "Employer branding" },
  { deSlug: "personalvermittlung", enSlug: "recruitment", deTitle: "Personalvermittlung", enTitle: "Recruitment" },
  { deSlug: "fuer-privatpersonen", enSlug: "for-individuals", deTitle: "Für Privatpersonen", enTitle: "For individuals" },
  { deSlug: "bewerbungsunterlagen", enSlug: "application-documents", deTitle: "Bewerbungsunterlagen", enTitle: "Application documents" },
  { deSlug: "bewerbungs-karrierecoaching", enSlug: "coaching", deTitle: "Bewerbungs- und Karrierecoaching", enTitle: "Application and career coaching" },
  { deSlug: "ueber-vocatio", enSlug: "about", deTitle: "Über VOCATIO", enTitle: "About VOCATIO" },
  { deSlug: "michael-franke", enSlug: "michael-franke", deTitle: "Michael Franke", enTitle: "Michael Franke" },
  { deSlug: "arbeitsweise", enSlug: "how-it-works", deTitle: "Arbeitsweise und Ablauf", enTitle: "Our working process" },
  { deSlug: "faq", enSlug: "faq", deTitle: "Häufige Fragen", enTitle: "Frequently asked questions" },
  { deSlug: "kontakt", enSlug: "contact", deTitle: "Kontakt", enTitle: "Contact" },
  { deSlug: "impressum", enSlug: "imprint", deTitle: "Impressum", enTitle: "Imprint" },
  { deSlug: "datenschutz", enSlug: "privacy", deTitle: "Datenschutzerklärung", enTitle: "Privacy policy" },
];

export function getPageRoute(locale: Locale, slug: string): PageRoute | undefined {
  return pageRoutes.find((route) =>
    locale === "de" ? route.deSlug === slug : route.enSlug === slug,
  );
}

export function getCorrespondingLocalePath(locale: Locale, pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  const currentSlug = segments.slice(1).join("/");

  if (segments[1] === "stellenangebote" || segments[1] === "jobs") {
    const jobSlug = segments.slice(2).join("/");
    return jobSlug
      ? `/${locale}/${locale === "de" ? "stellenangebote" : "jobs"}/${jobSlug}`
      : `/${locale}/${locale === "de" ? "stellenangebote" : "jobs"}`;
  }

  if (!currentSlug) {
    return `/${locale}`;
  }

  const route = pageRoutes.find((item) =>
    item.deSlug === currentSlug || item.enSlug === currentSlug,
  );
  const targetRoute = route
    ? locale === "de"
      ? route.deSlug
      : route.enSlug
    : currentSlug;

  return `/${locale}/${targetRoute}`;
}

