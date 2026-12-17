<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Madrasatut Tamkeen project guidance

- Preserve the existing Next.js App Router structure, emerald/warm-white/gold identity, shared components and Bengali-first typography.
- Before changing Next.js APIs or route conventions, read the matching guide from `node_modules/next/dist/docs/` for the installed version.
- Do not present draft organization names as confirmed campus identities. Only publish campuses with `status: 'verified'` and news with `status: 'published'` in `src/lib/site-data.ts`.
- Do not invent institutional statistics, staff, leadership, program offerings, accreditation, contact details, locations, admissions requirements, testimonials, history or news.
- Keep the language selector functional across routes and provide both Bengali and English copy for visible page content and form states.
- Mark illustrative or temporary photos clearly. Do not represent stock or generated photography as a real campus photo.
- Keep admission and contact forms in demo mode until an approved backend, privacy handling and spam controls are connected.
- Keep `CONTENT-VERIFICATION.md` current when facts, imagery, integrations or publishing status change.
