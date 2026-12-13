"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import type { Locale } from "@/config/site";

export function JobApplicationForm({ locale, jobTitle }: { locale: Locale; jobTitle: string }) {
  const german = locale === "de";
  const [status, setStatus] = useState<"idle" | "sending" | "delivered" | "not-configured" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    const body = new FormData(form);
    body.set("jobTitle", jobTitle);
    try {
      const response = await fetch("/api/applications", { method: "POST", body });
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
    <form onSubmit={submit} className="h-fit rounded-[1.75rem] border border-navy/8 bg-white p-6 shadow-[0_22px_60px_rgba(19,40,63,.08)] sm:p-8">
      <h2 className="text-2xl font-black text-navy">{german ? "Bewerbung vorbereiten" : "Prepare application"}</h2>
      <p className="mt-2 text-sm leading-6 text-slate">{german ? "Demo-Bewerbung. Eine reale Übermittlung erfolgt erst nach Veröffentlichung und Backend-Konfiguration." : "Demo application. Real delivery begins only after publication and backend configuration."}</p>
      <div className="mt-6 grid gap-5">
        <label className="text-sm font-bold text-navy">
          {german ? "Vor- und Nachname" : "Full name"}
          <input name="name" required maxLength={120} autoComplete="name" className="mt-2 min-h-12 w-full rounded-xl border border-navy/15 px-4" />
        </label>
        <label className="text-sm font-bold text-navy">
          {german ? "E-Mail-Adresse" : "Email address"}
          <input name="email" type="email" required maxLength={254} autoComplete="email" className="mt-2 min-h-12 w-full rounded-xl border border-navy/15 px-4" />
        </label>
        <label className="text-sm font-bold text-navy">
          {german ? "Lebenslauf (PDF oder DOCX, max. 5 MB)" : "CV (PDF or DOCX, max. 5 MB)"}
          <input name="cv" type="file" required accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="mt-2 block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-mist file:px-4 file:py-3 file:font-bold file:text-navy" />
        </label>
        <label className="text-sm font-bold text-navy">
          {german ? "Kurzes Anschreiben" : "Short cover letter"}
          <textarea name="coverLetter" required minLength={20} maxLength={5000} rows={5} className="mt-2 w-full rounded-xl border border-navy/15 px-4 py-3" />
        </label>
        <label className="flex items-start gap-3 text-sm leading-6 text-slate">
          <input name="privacyConsent" type="checkbox" required value="accepted" className="mt-1 size-4 accent-teal" />
          <span>{german ? "Ich habe die Datenschutzerklärung zur Kenntnis genommen." : "I have read the privacy policy."}</span>
        </label>
        <div className="sr-only" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
      </div>
      <button type="submit" disabled={status === "sending"} className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gold px-6 text-sm font-black text-navy disabled:opacity-60">
        <Send size={16} />
        {status === "sending" ? (german ? "Wird geprüft …" : "Checking …") : (german ? "Bewerbung senden" : "Send application")}
      </button>
      <div aria-live="polite" className="mt-4">
        {status === "delivered" && <p role="status" className="rounded-xl bg-teal/10 p-4 text-sm text-navy">{german ? "Die Bewerbung wurde erfolgreich übermittelt." : "The application was submitted successfully."}</p>}
        {status === "not-configured" && <p role="status" className="rounded-xl bg-gold/10 p-4 text-sm text-navy">{german ? "Die Bewerbung wurde noch nicht versendet. Der E-Mail-Dienst ist nicht konfiguriert." : "The application was not sent. The email service is not configured."}</p>}
        {status === "error" && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-900">{german ? "Die Bewerbung konnte nicht geprüft oder versendet werden." : "The application could not be validated or sent."}</p>}
      </div>
    </form>
  );
}
