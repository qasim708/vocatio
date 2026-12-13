import type { Locale } from "@/config/site";
import { HomeHero } from "@/components/home/home-hero";
import { AudienceServices } from "@/components/home/audience-services";
import { Competencies } from "@/components/home/competencies";
import { ProcessPreview } from "@/components/home/process-preview";
import { FounderContact } from "@/components/home/founder-contact";
import { OpportunitiesAI } from "@/components/home/opportunities-ai";

export default async function LocaleHome({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  return (
    <>
      <HomeHero locale={locale} />
      <AudienceServices locale={locale} />
      <Competencies locale={locale} />
      <ProcessPreview locale={locale} />
      <OpportunitiesAI locale={locale} />
      <FounderContact locale={locale} />
    </>
  );
}
