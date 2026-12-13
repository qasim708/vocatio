import Link from "next/link";
import { Container } from "@/components/ui/container";
import type { Locale } from "@/config/site";
import { siteConfig } from "@/config/site";

export function Footer({ locale }: { locale: Locale }) {
  const prefix = `/${locale}`;
  const copy = locale === "de"
    ? {
        companies: "Unternehmen",
        applicants: "Privatpersonen",
        vocatio: "VOCATIO",
        legal: "Rechtliches",
        tagline: "Kommunikation. Karriere. Verbindung.",
        promise: "Die richtigen Menschen. Für Ihren Erfolg.",
        copyright: "© 2026 VOCATIO. Alle Rechte vorbehalten.",
        overview: "Unternehmenskommunikation",
        jobs: "Stellenanzeigen",
        openJobs: "Stellenangebote",
        ai: "KI-Karriere-Hub",
        appointment: "Termin anfragen",
        success: "Erfolgsgeschichten",
        branding: "Employer Branding",
        recruitment: "Personalvermittlung",
        applications: "Bewerbungsunterlagen",
        applicationCoaching: "Bewerbungscoaching",
        career: "Karrierecoaching",
        about: "Über uns",
        founder: "Michael Franke",
        contact: "Kontakt",
        imprint: "Impressum",
        privacy: "Datenschutz",
      }
    : {
        companies: "Companies",
        applicants: "Individuals",
        vocatio: "VOCATIO",
        legal: "Legal",
        tagline: "Communication. Career. Connection.",
        promise: "The right people. For your success.",
        copyright: "© 2026 VOCATIO. All rights reserved.",
        overview: "Corporate communication",
        jobs: "Job advertisements",
        openJobs: "Jobs",
        ai: "AI Career Hub",
        appointment: "Request an appointment",
        success: "Success stories",
        branding: "Employer branding",
        recruitment: "Recruitment",
        applications: "Application documents",
        applicationCoaching: "Application coaching",
        career: "Career coaching",
        about: "About us",
        founder: "Michael Franke",
        contact: "Contact",
        imprint: "Imprint",
        privacy: "Privacy",
      };

  return (
    <footer className="bg-navy text-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr_0.8fr]">
        <div>
          <div className="text-2xl font-black">VOCATIO</div>
          <p className="mt-4 max-w-xs text-sm leading-7 text-white/65">
            {copy.tagline}
            <br />{copy.promise}
          </p>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="mt-5 inline-block text-xs leading-5 text-white/65 transition-colors hover:text-gold"
          >
            {siteConfig.contact.email}
          </a>
          {!siteConfig.contact.phone.startsWith("[") && (
            <a
              href={`tel:${siteConfig.contact.phone.replace(/[^\d+]/g, "")}`}
              className="mt-2 block text-xs leading-5 text-white/65 transition-colors hover:text-gold"
            >
              {siteConfig.contact.phone}
            </a>
          )}
        </div>
        <FooterColumn title={copy.companies} links={[
          locale === "de"
            ? [copy.overview, "stellenanzeigen-unternehmenskommunikation"]
            : [copy.overview, "corporate-communication"],
          locale === "de"
            ? [copy.jobs, "stellenanzeigen-unternehmenskommunikation"]
            : [copy.jobs, "corporate-communication"],
          locale === "de"
            ? [copy.branding, "employer-branding"]
            : [copy.branding, "employer-branding"],
          locale === "de"
            ? [copy.recruitment, "personalvermittlung"]
            : [copy.recruitment, "recruitment"],
        ]} prefix={prefix} />
        <FooterColumn title={copy.applicants} links={[
          locale === "de"
            ? [copy.openJobs, "stellenangebote"]
            : [copy.openJobs, "jobs"],
          locale === "de"
            ? [copy.ai, "ki-karriere-hub"]
            : [copy.ai, "ai-career-hub"],
          locale === "de"
            ? [copy.applications, "bewerbungsunterlagen"]
            : [copy.applications, "application-documents"],
          locale === "de"
            ? [copy.applicationCoaching, "bewerbungs-karrierecoaching"]
            : [copy.applicationCoaching, "coaching"],
          locale === "de"
            ? [copy.career, "bewerbungs-karrierecoaching"]
            : [copy.career, "coaching"],
        ]} prefix={prefix} />
        <FooterColumn title={copy.vocatio} links={[
          locale === "de"
            ? [copy.about, "ueber-vocatio"]
            : [copy.about, "about"],
          [copy.founder, "michael-franke"],
          locale === "de"
            ? [copy.contact, "kontakt"]
            : [copy.contact, "contact"],
        ]} prefix={prefix} />
        <FooterColumn title={copy.legal} links={[
          locale === "de"
            ? [copy.imprint, "impressum"]
            : [copy.imprint, "imprint"],
          locale === "de"
            ? [copy.privacy, "datenschutz"]
            : [copy.privacy, "privacy"],
        ]} prefix={prefix} />
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex min-h-16 items-center justify-center text-center text-xs text-white/55">
          {copy.copyright}
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links, prefix }: { title: string; links: [string, string][]; prefix: string }) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-bold text-gold">{title}</h2>
      <ul className="space-y-3">
        {links.map(([label, slug]) => (
          <li key={`${slug}-${label}`}>
            <Link href={`${prefix}/${slug}`} className="text-sm text-white/65 transition-colors hover:text-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
