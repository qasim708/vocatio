const maxLengths = {
  name: 120,
  company: 160,
  email: 254,
  phone: 40,
  interest: 100,
  message: 5000,
};

const allowedInterests = new Set([
  "Unternehmenskommunikation",
  "Stellenanzeigen und Employer Branding",
  "Personalvermittlung",
  "Bewerbungsunterlagen",
  "Bewerbungscoaching",
  "Karrierecoaching",
  "Sonstiges",
  "Corporate communication",
  "Job advertisements and employer branding",
  "Recruitment",
  "Application documents",
  "Application coaching",
  "Career coaching",
  "Other",
]);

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

  if (String(formData.get("website") ?? "").trim()) {
    return Response.json({ code: "invalid_submission" }, { status: 400 });
  }

  const fields = {
    name: String(formData.get("name") ?? "").trim(),
    company: String(formData.get("company") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    interest: String(formData.get("interest") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  const invalidLength = Object.entries(maxLengths).some(([field, maximum]) => {
    return fields[field as keyof typeof fields].length > maximum;
  });
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email);
  const valid =
    fields.name.length > 0 &&
    validEmail &&
    fields.interest.length > 0 &&
    allowedInterests.has(fields.interest) &&
    fields.message.length >= 10 &&
    formData.get("privacyConsent") === "accepted";

  if (invalidLength || !valid) {
    return Response.json({ code: "invalid_submission" }, { status: 400 });
  }

  const escapeHtml = (value: string) =>
    value.replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    })[character] ?? character);

  const subject = `[VOCATIO] ${fields.interest} – Nachricht von ${fields.name}`;
  const text = [
    "Neue Kontaktanfrage über vocatio.de",
    "",
    `Name: ${fields.name}`,
    `Unternehmen: ${fields.company || "-"}`,
    `E-Mail: ${fields.email}`,
    `Telefon: ${fields.phone || "-"}`,
    `Interesse: ${fields.interest}`,
    "",
    "Nachricht:",
    fields.message,
  ].join("\n");
  const html = `
    <h1>Neue Kontaktanfrage über VOCATIO</h1>
    <p><strong>Name:</strong> ${escapeHtml(fields.name)}</p>
    <p><strong>Unternehmen:</strong> ${escapeHtml(fields.company || "-")}</p>
    <p><strong>E-Mail:</strong> ${escapeHtml(fields.email)}</p>
    <p><strong>Telefon:</strong> ${escapeHtml(fields.phone || "-")}</p>
    <p><strong>Interesse:</strong> ${escapeHtml(fields.interest)}</p>
    <h2>Nachricht</h2>
    <p>${escapeHtml(fields.message).replace(/\n/g, "<br>")}</p>
  `;

  const delivery = await sendEmail({
    subject,
    text,
    html,
    replyTo: fields.email,
  });

  if (!delivery.delivered) {
    return Response.json(
      { code: delivery.code },
      { status: delivery.code === "delivery_not_configured" ? 503 : 502 },
    );
  }

  return Response.json({ code: "delivered" }, { status: 200 });
}
