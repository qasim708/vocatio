import nodemailer from "nodemailer";

type EmailAttachment = {
  filename: string;
  content: Uint8Array;
  contentType?: string;
};

type SendEmailOptions = {
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
  attachments?: EmailAttachment[];
};

export async function sendEmail(options: SendEmailOptions): Promise<{ delivered: true } | { delivered: false; code: "delivery_not_configured" | "delivery_failed" }> {
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT?.trim() || "465");
  const smtpSecure = process.env.SMTP_SECURE?.trim() !== "false";
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || smtpUser;

  const validSmtpPort = Number.isInteger(smtpPort) && smtpPort > 0 && smtpPort <= 65535;
  if (smtpHost && validSmtpPort && smtpUser && smtpPass && toEmail && fromEmail) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: { user: smtpUser, pass: smtpPass },
      });
      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: options.replyTo,
        subject: options.subject,
        text: options.text,
        html: options.html,
        attachments: options.attachments?.map((attachment) => ({
          filename: attachment.filename,
          content: Buffer.from(attachment.content),
          contentType: attachment.contentType,
        })),
      });
      return { delivered: true };
    } catch (error) {
      console.error("VOCATIO SMTP delivery failed", error);
      return { delivered: false, code: "delivery_failed" };
    }
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (apiKey && toEmail && fromEmail) {
    try {
      const delivery = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: options.replyTo,
          subject: options.subject,
          text: options.text,
          html: options.html,
          attachments: options.attachments?.map((attachment) => ({
            filename: attachment.filename,
            content: Buffer.from(attachment.content).toString("base64"),
            content_type: attachment.contentType,
          })),
        }),
      });
      if (!delivery.ok) {
        console.error("VOCATIO Resend delivery failed", {
          status: delivery.status,
          body: await delivery.text(),
        });
        return { delivered: false, code: "delivery_failed" };
      }
      return { delivered: true };
    } catch (error) {
      console.error("VOCATIO Resend delivery error", error);
      return { delivered: false, code: "delivery_failed" };
    }
  }

  return { delivered: false, code: "delivery_not_configured" };
}
