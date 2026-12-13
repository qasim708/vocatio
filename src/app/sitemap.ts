import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { demoJobs } from "@/config/jobs";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.trim().replace(/\/+$/, "");
  if (!baseUrl || !URL.canParse(baseUrl)) {
    return [];
  }

  const germanRoutes = [
    "stellenangebote",
    "ki-karriere-hub",
    "termin-anfrage",
    "erfolgsgeschichten",
    "cookie-richtlinie",
    "fuer-unternehmen",
    "stellenanzeigen-unternehmenskommunikation",
    "employer-branding",
    "personalvermittlung",
    "fuer-privatpersonen",
    "bewerbungsunterlagen",
    "bewerbungs-karrierecoaching",
    "ueber-vocatio",
    "michael-franke",
    "arbeitsweise",
    "faq",
    "kontakt",
    "impressum",
    "datenschutz",
  ];
  const englishRoutes = [
    "jobs",
    "ai-career-hub",
    "appointment",
    "success-stories",
    "cookie-policy",
    "for-companies",
    "corporate-communication",
    "employer-branding",
    "recruitment",
    "for-individuals",
    "application-documents",
    "coaching",
    "about",
    "michael-franke",
    "how-it-works",
    "faq",
    "contact",
    "imprint",
    "privacy",
  ];

  const entries: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/de`, lastModified: new Date(), alternates: { languages: { de: `${baseUrl}/de`, en: `${baseUrl}/en` } } },
    { url: `${baseUrl}/en`, lastModified: new Date(), alternates: { languages: { de: `${baseUrl}/de`, en: `${baseUrl}/en` } } },
  ];

  germanRoutes.forEach((route, index) => {
    const englishRoute = englishRoutes[index];
    entries.push({
      url: `${baseUrl}/de/${route}`,
      lastModified: new Date(),
      alternates: {
        languages: {
          de: `${baseUrl}/de/${route}`,
          en: `${baseUrl}/en/${englishRoute}`,
        },
      },
    });
  });
  englishRoutes.forEach((route, index) => {
    const germanRoute = germanRoutes[index];
    entries.push({
      url: `${baseUrl}/en/${route}`,
      lastModified: new Date(),
      alternates: {
        languages: {
          de: `${baseUrl}/de/${germanRoute}`,
          en: `${baseUrl}/en/${route}`,
        },
      },
    });

    demoJobs.forEach((job) => {
      entries.push({
        url: `${baseUrl}/de/stellenangebote/${job.slug}`,
        lastModified: new Date(),
        alternates: { languages: {
          de: `${baseUrl}/de/stellenangebote/${job.slug}`,
          en: `${baseUrl}/en/jobs/${job.slug}`,
        } },
      });
      entries.push({
        url: `${baseUrl}/en/jobs/${job.slug}`,
        lastModified: new Date(),
        alternates: { languages: {
          de: `${baseUrl}/de/stellenangebote/${job.slug}`,
          en: `${baseUrl}/en/jobs/${job.slug}`,
        } },
      });
    });
  });

  return entries;
}
