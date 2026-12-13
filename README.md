This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Screenshots

Desktop and mobile captures are available in [screenshots/desktop](./screenshots/desktop) and [screenshots/mobile](./screenshots/mobile).

| Page | German | English |
| --- | --- | --- |
| Home | [Desktop](./screenshots/desktop/home.png) · [Mobile](./screenshots/mobile/home.png) | [Desktop](./screenshots/desktop/home-en.png) · [Mobile](./screenshots/mobile/home-en.png) |
| For companies | [Desktop](./screenshots/desktop/for-companies.png) · [Mobile](./screenshots/mobile/for-companies.png) | [Desktop](./screenshots/desktop/for-companies-en.png) · [Mobile](./screenshots/mobile/for-companies-en.png) |
| For individuals | [Desktop](./screenshots/desktop/for-individuals.png) · [Mobile](./screenshots/mobile/for-individuals.png) | [Desktop](./screenshots/desktop/for-individuals-en.png) · [Mobile](./screenshots/mobile/for-individuals-en.png) |
| Jobs | [Desktop](./screenshots/desktop/jobs.png) · [Mobile](./screenshots/mobile/jobs.png) | [Desktop](./screenshots/desktop/jobs-en.png) · [Mobile](./screenshots/mobile/jobs-en.png) |
| AI Career Hub | [Desktop](./screenshots/desktop/ai-career-hub.png) · [Mobile](./screenshots/mobile/ai-career-hub.png) | [Desktop](./screenshots/desktop/ai-career-hub-en.png) · [Mobile](./screenshots/mobile/ai-career-hub-en.png) |
| Contact | [Desktop](./screenshots/desktop/contact.png) · [Mobile](./screenshots/mobile/contact.png) | [Desktop](./screenshots/desktop/contact-en.png) · [Mobile](./screenshots/mobile/contact-en.png) |

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## VOCATIO configuration

Copy `.env.example` to `.env.local` and configure the public site/contact values plus the server-only Resend credentials:

- `NEXT_PUBLIC_SITE_URL`: canonical website URL.
- `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_CONTACT_ADDRESS`: public contact details.
- `RESEND_API_KEY`: server-only Resend API key.
- `CONTACT_TO_EMAIL`: destination mailbox for form submissions.
- `CONTACT_FROM_EMAIL`: verified sender address.

The contact route deliberately returns an error when delivery credentials are missing. It never reports success unless Resend accepts the email.

Before publication, Michael Franke must supply the missing legal and contact details in `.env.local` and review the Impressum and Datenschutzerklärung with qualified legal/tax advice.

## Master feature modules

The one-week assignment implementation includes:

- Localized job search and demo vacancy detail pages.
- Candidate application upload validation and server-side email delivery.
- A localized AI Career Hub in clearly labeled demo mode.
- Cover-letter generation, CV demo analysis, career assessment, interview practice and LinkedIn suggestions.
- Appointment request forms with truthful “request received” handling.
- Success-story placeholders that must be replaced by verified, approved content.
- Server-only optional AI API integration through `AI_API_KEY`, `AI_API_URL` and `AI_MODEL`.

No database or paid service is required to demonstrate the public website. Real job applications, appointments and live AI responses require the corresponding environment variables and external providers.

## Gmail SMTP setup

Create `.env.local` and set:

- `SMTP_HOST=smtp.gmail.com`
- `SMTP_PORT=465`
- `SMTP_SECURE=true`
- `SMTP_USER=qasimmahmood289@gmail.com`
- `SMTP_PASS=<Gmail-App-Password>`
- `CONTACT_TO_EMAIL=qasimmahmood289@gmail.com`
- `CONTACT_FROM_EMAIL=qasimmahmood289@gmail.com`

Use a Gmail App Password, not the regular account password. Restart the Next.js server after changing environment variables. The contact, application and appointment routes will report success only after Nodemailer successfully sends the email.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
