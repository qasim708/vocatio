import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/pages/content-page";
import { locales, type Locale } from "@/config/site";
import { getPageRoute, pageRoutes } from "@/config/navigation";
import { getPageContent } from "@/config/page-content";

export const instant = false;

export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  return pageRoutes.map((route) => ({
    slug: params.locale === "de" ? route.deSlug : route.enSlug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const route = getPageRoute(locale as Locale, slug);

  if (!route) {
    return {};
  }

  const content = getPageContent(locale as Locale, slug);
  if (!content) return {};

  return {
    title: content.title,
    description: content.intro[0] ?? content.headline,
    openGraph: {
      type: "article",
      locale: locale === "de" ? "de_DE" : "en_GB",
      title: content.title,
      description: content.intro[0] ?? content.headline,
    },
    ...(content.layout === "legal" ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: `/${locale}/${slug}`,
      languages: {
        de: `/de/${route.deSlug}`,
        en: `/en/${route.enSlug}`,
      },
    },
  };
}

export default async function LocalizedContentPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const route = getPageRoute(locale as Locale, slug);

  if (!route) {
    notFound();
  }

  const content = getPageContent(locale as Locale, slug);
  if (!content) notFound();

  return <ContentPage locale={locale as Locale} slug={slug} content={content} />;
}
