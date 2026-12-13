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

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const jobTitle = String(formData.get("jobTitle") ?? "").trim();
  const coverLetter = String(formData.get("coverLetter") ?? "").trim();
  const cv = formData.get("cv");
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (
    !name ||
    name.length > 120 ||
    !validEmail ||
    email.length > 254 ||
    !jobTitle ||
    jobTitle.length > 200 ||
    coverLetter.length < 20 ||
    coverLetter.length > 5000 ||
    formData.get("privacyConsent") !== "accepted" ||
    !(cv instanceof File)
  ) {
    return Response.json({ code: "invalid_submission" }, { status: 400 });
  }

  if (!["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"].includes(cv.type) || cv.size > 5 * 1024 * 1024) {
    return Response.json({ code: "invalid_file" }, { status: 400 });
  }

  const bytes = new Uint8Array(await cv.arrayBuffer());
  const text = `Bewerbung für: ${jobTitle}\n\nName: ${name}\nE-Mail: ${email}\n\nAnschreiben:\n${coverLetter}`;
  const delivery = await sendEmail({
    subject: `[VOCATIO Bewerbung] ${jobTitle} – ${name}`,
    text,
    replyTo: email,
    attachments: [{ filename: cv.name || "lebenslauf.pdf", content: bytes, contentType: cv.type }],
  });
  if (!delivery.delivered) {
    return Response.json(
      { code: delivery.code },
      { status: delivery.code === "delivery_not_configured" ? 503 : 502 },
    );
  }
  return Response.json({ code: "delivered" });
}
