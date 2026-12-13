import { Container } from "@/components/ui/container";
import type { Locale } from "@/config/site";
import { homepageCopy } from "@/config/homepage";

export function Competencies({ locale }: { locale: Locale }) {
  const copy = homepageCopy[locale];

  return (
    <section className="overflow-hidden bg-navy py-20 text-white sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">{copy.commitmentEyebrow}</p>
          <h2 className="mt-4 max-w-md text-4xl font-black leading-tight sm:text-5xl">
            {copy.commitmentTitle}
          </h2>
          <p className="mt-6 max-w-xl leading-8 text-white/68">{copy.commitmentText}</p>
        </div>
        <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/10 sm:grid-cols-3">
          {copy.competencies.map((item, index) => (
            <article key={item.title} className="relative min-h-[240px] bg-navy p-7 sm:p-8">
              <span className="text-xs font-black tracking-[0.16em] text-gold/70">0{index + 1}</span>
              <h3 className="mt-12 text-xl font-black leading-tight">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/65">{item.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
