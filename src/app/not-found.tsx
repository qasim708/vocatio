import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="de">
      <body>
        <main className="grid min-h-screen place-items-center bg-mist px-5 text-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-teal">404</p>
            <h1 className="mt-4 text-4xl font-black text-navy">Seite nicht gefunden</h1>
            <p className="mt-4 text-slate">Die angeforderte Seite ist nicht verfügbar.</p>
            <Link
              href="/de"
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-6 text-sm font-black text-navy"
            >
              Zur Startseite
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
