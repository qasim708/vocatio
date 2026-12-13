"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { CalendarDays } from "lucide-react";
import type { Locale } from "@/config/site";

export function AppointmentForm({ locale }: { locale: Locale }) {
  const german = locale === "de";
  const [status, setStatus] = useState<"idle" | "sending" | "delivered" | "not-configured" | "error">("idle");
  const services = german
    ? ["Erstberatung", "Bewerbungscoaching", "Karrierecoaching", "Unternehmensberatung", "Stellen- oder Textprojekt"]
    : ["Initial consultation", "Application coaching", "Career coaching", "Company consulting", "Job or text project"];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/api/appointments", { method: "POST", body: new FormData(form) });
      const result = await response.json() as { code?: string };
      if (response.ok && result.code === "delivered") {
        setStatus("delivered");
        form.reset();
      } else if (result.code === "delivery_not_configured") {
        setStatus("not-configured");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[1.75rem] border border-navy/8 bg-white p-6 shadow-[0_22px_60px_rgba(19,40,63,.08)] sm:p-8">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-2xl bg-teal/10 text-teal"><CalendarDays size={21} /></span>
        <h2 className="text-2xl font-black text-navy">{german ? "Ihre Terminanfrage" : "Your appointment request"}</h2>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label={german ? "Vor- und Nachname" : "Full name"}><input name="name" required maxLength={120} autoComplete="name" className={inputClass} /></Field>
        <Field label={german ? "E-Mail-Adresse" : "Email address"}><input name="email" type="email" required maxLength={254} autoComplete="email" className={inputClass} /></Field>
        <Field label={german ? "Leistung" : "Service"}>
          <select name="service" required defaultValue="" className={inputClass}>
            <option value="" disabled>{german ? "Bitte auswählen" : "Please select"}</option>
            {services.map((service) => <option key={service}>{service}</option>)}
          </select>
        </Field>
        <Field label={german ? "Wunschtermin" : "Preferred date"}>
          <input name="date" type="date" required className={inputClass} />
        </Field>
        <div className="sm:col-span-2">
          <Field label={german ? "Nachricht" : "Message"}><textarea name="message" required minLength={10} maxLength={5000} rows={4} className={`${inputClass} resize-y`} /></Field>
        </div>
      </div>
      <label className="mt-5 flex items-start gap-3 text-sm leading-6 text-slate">
        <input name="privacyConsent" type="checkbox" required value="accepted" className="mt-1 size-4 accent-teal" />
        <span>{german ? "Ich habe die Datenschutzerklärung zur Kenntnis genommen." : "I have read the privacy policy."}</span>
      </label>
      <div className="sr-only" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
      <button type="submit" disabled={status === "sending"} className="mt-6 min-h-12 rounded-full bg-gold px-6 text-sm font-black text-navy disabled:opacity-60">
        {status === "sending" ? (german ? "Wird gesendet …" : "Sending …") : (german ? "Terminwunsch senden" : "Send appointment request")}
      </button>
      <div aria-live="polite" className="mt-4">
        {status === "delivered" && <p role="status" className="rounded-xl bg-teal/10 p-4 text-sm text-navy">{german ? "Ihre Terminanfrage wurde übermittelt. Eine Terminbestätigung erfolgt erst persönlich." : "Your appointment request was submitted. Confirmation will only be made personally."}</p>}
        {status === "not-configured" && <p role="status" className="rounded-xl bg-gold/10 p-4 text-sm text-navy">{german ? "Die Terminanfrage wurde noch nicht versendet. Der E-Mail-Dienst ist nicht konfiguriert." : "The appointment request was not sent. The email service is not configured."}</p>}
        {status === "error" && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-900">{german ? "Die Anfrage konnte nicht geprüft oder versendet werden." : "The request could not be validated or sent."}</p>}
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block text-sm font-bold text-navy">{label}{children}</label>;
}

const inputClass = "mt-2 min-h-12 w-full rounded-xl border border-navy/15 px-4 py-3 outline-none focus:border-teal focus:ring-2 focus:ring-teal/15";
