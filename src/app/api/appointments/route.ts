import { sendEmail } from "@/lib/email";
import { isAllowedOrigin } from "@/lib/http";

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return Response.json({ code: "invalid_origin" }, { status: 403 });
  }
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json({ code: "invalid_form" }, { status: 400 });
  }
  if (String(formData.get("website") ?? "").trim()) return Response.json({ code: "invalid_submission" }, { status: 400 });

  const fields = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    service: String(formData.get("service") ?? "").trim(),
    date: String(formData.get("date") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email);
  const allowedServices = new Set([
    "Erstberatung",
    "Bewerbungscoaching",
    "Karrierecoaching",
    "Unternehmensberatung",
    "Stellen- oder Textprojekt",
    "Initial consultation",
    "Application coaching",
    "Career coaching",
    "Company consulting",
    "Job or text project",
  ]);
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(fields.date) && fields.date >= new Date().toISOString().slice(0, 10);
  if (
    !fields.name ||
    fields.name.length > 120 ||
    !validEmail ||
    fields.email.length > 254 ||
    !allowedServices.has(fields.service) ||
    !validDate ||
    fields.message.length < 10 ||
    fields.message.length > 5000 ||
    formData.get("privacyConsent") !== "accepted"
  ) {
    return Response.json({ code: "invalid_submission" }, { status: 400 });
  }

  const text = `Neue Terminanfrage\n\nName: ${fields.name}\nE-Mail: ${fields.email}\nLeistung: ${fields.service}\nWunschtermin: ${fields.date}\n\nNachricht:\n${fields.message}`;
  const delivery = await sendEmail({
    subject: `[VOCATIO Terminanfrage] ${fields.service} – ${fields.name}`,
    text,
    replyTo: fields.email,
  });
  if (!delivery.delivered) {
    return Response.json(
      { code: delivery.code },
      { status: delivery.code === "delivery_not_configured" ? 503 : 502 },
    );
  }
  return Response.json({ code: "delivered" });
}
