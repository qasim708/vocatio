"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getCorrespondingLocalePath } from "@/config/navigation";

export function LanguageSelector({ locale }: { locale: "de" | "en" }) {
  const pathname = usePathname();
  const germanHref = getCorrespondingLocalePath("de", pathname);
  const englishHref = getCorrespondingLocalePath("en", pathname);

  return (
    <div className="flex items-center rounded-full border border-navy/10 p-1 text-xs font-bold" aria-label="Language">
      <Link
        href={germanHref}
        aria-current={locale === "de" ? "page" : undefined}
        className={`rounded-full px-2.5 py-1.5 transition-colors ${locale === "de" ? "bg-navy text-white" : "text-slate hover:text-navy"}`}
      >
        DE
      </Link>
      <Link
        href={englishHref}
        aria-current={locale === "en" ? "page" : undefined}
        className={`rounded-full px-2.5 py-1.5 transition-colors ${locale === "en" ? "bg-navy text-white" : "text-slate hover:text-navy"}`}
      >
        EN
      </Link>
    </div>
  );
}
