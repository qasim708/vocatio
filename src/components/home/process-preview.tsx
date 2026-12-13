import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { Locale } from "@/config/site";
import { homepageCopy } from "@/config/homepage";

export function ProcessPreview({ locale }: { locale: Locale }) {
  const copy = homepageCopy[locale];
  const processSlug = locale === "de" ? "arbeitsweise" : "how-it-works";

  return (
    <section className="bg-mist py-20 sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-teal">{copy.processEyebrow}</p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-navy sm:text-5xl">{copy.processTitle}</h2>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <ProcessCard title={copy.companyProcessTitle} steps={copy.companySteps} />
          <ProcessCard title={copy.individualProcessTitle} steps={copy.individualSteps} />
        </div>
        <div className="mt-8 text-right">
          <Link href={`/${locale}/${processSlug}`} className="inline-flex items-center gap-2 text-sm font-black text-teal">
            {locale === "de" ? "Unser kompletter Ablauf" : "Our complete process"}
            <ArrowRight size={16} />
          </Link>
        </div>
      </Container>
    </section>
  );
}

function ProcessCard({
  title,
  steps,
}: {
  title: string;
  steps: string[];
}) {
  return (
    <article className="rounded-[1.75rem] border border-navy/8 bg-white p-7 shadow-[0_18px_45px_rgba(19,40,63,.06)] sm:p-9">
      <h3 className="text-lg font-black text-navy">{title}</h3>
      <ol className="mt-7 grid gap-3 sm:grid-cols-5">
        {steps.map((step, index) => (
          <li key={step} className="relative">
            <span className="grid size-8 place-items-center rounded-full bg-gold text-xs font-black text-navy">
              {index + 1}
            </span>
            {index < steps.length - 1 && (
              <span className="absolute left-8 top-4 hidden h-px w-[calc(100%-2rem)] bg-navy/10 sm:block" aria-hidden="true" />
            )}
            <p className="mt-3 text-xs font-bold leading-5 text-slate">{step}</p>
          </li>
        ))}
      </ol>
    </article>
  );
}
