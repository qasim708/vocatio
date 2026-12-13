import { Container } from "@/components/ui/container";
import { demoJobs } from "@/config/jobs";
import type { Locale } from "@/config/site";
import { notFound } from "next/navigation";
import { JobApplicationForm } from "@/components/jobs/job-application-form";

export function JobDetailPage({
  locale,
  jobSlug,
}: {
  locale: Locale;
  jobSlug: string;
}) {
  const job = demoJobs.find((item) => item.slug === jobSlug);
  if (!job) notFound();
  const german = locale === "de";

  return (
    <>
      <section className="bg-mist py-14 sm:py-20">
        <Container>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-teal">{german ? "Demo-Stelle" : "Demo vacancy"}</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight text-navy sm:text-6xl">{job.title[locale]}</h1>
          <p className="mt-5 text-lg font-bold text-teal">{job.company[locale]}</p>
          <div className="mt-5 flex flex-wrap gap-2 text-sm text-slate">
            <span className="rounded-full bg-white px-4 py-2">{job.location[locale]}</span>
            <span className="rounded-full bg-white px-4 py-2">{job.type}</span>
            <span className="rounded-full bg-white px-4 py-2">{job.industry[locale]}</span>
          </div>
        </Container>
      </section>
      <Container className="grid gap-10 py-12 lg:grid-cols-[1.15fr_0.85fr] sm:py-16">
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-black text-navy">{german ? "Stellenbeschreibung" : "Job description"}</h2>
            <p className="mt-4 max-w-3xl leading-8 text-slate">{job.description[locale]}</p>
          </section>
          <section>
            <h2 className="text-2xl font-black text-navy">{german ? "Aufgaben" : "Responsibilities"}</h2>
            <ul className="mt-4 space-y-3">
              {job.responsibilities[locale].map((item) => <li key={item} className="rounded-xl bg-mist px-5 py-3 text-sm leading-6 text-navy">{item}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-black text-navy">{german ? "Anforderungen" : "Requirements"}</h2>
            <ul className="mt-4 space-y-3">
              {job.requirements[locale].map((item) => <li key={item} className="rounded-xl bg-mist px-5 py-3 text-sm leading-6 text-navy">{item}</li>)}
            </ul>
          </section>
          <section className="rounded-2xl border border-gold/40 bg-gold/10 p-5">
            <h2 className="text-lg font-black text-navy">{german ? "Bewerbungsinformation" : "Application information"}</h2>
            <p className="mt-2 text-sm leading-7 text-slate">{job.application[locale]}</p>
          </section>
        </div>
        <JobApplicationForm locale={locale} jobTitle={job.title[locale]} />
      </Container>
    </>
  );
}
