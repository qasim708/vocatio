import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { locales, type Locale } from "@/config/site";
import { siteConfig } from "@/config/site";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    return {};
  }

  const isGerman = locale === "de";
  const baseUrl = siteConfig.url.trim().replace(/\/+$/, "");

  return {
    metadataBase: baseUrl && URL.canParse(baseUrl) ? new URL(baseUrl) : undefined,
    title: {
      default: isGerman ? "VOCATIO | Kommunikation. Karriere. Verbindung." : "VOCATIO | Communication. Career. Connection.",
      template: "%s | VOCATIO",
    },
    description: isGerman
      ? "Personalvermittlung, Unternehmenskommunikation und Bewerbungscoaching."
      : "Recruitment, corporate communication and application coaching.",
    alternates: {
      canonical: `/${locale}`,
      languages: {
        de: "/de",
        en: "/en",
      },
    },
    openGraph: {
      type: "website",
      locale: isGerman ? "de_DE" : "en_GB",
      alternateLocale: isGerman ? ["en_GB"] : ["de_DE"],
      siteName: "VOCATIO",
      title: isGerman ? "VOCATIO – Personalvermittlung und Karrierecoaching" : "VOCATIO – Recruitment and career coaching",
      description: isGerman
        ? "Personalvermittlung, Stellenkommunikation, Employer Branding und Bewerbungscoaching."
        : "Recruitment, job communication, employer branding and application coaching.",
    },
    twitter: {
      card: "summary",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]"> & { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only fixed left-4 top-4 z-[100] rounded-full bg-gold px-5 py-3 text-sm font-black text-navy focus:not-sr-only"
        >
          {locale === "de" ? "Zum Inhalt springen" : "Skip to content"}
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "VOCATIO",
              url: siteConfig.url || undefined,
              description: locale === "de"
                ? "Personalvermittlung, Unternehmenskommunikation, Employer Branding und Bewerbungscoaching."
                : "Recruitment, corporate communication, employer branding and application coaching.",
              areaServed: "DE",
              email: siteConfig.contact.email.startsWith("[") ? undefined : siteConfig.contact.email,
              telephone: siteConfig.contact.phone.startsWith("[") ? undefined : siteConfig.contact.phone,
            }),
          }}
        />
        <div className="flex min-h-screen flex-col" data-locale={locale}>
          <Header locale={locale as Locale} />
          <main id="main-content" className="flex-1" tabIndex={-1}>{children}</main>
          <Footer locale={locale as Locale} />
        </div>
      </body>
    </html>
  );
}
