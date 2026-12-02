# Maple Green Energy website

The marketing site for [maplegreenenergy.com](https://maplegreenenergy.com), rebuilt from WordPress/Elementor in Next.js. Built and maintained by [Impeccable Technology Solutions Inc](https://itsinc.ca/).

## Stack

- Next.js 16 (App Router, Cache Components). Every page is prerendered as static HTML.
- TypeScript and Tailwind CSS 4
- Fonts: Montserrat (headings) and Heebo (body), self-hosted via Fontsource
- Contact form: a Next.js route handler. Emails info@maplegreenenergy.com from `email@maplegreenenergy.com` (same settings as the old WordPress form), sending through the existing mailbox over SMTP or through [Resend](https://resend.com)
- Hosting: Vercel

## Local development

```bash
npm install
cp .env.example .env.local   # add SMTP_PASS (or RESEND_API_KEY) to test the contact form
npm run dev                  # http://localhost:3000
npm run build                # production build
npm run lint
```

## Editing content (yearly updates)

All text lives in `src/content/`, separate from the layout code:

| File | What it holds |
| --- | --- |
| `src/content/site.ts` | Navigation, contact email, office addresses, social links, footer text |
| `src/content/home.ts` | Homepage copy |
| `src/content/pages.ts` | About, Hydrogen, Technology, Benefits article, News and Resources, FAQ, Contact |

Images are in `public/images/`. Replace a file with one of the same name to swap an image, or update the path in the page.

Push to `main` and Vercel deploys automatically. Every other branch or pull request gets its own preview URL.

## Pages

| URL | File |
| --- | --- |
| `/` | `src/app/page.tsx` |
| `/about/` | `src/app/about/page.tsx` |
| `/technology/` | `src/app/technology/page.tsx` |
| `/hydrogen/` | `src/app/hydrogen/page.tsx` |
| `/benefits-of-hydrogen-vehicles-over-battery/` | `src/app/benefits-of-hydrogen-vehicles-over-battery/page.tsx` |
| `/news-and-resources/` | `src/app/news-and-resources/page.tsx` |
| `/faq/` | `src/app/faq/page.tsx` |
| `/contact/` | `src/app/contact/page.tsx` |

URLs match the old WordPress site (with trailing slashes). Old URLs that no longer exist (`/services/`, `/hello-world/`, `/test-post/`, media attachment pages) are redirected in `next.config.ts`.

## Deploying on Vercel

1. Import this repository in Vercel. The framework (Next.js) is detected automatically.
2. Add the contact form environment variables from `.env.example`. Simplest: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` (email@maplegreenenergy.com) and `SMTP_PASS` for the existing mailbox, which needs no DNS changes.
3. Alternatively use Resend: set `RESEND_API_KEY` and verify the domain in Resend (adds sending-only DNS records; email MX records are untouched).
4. In Vercel > Project > Settings > Domains, add `maplegreenenergy.com` and `www.maplegreenenergy.com`.
5. At the DNS provider, point the apex `A` record and the `www` `CNAME` to the values Vercel shows. **Do not change the MX or other email records.**

## SEO

- Per-page titles, descriptions and canonical URLs
- `sitemap.xml` and `robots.txt` generated from `src/app/sitemap.ts` and `src/app/robots.ts`
- FAQPage structured data on `/faq/`, Organization structured data on `/contact/`
