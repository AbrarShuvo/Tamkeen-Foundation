# Tamkeen Model Madrasa (তামকীন মডেল মাদরাসা)

A Bengali-first, bilingual institutional website built with Next.js App Router, React, TypeScript and Tailwind CSS. The emerald, warm-white and gold design is shared across the homepage and public routes. Institutional details that are not approved remain visibly marked as pending.

## Requirements

- Node.js 20 or newer
- npm

## Install and run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The development server uses Next.js with Turbopack.

## Production build

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production deployment | Public origin such as `https://your-approved-domain.example`; used for canonical URLs, Open Graph URLs, robots sitemap reference and sitemap entries. Do not deploy with an example or localhost value. |

Without this variable, canonical URLs are omitted. The development sitemap uses `http://localhost:3000`; a production sitemap is empty until a public origin is configured.

## Content and forms

Editable institutional records and their verification statuses are in `src/lib/site-data.ts`. Public campus profiles are limited to records with `status: 'verified'`; news pages are limited to `status: 'published'`. The two organization names on the campus directory are draft candidates only. Their relationship to the new campus network is still unconfirmed.

Admission and contact forms currently validate in the browser in demo mode. They do not transmit or store submissions. A secure backend or approved email service, spam controls, privacy notice and operational error handling are needed before accepting real inquiries.

See [CONTENT-VERIFICATION.md](CONTENT-VERIFICATION.md) for all pending details, temporary imagery and integration requirements.

## Main routes

- `/` — homepage
- `/about` — institutional profile
- `/programs` — educational aims and potential program areas
- `/campuses` — verified campus directory and pending organization names
- `/campuses/[slug]` — detail template for verified campus records
- `/admission` — general guidance and demo inquiry form
- `/news` — approved news listing, search and category filters
- `/news/[slug]` — published article template
- `/foundation` — parent organization profile
- `/contact` — pending contact details and demo form
- `/sitemap.xml` and `/robots.txt` — crawler metadata

## Project checks

`npm run lint` runs ESLint. `npx tsc --noEmit` runs the TypeScript check. `npm run build` creates the production build.
