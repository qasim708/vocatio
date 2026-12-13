"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Bookmark, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { demoJobs } from "@/config/jobs";
import type { Locale } from "@/config/site";

export function JobBrowser({ locale }: { locale: Locale }) {
  const german = locale === "de";
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");
  const [type, setType] = useState("");
  const [level, setLevel] = useState("");
  const [saved, setSaved] = useState<string[]>([]);

  const locations = useMemo(() => Array.from(new Set(demoJobs.map((job) => job.location[locale]))), [locale]);
  const industries = useMemo(() => Array.from(new Set(demoJobs.map((job) => job.industry[locale]))), [locale]);

  const jobs = demoJobs.filter((job) => {
    const searchable = `${job.title[locale]} ${job.company[locale]} ${job.description[locale]} ${job.location[locale]} ${job.industry[locale]}`.toLowerCase();
    return (
      (!query || searchable.includes(query.toLowerCase())) &&
      (!location || job.location[locale] === location) &&
      (!industry || job.industry[locale] === industry) &&
      (!type || job.type === type) &&
      (!level || job.level === level)
    );
  });

  const prefix = locale === "de" ? "/de/stellenangebote" : "/en/jobs";

  return (
    <div>
      <div className="grid gap-3 rounded-[1.75rem] border border-navy/8 bg-white p-5 shadow-[0_18px_45px_rgba(19,40,63,.06)] lg:grid-cols-[1.5fr_1fr_1fr_auto]">
        <label className="relative block">
          <span className="sr-only">{german ? "Stellen suchen" : "Search jobs"}</span>
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-teal" size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={german ? "Jobtitel oder Stichwort" : "Job title or keyword"}
            className="min-h-12 w-full rounded-xl border border-navy/12 pl-11 pr-4 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/15"
          />
        </label>
        <select value={location} onChange={(event) => setLocation(event.target.value)} className="min-h-12 rounded-xl border border-navy/12 px-4 text-sm outline-none focus:border-teal">
          <option value="">{german ? "Alle Orte" : "All locations"}</option>
          {locations.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select value={industry} onChange={(event) => setIndustry(event.target.value)} className="min-h-12 rounded-xl border border-navy/12 px-4 text-sm outline-none focus:border-teal">
          <option value="">{german ? "Alle Branchen" : "All industries"}</option>
          {industries.map((item) => <option key={item}>{item}</option>)}
        </select>
        <button
          type="button"
          onClick={() => { setQuery(""); setLocation(""); setIndustry(""); setType(""); setLevel(""); }}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-navy/12 px-4 text-sm font-bold text-navy"
        >
          <SlidersHorizontal size={16} />
          {german ? "Zurücksetzen" : "Reset"}
        </button>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" aria-label={german ? "Beschäftigungsart und Erfahrungsstufe" : "Employment type and experience level"}>
        {["Full-time", "Part-time", "Contract", "Internship"].map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={type === item}
            onClick={() => setType(type === item ? "" : item)}
            className={`rounded-full border px-4 py-2 text-xs font-bold ${type === item ? "border-teal bg-teal text-white" : "border-navy/12 bg-white text-navy"}`}
          >
            {german ? ({ "Full-time": "Vollzeit", "Part-time": "Teilzeit", Contract: "Vertrag", Internship: "Praktikum" } as Record<string, string>)[item] : item}
          </button>
        ))}
        {["Entry-level", "Experienced"].map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={level === item}
            onClick={() => setLevel(level === item ? "" : item)}
            className={`rounded-full border px-4 py-2 text-xs font-bold ${level === item ? "border-gold bg-gold text-navy" : "border-navy/12 bg-white text-navy"}`}
          >
            {german ? (item === "Entry-level" ? "Berufseinstieg" : "Erfahrene") : item}
          </button>
        ))}
      </div>

      <p className="mt-8 text-sm font-bold text-slate">
        {german ? `${jobs.length} Stellen gefunden` : `${jobs.length} jobs found`}
        {saved.length > 0 && ` · ${saved.length} ${german ? "gespeichert" : "saved"}`}
      </p>

      <div className="mt-5 grid gap-5">
        {jobs.map((job) => (
          <article key={job.slug} className="grid gap-5 rounded-[1.5rem] border border-navy/8 bg-white p-6 sm:grid-cols-[1fr_auto] sm:items-start">
            <div>
              <div className="flex flex-wrap gap-2 text-xs font-bold">
                <span className="rounded-full bg-gold/15 px-3 py-1.5 text-navy">Demo</span>
                <span className="rounded-full bg-teal/10 px-3 py-1.5 text-teal">{job.type}</span>
                <span className="rounded-full bg-mist px-3 py-1.5 text-slate">{job.industry[locale]}</span>
              </div>
              <h2 className="mt-4 text-2xl font-black text-navy">{job.title[locale]}</h2>
              <p className="mt-2 text-sm font-bold text-teal">{job.company[locale]}</p>
              <p className="mt-3 flex items-center gap-2 text-sm text-slate"><MapPin size={15} />{job.location[locale]}</p>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">{job.description[locale]}</p>
            </div>
            <div className="flex gap-2 sm:flex-col">
              <button
                type="button"
                aria-label={german ? "Stelle merken" : "Save job"}
                aria-pressed={saved.includes(job.slug)}
                onClick={() => setSaved((current) => current.includes(job.slug) ? current.filter((slug) => slug !== job.slug) : [...current, job.slug])}
                className={`grid size-11 place-items-center rounded-full border ${saved.includes(job.slug) ? "border-gold bg-gold text-navy" : "border-navy/12 text-navy"}`}
              >
                <Bookmark size={18} fill={saved.includes(job.slug) ? "currentColor" : "none"} />
              </button>
              <Link href={`${prefix}/${job.slug}`} className="inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-5 text-sm font-bold text-white">
                {german ? "Details" : "Details"}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
