import Link from "next/link";
import { ArrowRight, Building2, BriefcaseBusiness, UsersRound } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { Locale } from "@/config/site";
import { homepageCopy } from "@/config/homepage";

export function AudienceServices({ locale }: { locale: Locale }) {
  const copy = homepageCopy[locale];
  const prefix = `/${locale}`;
  const cards = [
    {
      number: "01",
      title: copy.companyTitle,
      headline: copy.companyHeadline,
      text: copy.companyText,
      cta: copy.companyCta,
      href:
        locale === "de"
          ? `${prefix}/fuer-unternehmen`
          : `${prefix}/for-companies`,
      icon: Building2,
    },
    {
      number: "02",
      title: copy.applicantTitle,
      headline: copy.applicantHeadline,
      text: copy.applicantText,
      cta: copy.applicantCta,
      href:
        locale === "de"
          ? `${prefix}/fuer-privatpersonen`
          : `${prefix}/for-individuals`,
      icon: BriefcaseBusiness,
    },
    {
      number: "03",
      title: copy.recruitmentTitle,
      headline: copy.recruitmentHeadline,
      text: copy.recruitmentText,
      cta: locale === "de" ? "Mehr über Personalvermittlung" : "Learn more about recruitment",
      href:
        locale === "de"
          ? `${prefix}/personalvermittlung`
          : `${prefix}/recruitment`,
      icon: UsersRound,
    },
  ];

  return (
    <section id="kompetenzbereiche" className="bg-white py-20 sm:py-24">
      <Container>
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-teal">
            {locale === "de" ? "Drei Kompetenzbereiche. Ein gemeinsames Ziel." : "Three areas of expertise. One shared goal."}
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {cards.map(({ number, title, headline, text, cta, href, icon: Icon }) => (
            <article key={number} className="group flex min-h-[390px] flex-col rounded-[1.75rem] border border-navy/8 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_24px_70px_rgba(19,40,63,.10)] sm:p-9">
              <div className="flex items-center justify-between">
                <div className="grid size-12 place-items-center rounded-2xl bg-teal/10 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                  <Icon size={23} />
                </div>
                <span className="text-xs font-black tracking-[0.16em] text-navy/25">{number}</span>
              </div>
              <p className="mt-8 text-xs font-black uppercase tracking-[0.16em] text-gold">{title}</p>
              <h2 className="mt-3 text-2xl font-black leading-tight text-navy">{headline}</h2>
              <p className="mt-5 flex-1 text-sm leading-7 text-slate sm:text-base">{text}</p>
              <Link href={href} className="mt-7 inline-flex items-center gap-2 text-sm font-black text-teal">
                {cta}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
