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
npm run build   # writes the static site to out/
```

The site is a static export (`output: 'export'`), so any static host can serve the `out` folder.

## Publishing on GitHub Pages

`.github/workflows/deploy-pages.yml` builds and publishes the site on every push to `main`. GitHub Pages must be set to **Source: GitHub Actions** (Settings > Pages). The workflow fills in the base path and the site address itself, so the same setup works on `abrarshuvo.github.io/Tamkeen-Foundation` and, later, on the madrasa's own domain once it is added under Settings > Pages > Custom domain.

## Settings (Settings > Secrets and variables > Actions > Variables)

| Variable | Purpose |
| --- | --- |
| `NOTICES_CSV_URL` | The notice board's Google Sheet, published as CSV (File > Share > Publish to web > CSV). Columns: `date` (YYYY-MM-DD), `title_bn`, `details_bn`, `title_en`, `details_en`. The site reads it in the visitor's browser, so new rows show without a rebuild. Optional columns: `image` (a notice picture in `public/`) and `branch_bn`/`branch_en` (a label for a notice meant for one branch). Notices can also be added in `src/lib/notice-entries.ts`; both lists show together. |

After changing a variable, run the workflow again (Actions > Publish website > Run workflow).

For local work the same values go in `.env.local` as `NEXT_PUBLIC_NOTICES_CSV_URL`, and optionally `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_BASE_PATH`.

## Content

Branch details are in `src/lib/site-data.ts`; office facts, departments and the bilingual home page text are in `src/lib/brand-content.ts`; phone, WhatsApp and the two keys above are wired in `src/lib/contact-settings.ts`. A fact left as `null` is hidden on the site until it is filled in.

See [CONTENT-VERIFICATION.md](CONTENT-VERIFICATION.md) for details still to confirm.

## Main routes

- `/` home
- `/about`, `/programs`, `/foundation`
- `/campuses` and `/campuses/khilgaon`, `/campuses/riazbag`
- `/admission` with the admission enquiry form
- `/news` notice board
- `/contact` with branch call, WhatsApp and map buttons, and the contact form
- `/sitemap.xml` and `/robots.txt`

## Project checks

`npm run lint` runs ESLint. `npx tsc --noEmit` runs the TypeScript check. `npm run build` creates the production build.

The admission and contact forms email the office Gmail (`officeEmail` in `src/lib/contact-settings.ts`) through FormSubmit. The first enquiry sends an "Activate Form" email to that inbox; enquiries arrive once its link is clicked. WhatsApp stays as a second button.
