import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { Locale } from "@/config/site";
import { homepageCopy } from "@/config/homepage";

export function FounderContact({ locale }: { locale: Locale }) {
  const copy = homepageCopy[locale];
  const founderSlug = "michael-franke";
  const contactSlug = locale === "de" ? "kontakt" : "contact";

  return (
    <>
      <section className="bg-white py-20 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[390px] overflow-hidden rounded-[2rem] bg-[linear-gradient(145deg,#eaf0f2,#dce7e9)]">
            <div className="absolute inset-6 rounded-[1.5rem] border border-navy/10" />
            <div className="absolute left-1/2 top-1/2 grid size-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[12px] border-white/80 bg-navy text-4xl font-black text-white shadow-[0_20px_50px_rgba(19,40,63,.18)]">
              MF
            </div>
            <div className="absolute bottom-7 left-7 right-7 border-t border-navy/10 pt-4 text-center text-xs font-black uppercase tracking-[0.16em] text-navy/55">
              {copy.founderEyebrow}
            </div>
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-teal">{copy.founderEyebrow}</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-navy sm:text-5xl">
              {copy.founderTitle}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate sm:text-lg">{copy.founderText}</p>
            <Link href={`/${locale}/${founderSlug}`} className="mt-8 inline-flex items-center gap-2 rounded-full border border-navy/15 px-6 py-3 text-sm font-black text-navy transition hover:border-gold hover:bg-gold/10">
              {copy.founderCta}
              <ArrowRight size={16} />
            </Link>
          </div>
        </Container>
      </section>

      <section className="bg-teal py-16 sm:py-20">
        <Container className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-gold-light">{copy.contactEyebrow}</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-white sm:text-5xl">
              {copy.contactTitle}
            </h2>
            <p className="mt-5 max-w-2xl leading-8 text-white/70">{copy.contactText}</p>
          </div>
          <Link href={`/${locale}/${contactSlug}`} className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gold px-7 text-sm font-black text-navy transition hover:-translate-y-0.5 hover:bg-gold-light">
            <Mail size={17} />
            {copy.contactCta}
          </Link>
        </Container>
      </section>
    </>
  );
}
