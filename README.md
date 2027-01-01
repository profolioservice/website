# Profolio

A Next.js 16, TypeScript, Tailwind CSS, and shadcn/ui-style website for a web development and UI/UX studio. It includes server-rendered public pages, concept-only case studies, transparent INR package cards, and an enquiry form that posts to a server-side Resend endpoint.

## Requirements

- Node.js 22 or newer
- pnpm 11.25.0 (pinned in `package.json`)
- A Resend account with a verified sending domain/address for live project enquiries

## Local setup

```bash
corepack enable
pnpm install --frozen-lockfile
cp .env.example .env.local
```

Fill in the environment variables described below, then run:

```bash
pnpm dev
```

The site is available at `http://localhost:3000`. Run `pnpm lint`, `pnpm typecheck`, and `pnpm build` before deployment.

## Environment variables

| Variable | Required for | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production SEO | The real canonical origin, for example `https://your-domain.example`, with no trailing slash. Leave unset until a real public domain exists. It must use HTTPS. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public contact action | The actual public studio email. This is not supplied yet; it is intentionally blank in `.env.example`. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Public WhatsApp action | The actual number in international digits-only format; do not include `+`, spaces, or punctuation. It is intentionally blank in `.env.example`. |
| `RESEND_API_KEY` | Sending enquiries | Server-only secret. Store in `.env.local` or Vercel environment settings; never commit it. |
| `RESEND_FROM_EMAIL` | Sending enquiries | Sender address (or display-name plus address) verified with Resend. |
| `CONTACT_EMAIL` | Enquiry destination | Inbox that should receive project enquiries. Configure to an address authorized by the mail provider. |

The public contact email and server-side `CONTACT_EMAIL` should normally match. No production domain, WhatsApp number, contact email, Resend credentials, or sender address were supplied, so no value is fabricated.

## Enquiry delivery

The contact form validates in the browser and again in `POST /api/inquiry`. The server rejects invalid, oversized, cross-origin, and honeypot submissions. It sends to Resend using `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_EMAIL`. The form reports success only after Resend returns a successful response. Until all three server-side values are configured, the endpoint returns a clear `503` error and the form reports that no message was sent. A successful API response indicates that Resend accepted the message for delivery; configure and monitor the verified destination/provider to confirm inbox delivery.

To test locally, use a valid Resend key, a verified sender, and an authorized recipient. Do not test with live customer information. The site does not store enquiries in an application database. The email provider may process or retain delivery data under its own terms. The Privacy and Terms pages are clearly marked as draft templates; complete their bracketed legal/business details and have them reviewed before public launch.

## Vercel deployment

1. Push the project to a Git provider available to your Vercel account, then import that repository into Vercel.
2. Use the project root as the Root Directory. Vercel should detect Next.js. Use the standard `pnpm install --frozen-lockfile` install and `pnpm build` build commands; output is managed by Next.js.
3. Add the six environment variables above to the appropriate Vercel environments. Add server-only mail credentials only to server environments. Set the actual production domain in `NEXT_PUBLIC_SITE_URL` and assign that same domain to the project before publishing.
4. Verify that the custom domain is active, the Resend sender domain/address is verified, and the destination inbox is correct. Send a real test enquiry using your own test details and confirm that Resend accepts it.
5. Replace any remaining bracketed business/legal placeholders and review the final Privacy and Terms copy before launch.

Do not commit `.env.local`, production credentials, or private customer details. The included `.env.example` contains blank configuration placeholders only.
