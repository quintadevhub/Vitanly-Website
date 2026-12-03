# VITANLY

**Life, Well Nourished.**

VITANLY is a personalised nutrition startup. We create diet plans around each
person's goals, food preferences and daily routine (weight loss, healthy weight
gain or a healthier lifestyle) using home-based food rather than crash diets or
supplements.

Founded by [Arshad Ashrafi](https://quintadev.in/team/arshad-ashrafi) with
co-founder Shivam Chandra. VITANLY is a [QuintaDev](https://quintadev.in/) venture.

- Website: https://vitanly.in
- Email: info@vitanly.in
- WhatsApp: +91 97926 42193

## Tech stack

- React, TypeScript and Vite, styled with Tailwind CSS and animated with Framer Motion
- Supabase for accounts, health assessments, plans and the admin dashboard
- A Google Apps Script web app ([google-apps-script/enquiries.gs](google-apps-script/enquiries.gs))
  that saves "Get My Diet Plan" enquiries to a Google Sheet and emails the team
- Hosted on Vercel; `main` deploys to production

## Run locally

Requires Node 24 (see `engines` in `package.json`).

```bash
npm ci
npm run dev
```

Create a `.env.local` file (never commit it) with:

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_PUBLISHABLE_KEY=...
VITE_GOOGLE_SHEET_URL=...   # the Apps Script web app URL, ending in /exec
```

## Editing offers, plans and social links

- **Christmas sale** (prices, end date, wording): `src/lib/christmasSale.ts`. Everything sale-related hides itself after the end date.
- **Plan names, descriptions and services**: `src/lib/plans.ts`. Base prices come from the `diet_packages` table in Supabase.
- **WhatsApp, Instagram and Facebook links**: `src/components/SocialIcons.tsx`.

## Build

```bash
npm run lint
npm run build
```

`npm run build` type-checks, builds with Vite, then runs
[scripts/build-pages.mjs](scripts/build-pages.mjs). That script gives every page
its own HTML file (title, description, canonical link and social preview tags)
and writes `sitemap.xml` and `robots.txt`.

The site address used in those files is `https://vitanly.in`. To use another
address, set the `SITE_URL` environment variable when building.

When you add a route to `src/App.tsx`, add it to the `pages` list in
`scripts/build-pages.mjs` as well, otherwise the build stops with a message
naming the missing route.
