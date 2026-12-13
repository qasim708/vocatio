export type Locale = "de" | "en";

export const locales: Locale[] = ["de", "en"];
export const defaultLocale: Locale = "de";

export const siteConfig = {
  name: "VOCATIO",
  tagline: "Kommunikation. Karriere. Verbindung.",
  promise: "Die richtigen Menschen. Für Ihren Erfolg.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "michael-franke1988@t-online.de",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "[Telefonnummer eintragen]",
    address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS ?? "[Geschäftsanschrift eintragen]",
  },
};
