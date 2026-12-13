import type { Metadata } from "next";
import { JobDetailPage } from "@/components/jobs/job-detail-page";
import { demoJobs } from "@/config/jobs";
import type { Locale } from "@/config/site";

export const instant = false;

export function generateStaticParams() {
  return demoJobs.map((job) => ({ locale: "de", jobSlug: job.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; jobSlug: string }> }): Promise<Metadata> {
  const { jobSlug } = await params;
  const job = demoJobs.find((item) => item.slug === jobSlug);
  return job ? { title: job.title.de, description: job.description.de } : {};
}

export default async function GermanJobDetail({ params }: { params: Promise<{ locale: Locale; jobSlug: string }> }) {
  const { jobSlug } = await params;
  return <JobDetailPage locale="de" jobSlug={jobSlug} />;
}
