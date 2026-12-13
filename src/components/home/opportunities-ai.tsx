import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { demoJobs } from "@/config/jobs";
import type { Locale } from "@/config/site";

export function OpportunitiesAI({ locale }: { locale: Locale }) {
  const german = locale === "de";
  const jobsSlug = german ? "stellenangebote" : "jobs";
  const aiSlug = german ? "ki-karriere-hub" : "ai-career-hub";
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-teal">{german ? "Aktuelle Perspektiven" : "Current opportunities"}</p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-navy sm:text-5xl">{german ? "Stellenangebote entdecken" : "Explore job opportunities"}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {demoJobs.filter((job) => job.featured || job.slug !== "bewerbungscoach").slice(0, 2).map((job) => (
                <article key={job.slug} className="rounded-[1.5rem] border border-navy/8 p-6">
                  <span className="rounded-full bg-gold/15 px-3 py-1.5 text-xs font-bold text-navy">Demo</span>
                  <h3 className="mt-5 text-xl font-black text-navy">{job.title[locale]}</h3>
                  <p className="mt-2 text-sm font-bold text-teal">{job.company[locale]}</p>
                  <p className="mt-3 text-sm text-slate">{job.location[locale]} · {job.type}</p>
                  <Link href={`/${locale}/${jobsSlug}/${job.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-black text-teal">
                    {german ? "Stelle ansehen" : "View vacancy"} <ArrowRight size={15} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
          <article className="relative overflow-hidden rounded-[1.75rem] bg-navy p-7 text-white sm:p-9">
            <div className="grid size-12 place-items-center rounded-2xl bg-gold text-navy"><Sparkles size={22} /></div>
            <p className="mt-8 text-xs font-black uppercase tracking-[0.16em] text-gold">{german ? "Innovative Unterstützung" : "Innovative support"}</p>
            <h2 className="mt-3 text-3xl font-black">{german ? "KI-Karriere-Hub" : "AI Career Hub"}</h2>
            <p className="mt-5 leading-7 text-white/68">{german ? "CV-Analyse, Anschreiben, Karriereassessment und Interviewvorbereitung – transparent im Demomodus." : "CV analysis, cover letters, career assessment and interview preparation – transparently available in demo mode."}</p>
            <Link href={`/${locale}/${aiSlug}`} className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-6 text-sm font-black text-navy">
              {german ? "Werkzeuge entdecken" : "Explore tools"} <ArrowRight size={16} />
            </Link>
          </article>
        </div>
      </Container>
    </section>
  );
}
