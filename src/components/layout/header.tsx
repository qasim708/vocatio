"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { LanguageSelector } from "@/components/layout/language-selector";
import type { Locale } from "@/config/site";

const labels: Record<Locale, { jobs: string; ai: string; companies: string; individuals: string; about: string; process: string; faq: string; contact: string; tagline: string; open: string; close: string }> = {
  de: { jobs: "Stellenangebote", ai: "KI-Karriere-Hub", companies: "Für Unternehmen", individuals: "Für Bewerber", about: "Über uns", process: "Arbeitsweise", faq: "FAQ", contact: "Kontakt", tagline: "Kommunikation. Karriere. Verbindung.", open: "Navigation öffnen", close: "Navigation schließen" },
  en: { jobs: "Jobs", ai: "AI Career Hub", companies: "For companies", individuals: "For candidates", about: "About us", process: "How it works", faq: "FAQ", contact: "Contact", tagline: "Communication. Career. Connection.", open: "Open navigation", close: "Close navigation" },
};

export function Header({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const copy = labels[locale];
  const prefix = `/${locale}`;
  const contactSlug = locale === "de" ? "kontakt" : "contact";
  const links = locale === "de"
    ? [
        [copy.jobs, "stellenangebote"],
        [copy.ai, "ki-karriere-hub"],
        [copy.companies, "fuer-unternehmen"],
        [copy.individuals, "fuer-privatpersonen"],
        [copy.about, "ueber-vocatio"],
        [copy.process, "arbeitsweise"],
        [copy.faq, "faq"],
      ]
    : [
        [copy.jobs, "jobs"],
        [copy.ai, "ai-career-hub"],
        [copy.companies, "for-companies"],
        [copy.individuals, "for-individuals"],
        [copy.about, "about"],
        [copy.process, "how-it-works"],
        [copy.faq, "faq"],
      ];

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-navy/8 bg-white/95 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between">
        <Link href={prefix} className="group flex items-center gap-3" aria-label={locale === "de" ? "VOCATIO Startseite" : "VOCATIO homepage"}>
          <span className="text-[1.7rem] font-black tracking-[0.02em] text-navy">VOCATIO</span>
          <span className="hidden h-8 w-px bg-gold/70 sm:block" />
          <span className="hidden max-w-28 text-[0.65rem] font-bold leading-tight uppercase tracking-[0.12em] text-teal sm:block">
            {copy.tagline}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {links.map(([label, slug]) => {
            const href = `${prefix}/${slug}`;
            const active = pathname === href;
            return (
              <Link
                key={slug}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`text-[0.78rem] font-bold transition-colors hover:text-teal ${active ? "text-teal" : "text-navy/75"}`}
              >
                {label}
              </Link>
            );
          })}
          <Link
            href={`${prefix}/${contactSlug}`}
            aria-current={pathname === `${prefix}/${contactSlug}` ? "page" : undefined}
            className="rounded-full bg-gold px-5 py-3 text-xs font-black text-navy transition-colors hover:bg-gold-light"
          >
            {copy.contact}
          </Link>
          <LanguageSelector locale={locale} />
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSelector locale={locale} />
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-navy/10 text-navy"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? copy.close : copy.open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>

      {open && (
        <div id="mobile-navigation" className="border-t border-navy/8 bg-white lg:hidden">
          <nav className="mx-auto flex max-w-[1280px] flex-col px-5 py-5 sm:px-8" aria-label="Mobile navigation">
            {links.map(([label, slug]) => {
              const href = `${prefix}/${slug}`;
              const active = pathname === href;
              return (
                <Link
                  key={slug}
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`border-b border-navy/8 py-4 text-sm font-bold ${active ? "text-teal" : "text-navy"}`}
                >
                  {label}
                </Link>
              );
            })}
            <Link
              href={`${prefix}/${contactSlug}`}
              onClick={() => setOpen(false)}
              aria-current={pathname === `${prefix}/${contactSlug}` ? "page" : undefined}
              className="mt-5 rounded-full bg-gold px-5 py-3 text-center text-sm font-black text-navy"
            >
              {copy.contact}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
