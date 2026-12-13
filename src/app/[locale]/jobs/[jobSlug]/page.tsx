import type { Metadata } from "next";
import { JobDetailPage } from "@/components/jobs/job-detail-page";
import { demoJobs } from "@/config/jobs";
import type { Locale } from "@/config/site";

export const instant = false;

export function generateStaticParams() {
  return demoJobs.map((job) => ({ locale: "en", jobSlug: job.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; jobSlug: string }> }): Promise<Metadata> {
  const { jobSlug } = await params;
  const job = demoJobs.find((item) => item.slug === jobSlug);
  return job ? { title: job.title.en, description: job.description.en } : {};
}

export default async function EnglishJobDetail({ params }: { params: Promise<{ locale: Locale; jobSlug: string }> }) {
  const { jobSlug } = await params;
  return <JobDetailPage locale="en" jobSlug={jobSlug} />;
}
