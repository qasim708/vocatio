"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Send } from "lucide-react";
import { siteConfig } from "@/config/site";

type ContactFormProps = {
  locale: "de" | "en";
};

const interestOptions = {
  de: [
    "Unternehmenskommunikation",
    "Stellenanzeigen und Employer Branding",
    "Personalvermittlung",
    "Bewerbungsunterlagen",
    "Bewerbungscoaching",
    "Karrierecoaching",
    "Sonstiges",
  ],
  en: [
    "Corporate communication",
    "Job advertisements and employer branding",
    "Recruitment",
    "Application documents",
    "Application coaching",
    "Career coaching",
    "Other",
  ],
};

export function ContactForm({ locale }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "delivered" | "not-configured" | "error">("idle");
  const isGerman = locale === "de";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: new FormData(form),
      });

      const result = (await response.json()) as { code?: string };

      if (response.ok && result.code === "delivered") {
        setStatus("delivered");
        form.reset();
      } else if (result.code === "delivery_not_configured") {
        setStatus("not-configured");
      } else if (result.code === "delivery_failed") {
        setStatus("error");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[1.75rem] border border-navy/8 bg-white p-6 shadow-[0_22px_60px_rgba(19,40,63,.08)] sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={isGerman ? "Vor- und Nachname" : "Full name"} required>
          <input name="name" autoComplete="name" required maxLength={120} className={inputClass} />
        </Field>
        <Field label={isGerman ? "Unternehmen" : "Company"} optionalText={isGerman ? "optional" : "optional"}>
          <input name="company" autoComplete="organization" maxLength={160} className={inputClass} />
        </Field>
        <Field label={isGerman ? "E-Mail-Adresse" : "Email address"} required>
          <input name="email" type="email" autoComplete="email" required maxLength={254} className={inputClass} />
        </Field>
        <Field label={isGerman ? "Telefonnummer" : "Telephone"} optionalText={isGerman ? "optional" : "optional"}>
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} className={inputClass} />
        </Field>
        <Field label={isGerman ? "Ich interessiere mich für" : "I am interested in"} required>
          <select name="interest" required defaultValue="" className={inputClass}>
            <option value="" disabled>{isGerman ? "Bitte auswählen" : "Please select"}</option>
            {interestOptions[locale].map((option) => <option key={option}>{option}</option>)}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label={isGerman ? "Ihre Nachricht" : "Your message"} required>
            <textarea name="message" rows={5} required minLength={10} maxLength={5000} className={`${inputClass} resize-y`} />
          </Field>
        </div>
      </div>

      <div className="sr-only" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="mt-6 flex items-start gap-3 text-sm leading-6 text-slate">
        <input name="privacyConsent" type="checkbox" required value="accepted" className="mt-1 size-4 accent-teal" />
        <span>
          {isGerman ? "Ich habe die " : "I have read the "}
          <a href={`/${locale}/${isGerman ? "datenschutz" : "privacy"}`} className="font-bold text-teal underline underline-offset-4">
            {isGerman ? "Datenschutzerklärung" : "Privacy policy"}
          </a>
          {isGerman ? " zur Kenntnis genommen." : "."}
        </span>
      </label>

      <button type="submit" disabled={status === "sending"} className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 text-sm font-black text-navy transition hover:bg-gold-light disabled:cursor-wait disabled:opacity-60">
        <Send size={16} />
        {status === "sending"
          ? (isGerman ? "Wird gesendet …" : "Sending …")
          : (isGerman ? "Nachricht senden" : "Send message")}
      </button>

      <p className="mt-4 text-xs leading-5 text-slate">
        {isGerman
          ? "Direkter Kontakt: "
          : "Direct contact: "}
        {!siteConfig.contact.email.startsWith("[") ? (
          <a className="font-bold text-teal underline underline-offset-4" href={`mailto:${siteConfig.contact.email}`}>
            {siteConfig.contact.email}
          </a>
        ) : (
          <span>{siteConfig.contact.email}</span>
        )}
        <span> · {siteConfig.contact.phone}</span>
      </p>

      <div aria-live="polite" className="mt-4">
        {status === "delivered" && (
          <p role="status" className="rounded-xl border border-teal/30 bg-teal/8 p-4 text-sm leading-6 text-navy">
            {isGerman
              ? "Vielen Dank. Ihre Nachricht wurde erfolgreich versendet."
              : "Thank you. Your message has been sent successfully."}
          </p>
        )}
        {status === "not-configured" && (
          <p role="status" className="rounded-xl border border-gold/50 bg-gold/10 p-4 text-sm leading-6 text-navy">
            {isGerman
              ? "Das Kontaktformular ist noch nicht mit einem E-Mail-Dienst verbunden. Ihre Nachricht wurde nicht versendet. Bitte nutzen Sie die oben angegebenen Kontaktmöglichkeiten, sobald diese konfiguriert sind."
              : "The contact form is not yet connected to an email service. Your message has not been sent. Please use the contact details above once they have been configured."}
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm leading-6 text-red-900">
            {isGerman
              ? "Die Anfrage konnte nicht geprüft werden. Bitte versuchen Sie es später erneut."
              : "The request could not be validated. Please try again later."}
          </p>
        )}
      </div>
    </form>
  );
}

const inputClass = "mt-2 min-h-12 w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-navy outline-none transition placeholder:text-slate/60 focus:border-teal focus:ring-2 focus:ring-teal/15";

function Field({
  label,
  required,
  optionalText,
  children,
}: {
  label: string;
  required?: boolean;
  optionalText?: string;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm font-bold text-navy">
      {label}
      {required && <span className="ml-1 text-teal" aria-hidden="true">*</span>}
      {optionalText && <span className="ml-2 text-xs font-normal text-slate">({optionalText})</span>}
      {children}
    </label>
  );
}
