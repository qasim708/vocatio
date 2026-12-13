import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  GraduationCap,
  Languages,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/pages/contact-form";
import { FAQList } from "@/components/pages/faq-list";
import { siteConfig, type Locale } from "@/config/site";
import type { ContentBlock, PageContent } from "@/config/page-content";
import { JobBrowser } from "@/components/jobs/job-browser";
import { AICareerHub } from "@/components/ai/ai-career-hub";
import { AppointmentForm } from "@/components/pages/appointment-form";

const iconByIndex = [Building2, GraduationCap, Languages];

export function ContentPage({
  locale,
  slug,
  content,
}: {
  locale: Locale;
  slug: string;
  content: PageContent;
}) {
  if (slug === (locale === "de" ? "stellenangebote" : "jobs")) {
    return <JobsPage locale={locale} content={content} />;
  }
  if (slug === (locale === "de" ? "ki-karriere-hub" : "ai-career-hub")) {
    return <AICareerPage locale={locale} content={content} />;
  }
  if (slug === (locale === "de" ? "termin-anfrage" : "appointment")) {
    return <AppointmentPage locale={locale} content={content} />;
  }
  if (slug === (locale === "de" ? "kontakt" : "contact")) {
    return <ContactPage locale={locale} content={content} />;
  }

  if (content.layout === "faq" && content.faq) {
    return <FAQPage locale={locale} content={content} />;
  }

  if (content.layout === "founder") {
    return <FounderPage locale={locale} content={content} />;
  }

  return <StandardPage locale={locale} content={content} />;
}

function PageHero({
  content,
  variant = "default",
}: {
  content: PageContent;
  variant?: "default" | "legal";
}) {
  return (
    <section className={`relative isolate overflow-hidden ${variant === "legal" ? "bg-white" : "bg-mist"}`}>
      <div className="absolute right-[-12rem] top-[-15rem] size-[34rem] rounded-full border-[5rem] border-white/65" aria-hidden="true" />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-teal">{content.eyebrow}</p>
        <h1 className="mt-4 max-w-5xl text-4xl font-black leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-6xl">
          {content.title}
        </h1>
        <div className="mt-6 h-1 w-20 rounded-full bg-gold" />
        <p className="mt-6 max-w-4xl text-2xl font-black leading-tight text-navy sm:text-3xl">{content.headline}</p>
        {content.intro.length > 0 && (
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-8 text-slate sm:text-lg">
            {content.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        )}
      </Container>
    </section>
  );
}

function JobsPage({ locale, content }: { locale: Locale; content: PageContent }) {
  return (
    <>
      <PageHero content={content} />
      <Container className="py-12 sm:py-16">
        <JobBrowser locale={locale} />
      </Container>
    </>
  );
}

function AICareerPage({ locale, content }: { locale: Locale; content: PageContent }) {
  return (
    <>
      <PageHero content={content} />
      <AICareerHub locale={locale} />
    </>
  );
}

function AppointmentPage({ locale, content }: { locale: Locale; content: PageContent }) {
  return (
    <>
      <PageHero content={content} />
      <Container className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <AppointmentForm locale={locale} />
        </div>
      </Container>
    </>
  );
}

function StandardPage({ locale, content }: { locale: Locale; content: PageContent }) {
  return (
    <>
      <PageHero content={content} variant={content.layout === "legal" ? "legal" : "default"} />
      <Container className={`${content.layout === "legal" ? "max-w-4xl" : ""} space-y-8 py-12 sm:py-16`}>
        {content.legalWarning && <LegalWarning locale={locale} text={content.legalWarning} />}
        {content.blocks.map((block, index) => (
          <ContentBlockView key={`${block.title}-${index}`} block={block} />
        ))}
        {content.cta && <CTA locale={locale} label={content.cta.label} href={content.cta.href} />}
      </Container>
    </>
  );
}

function ContentBlockView({ block }: { block: ContentBlock }) {
  const steps = block.steps;
  if (steps) {
    if (block.style === "timeline") {
      return (
        <section className="rounded-[1.75rem] border border-navy/8 bg-white p-6 shadow-[0_18px_48px_rgba(19,40,63,.05)] sm:p-9">
          <h2 className="text-2xl font-black text-navy sm:text-3xl">{block.title}</h2>
          <ol className="mt-8 space-y-0">
            {steps.map((step, stepIndex) => (
              <li key={step.title} className="relative grid grid-cols-[2.75rem_1fr] gap-4 pb-8 last:pb-0 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
                {stepIndex < steps.length - 1 && (
                  <span className="absolute bottom-0 left-[1.05rem] top-10 w-px bg-navy/12 sm:left-[1.35rem]" aria-hidden="true" />
                )}
                <span className="relative z-10 grid size-9 place-items-center rounded-full bg-gold text-xs font-black text-navy sm:size-11">
                  {String(stepIndex + 1).padStart(2, "0")}
                </span>
                <div className="pt-1">
                  <h3 className="text-lg font-black text-navy">{step.title}</h3>
                  <p className="mt-2 max-w-3xl text-sm leading-7 text-slate">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      );
    }

    return (
      <section className="rounded-[1.75rem] border border-navy/8 bg-white p-6 shadow-[0_18px_48px_rgba(19,40,63,.05)] sm:p-9">
        <h2 className="text-2xl font-black text-navy sm:text-3xl">{block.title}</h2>
        <div className={`mt-7 grid gap-4 ${steps.length > 3 ? "md:grid-cols-2" : "lg:grid-cols-3"}`}>
          {steps.map((step, stepIndex) => (
            <article key={step.title} className="rounded-2xl bg-mist p-5 sm:p-6">
              <span className="grid size-9 place-items-center rounded-full bg-gold text-xs font-black text-navy">
                {String(stepIndex + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-lg font-black leading-snug text-navy">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate">{step.text}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className={`rounded-[1.75rem] p-6 sm:p-9 ${block.style === "highlight" ? "border border-teal/25 bg-teal/5" : "border border-navy/8 bg-white"}`}>
      <h2 className="text-2xl font-black text-navy sm:text-3xl">{block.title}</h2>
      {block.paragraphs && (
        <div className="mt-5 max-w-4xl space-y-4 text-base leading-8 text-slate">
          {block.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      )}
      {block.bullets && (
        <ul className={`mt-6 grid gap-3 ${block.bullets.length > 4 ? "sm:grid-cols-2" : ""}`}>
          {block.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3 rounded-xl bg-mist/80 px-4 py-3 text-sm leading-6 text-navy">
              <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-teal" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}
      {block.steps && (
        <div className={`mt-7 grid gap-4 ${block.steps.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {block.steps.map((step, stepIndex) => {
            const Icon = iconByIndex[stepIndex % iconByIndex.length];
            return (
              <article key={step.title} className="rounded-2xl bg-mist p-6">
                <Icon size={22} className="text-teal" />
                <h3 className="mt-4 text-lg font-black text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate">{step.text}</p>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function FounderPage({ locale, content }: { locale: Locale; content: PageContent }) {
  return (
    <>
      <section className="bg-mist py-12 sm:py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.68fr_1.32fr]">
          <div className="relative mx-auto flex aspect-[4/5] w-full max-w-[360px] items-center justify-center overflow-hidden rounded-[2rem] bg-[linear-gradient(145deg,#dce7e9,#eef2f4)]">
            <div className="absolute inset-5 rounded-[1.5rem] border border-navy/10" />
            <div className="grid size-40 place-items-center rounded-full border-[12px] border-white/75 bg-navy text-5xl font-black text-white shadow-xl" aria-label="Portrait placeholder">
              MF
            </div>
            <span className="absolute bottom-8 text-xs font-bold uppercase tracking-[0.14em] text-navy/60">
              {locale === "de" ? "Porträt folgt" : "Portrait to be supplied"}
            </span>
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-teal">{content.eyebrow}</p>
            <h1 className="mt-4 text-4xl font-black leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-6xl">{content.title}</h1>
            <div className="mt-6 h-1 w-20 rounded-full bg-gold" />
            <p className="mt-6 text-2xl font-black leading-tight text-navy sm:text-3xl">{content.headline}</p>
            <div className="mt-5 max-w-3xl space-y-4 text-base leading-8 text-slate sm:text-lg">
              {content.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </Container>
      </section>
      <Container className="space-y-8 py-12 sm:py-16">
        {content.blocks.map((block) => <ContentBlockView key={block.title} block={block} />)}
        {content.cta && <CTA locale={locale} label={content.cta.label} href={content.cta.href} />}
      </Container>
    </>
  );
}

function FAQPage({ locale, content }: { locale: Locale; content: PageContent }) {
  if (!content.faq) return null;
  const faqItems = [...content.faq.companies, ...content.faq.individuals];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((entry) => ({
              "@type": "Question",
              name: entry.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: entry.answer,
              },
            })),
          }),
        }}
      />
      <PageHero content={content} />
      <FAQList {...content.faq} />
      {content.cta && (
        <Container className="pb-14">
          <CTA locale={locale} label={content.cta.label} href={content.cta.href} />
        </Container>
      )}
    </>
  );
}

function ContactPage({ locale, content }: { locale: Locale; content: PageContent }) {
  const german = locale === "de";
  return (
    <>
      <PageHero content={content} />
      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.78fr_1.22fr]">
        <aside className="space-y-5">
          {content.blocks.map((block, index) => (
            <section key={block.title} className="rounded-[1.5rem] border border-navy/8 bg-white p-6">
              <div className="grid size-11 place-items-center rounded-2xl bg-teal/10 text-teal">
                {index === 0 ? <Building2 size={21} /> : <BriefcaseBusiness size={21} />}
              </div>
              <h2 className="mt-5 text-xl font-black text-navy">{block.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate">{block.paragraphs?.[0]}</p>
            </section>
          ))}
          <section className="rounded-[1.5rem] bg-navy p-6 text-white">
            <h2 className="text-lg font-black">{german ? "Direkte Kontaktmöglichkeiten" : "Direct contact"}</h2>
            {siteConfig.contact.email.startsWith("[") ? (
              <p className="mt-4 flex items-center gap-3 text-sm text-white/75"><Mail size={16} className="text-gold" />{siteConfig.contact.email}</p>
            ) : (
              <a href={`mailto:${siteConfig.contact.email}`} className="mt-4 flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-gold">
                <Mail size={16} className="text-gold" />
                {siteConfig.contact.email}
              </a>
            )}
            <p className="mt-3 flex items-center gap-3 text-sm text-white/75"><Phone size={16} className="text-gold" />{siteConfig.contact.phone}</p>
            <p className="mt-3 flex items-start gap-3 text-sm leading-6 text-white/75"><MapPin size={16} className="mt-1 shrink-0 text-gold" />{siteConfig.contact.address}</p>
            <p className="mt-5 text-xs leading-5 text-white/50">
              {german ? "Kontaktdaten sind noch nicht hinterlegt." : "Contact details have not yet been provided."}
            </p>
          </section>
        </aside>
        <section>
          <div className="mb-6">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-teal">{german ? "Kontaktformular" : "Contact form"}</p>
            <h2 className="mt-2 text-2xl font-black text-navy">{german ? "Ihre Angaben" : "Your details"}</h2>
          </div>
          <ContactForm locale={locale} />
        </section>
      </Container>
    </>
  );
}

function LegalWarning({ locale, text }: { locale: Locale; text: string }) {
  return (
    <aside className="rounded-2xl border border-gold/50 bg-gold/10 p-5 text-sm leading-7 text-navy">
      <p className="font-black">{locale === "de" ? "Wichtiger Hinweis" : "Important notice"}</p>
      <p className="mt-1">{text}</p>
    </aside>
  );
}

function CTA({ locale, label, href }: { locale: Locale; label: string; href: string }) {
  return (
    <section className="flex flex-col items-start justify-between gap-5 rounded-[1.75rem] bg-navy p-7 text-white sm:flex-row sm:items-center sm:p-9">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.16em] text-gold">{locale === "de" ? "VOCATIO" : "VOCATIO"}</p>
        <h2 className="mt-2 text-2xl font-black">{label}</h2>
      </div>
      <Link href={`/${locale}/${href}`} className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-gold px-6 text-sm font-black text-navy transition hover:bg-gold-light">
        {locale === "de" ? "Jetzt anfragen" : "Make an enquiry"}
        <ArrowRight size={16} />
      </Link>
    </section>
  );
}

