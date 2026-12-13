import Link from "next/link";
import { locale as getRootLocale } from "next/root-params";
import { Container } from "@/components/ui/container";

export default async function LocaleNotFound() {
  const locale = await getRootLocale();
  const german = locale === "de";

  return (
    <Container className="grid min-h-[65vh] place-items-center py-20 text-center">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.18em] text-teal">404</p>
        <h1 className="mt-4 text-4xl font-black text-navy">
          {german ? "Seite nicht gefunden" : "Page not found"}
        </h1>
        <Link href={`/${german ? "de" : "en"}`} className="mt-8 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-black text-navy">
          {german ? "Zur Startseite" : "Go to homepage"}
        </Link>
      </div>
    </Container>
  );
}
