import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { Locale } from "@/config/site";
import { homepageCopy } from "@/config/homepage";

export function HomeHero({ locale }: { locale: Locale }) {
  const copy = homepageCopy[locale];
  const companiesSlug = locale === "de" ? "fuer-unternehmen" : "for-companies";
  const individualsSlug = locale === "de" ? "fuer-privatpersonen" : "for-individuals";

  return (
    <section className="relative isolate overflow-hidden bg-mist">
      <div className="absolute right-[-14rem] top-[-18rem] size-[38rem] rounded-full border-[5.5rem] border-white/75" aria-hidden="true" />
      <Container className="relative grid min-h-[650px] items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="max-w-3xl animate-fade-up">
          <p className="mb-5 text-xs font-black uppercase tracking-[0.2em] text-teal sm:text-sm">
            {copy.eyebrow}
          </p>
          <h1 className="max-w-3xl text-[3.2rem] font-black leading-[0.98] tracking-[-0.04em] text-navy sm:text-6xl lg:text-[4.8rem]">
            {copy.headline}
          </h1>
          <div className="mt-7 h-1 w-24 rounded-full bg-gold" />
          <p className="mt-7 text-xl font-black leading-8 text-navy sm:text-2xl">
            {copy.intro}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate sm:text-lg">
            {copy.economyIntro}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`/${locale}/${companiesSlug}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 text-sm font-black text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-light">
              {copy.companyCta}
              <ArrowRight size={16} />
            </Link>
            <Link href={`/${locale}/${individualsSlug}`} className="inline-flex min-h-12 items-center justify-center rounded-full border border-navy/15 bg-white px-6 text-sm font-black text-navy transition-all hover:-translate-y-0.5 hover:border-gold">
              {copy.applicantCta}
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-bold text-navy/65">
            {copy.competencies.map((item) => (
              <span key={item.title} className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-teal" />
                {item.title}
              </span>
            ))}
          </div>
        </div>

        <div className="relative hidden min-h-[460px] items-end justify-end lg:flex animate-fade-up-delayed">
          <div className="relative h-[430px] w-[88%] overflow-hidden rounded-[2.25rem] bg-navy shadow-[0_32px_80px_rgba(19,40,63,.18)]">
            <Image
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=88"
              alt={locale === "de" ? "Professionelle Zusammenarbeit in einem modernen Büro" : "Professional collaboration in a modern office"}
              fill
              sizes="(max-width: 1024px) 0px, 42vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(19,40,63,.22),rgba(26,119,119,.12))]" />
          </div>
          <div className="absolute bottom-5 left-0 max-w-[250px] rounded-3xl border border-white/70 bg-white p-6 shadow-[0_22px_60px_rgba(19,40,63,.15)]">
            <div className="mb-4 grid size-11 place-items-center rounded-2xl bg-teal/10 text-teal">
              <ArrowRight size={21} />
            </div>
            <p className="text-sm font-black leading-6 text-navy">
              {locale === "de"
                ? "Wirtschaftliches Verständnis trifft pädagogische Kompetenz."
                : "Economic understanding meets educational expertise."}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
