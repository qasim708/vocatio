import { Container } from "@/components/ui/container";
import type { FAQEntry } from "@/config/page-content";

export function FAQList({
  companiesTitle,
  individualsTitle,
  companies,
  individuals,
}: {
  companiesTitle: string;
  individualsTitle: string;
  companies: FAQEntry[];
  individuals: FAQEntry[];
}) {
  return (
    <Container className="grid gap-12 py-12 lg:grid-cols-2 lg:gap-16">
      <FAQGroup title={companiesTitle} entries={companies} />
      <FAQGroup title={individualsTitle} entries={individuals} />
    </Container>
  );
}

function FAQGroup({ title, entries }: { title: string; entries: FAQEntry[] }) {
  return (
    <section>
      <h2 className="mb-5 text-2xl font-black text-navy">{title}</h2>
      <div className="divide-y divide-navy/10 border-y border-navy/10">
        {entries.map((entry) => (
          <details key={entry.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-base font-bold text-navy marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal">
              <span>{entry.question}</span>
              <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-mist text-teal transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="max-w-prose pr-10 pt-4 text-sm leading-7 text-slate">{entry.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
