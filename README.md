# LE Electrical

A conversion-focused Next.js landing page for an electrical company, with a free quote form.

## Run locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and add a Resend API key plus the company inbox. The form posts to `/api/quote` and emails each request. The API route is intentionally isolated so a Supabase insert can be added later without changing the form UI.

Replace the placeholder company name, phone number, and service area in `app/page.tsx` before launch.
