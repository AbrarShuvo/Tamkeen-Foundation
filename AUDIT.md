# Madrasatut Tamkeen Website Audit

**Audit date:** 25 November 2026  
**Scope:** All tracked and untracked application source under `src/`, root configuration, package metadata, and the assets in `public/`.

## What this repo does

This is a public-facing Madrasatut Tamkeen school website. The current app is one long landing page with eight content sections, navigation, a footer, and a Bengali/English toggle. I assumed a small public audience of prospective families and students, where admission details and contact information need to work reliably.

## Review limits and checks

- I read every page and component in `src/`, plus `package.json`, `next.config.ts`, `tailwind.config.ts`, `tsconfig.json`, `eslint.config.mjs`, and `README.md`.
- I inspected the rendered page at `http://localhost:3001/` in the browser at **1105×840**. I checked Bengali and English states, the hero, about section, and campus cards, and compared the layout with the screenshot supplied in chat.
- I could not emulate a phone-width viewport in this browser session. Mobile findings below are based on the responsive classes in source, not a real phone-size render.
- In the rendered page, **10 of 17 images had `naturalWidth === 0`**, including all three campus card images. The header measured 1123px of content inside a 1097px nav at this viewport, and the admission CTA visibly clipped at the right edge.
- `tsc --noEmit` fails with **18 TypeScript errors**, mostly in `src/lib/translations.ts`.
- ESLint reported **1 error and 8 warnings**: `no-explicit-any`, six raw `<img>` warnings, and two unused imports. The lint process did not exit normally after printing its results.
- I did not run a production build, tests, screen-reader checks, or a mobile browser test. No test files or test script are present in the project inventory.
- The worktree already had changes in `package.json`, `package-lock.json`, app files, and untracked source/config files before this audit. Those changes were left untouched; this audit adds only `AUDIT.md`.

## Current project structure

```text
.
├── public/                       Default Next/Vercel SVGs and favicon; no school photography
├── src/
│   ├── app/
│   │   ├── page.tsx              Single-page composition and language state
│   │   ├── layout.tsx            Root layout, fonts, and metadata
│   │   ├── globals.css           Tailwind import and custom global styles
│   │   ├── fonts.ts              Inter, Noto Sans Bengali, Noto Naskh Arabic
│   │   └── design-tokens.ts      Brand color, spacing, radius, shadow, and type values
│   ├── components/               Navigation, footer, and eight content sections
│   └── lib/translations.ts       Bengali/English copy and lookup helper
├── package.json / package-lock.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── eslint.config.mjs
└── README.md                     Unmodified create-next-app starter text
```

There are no other route folders, API handlers, content/data files, backend integrations, or tests in the project inventory.

## Technologies and current features

- Next.js **16.4.6** App Router, React/React DOM **19.3.0**, and TypeScript.
- Tailwind CSS **4.3.3** with the Turbopack Tailwind loader; custom CSS provides gradients, glass effects, animations, and scroll styling.
- `lucide-react` for icons. `framer-motion` is listed as a dependency but is not imported by the source reviewed.
- `next/font/google` definitions for Inter, Noto Sans Bengali, and Noto Naskh Arabic.
- A single homepage with sections for hero, about, programs, campuses, student life, admission, news, foundation, and footer; anchor navigation; a responsive menu; language toggle; phone/email links; and a newsletter form UI.
- Most section copy, statistics, dates, image URLs, and contact details are hard-coded in components or the translation object. There is no CMS or server data flow.

## Findings

### Must fix

1. **The project currently fails TypeScript validation** — **P0** (`src/lib/translations.ts:69-112, 225-258, 341-374`)
   - **What this is:** The translation interface and both language objects define `admission` and `news` more than once, and several objects have keys that do not match the declared type.
   - **Problem:** `tsc --noEmit` reports 17 errors, including duplicate identifiers/properties, missing English campus fields, and unknown `social` and `section_news` keys. A type-checked production build is likely blocked until these are corrected.
   - **Fix:** Define each translation section once, include every key used by components in the shared type, and make both language objects satisfy that shape.
   - **If we skip it:** The app remains unbuildable under the project's own TypeScript settings, and new localization mistakes stay easy to introduce.

2. **Program and student-life descriptions render blank** — **P1** (`src/components/Programs.tsx:8-29, 96`; `src/components/StudentLife.tsx:8-46, 101`; `src/lib/translations.ts:367-374`)
   - **What this is:** Each card stores its description as literal Bengali text, then passes it to `getTranslation()` as if it were a dotted translation key.
   - **Problem:** The helper searches for that full sentence as an object property and returns an empty string. The program cards and all six student-life cards therefore have no descriptions in either language; one activity also requests the missing key `campuses.campuses`.
   - **Fix:** Store card copy as `{ bn, en }` content or store actual translation keys and add both languages for every card.
   - **If we skip it:** Two major sections lose the information families need to understand the programs and student experience.

3. **Admission and contact actions are mostly non-functional** — **P1** (`src/components/Admission.tsx:102-107, 137-141`; `src/components/Campuses.tsx:97-104`; `src/components/News.tsx:105, 119, 137-150`; `src/components/Foundation.tsx:147`; `src/components/Footer.tsx:154-216`)
   - **What this is:** Many calls to action are `<button>` elements without handlers or links, while social, privacy, and terms anchors point to `#`.
   - **Problem:** “Apply,” “Contact,” “View Campus,” “Learn More,” “Read More,” newsletter subscribe, directions, and foundation contact do not take the visitor to a working destination; the footer map stays a “Map loading...” placeholder. Only the phone/email links and section anchors have destinations.
   - **Fix:** Connect each control to a real form, page, phone, map, or external profile, or render it as non-interactive text until that destination exists.
   - **If we skip it:** Prospective families can reach the admission section but cannot complete the next step, and controls promise actions that never happen.

4. **Contact details and institutional claims look like placeholders** — **P1** (`src/components/Footer.tsx:124-132`; `src/components/Admission.tsx:128-130`; `src/components/Campuses.tsx:124-128`; `src/components/Foundation.tsx:104-107`; `src/components/StudentLife.tsx:117-134`)
   - **What this is:** The page publishes `01700-000000`, `info@madrasatuttamkeen.edu.bd`, 1,000+ students, 50+ staff, a non-profit-status claim, and unattributed testimonial quotes.
   - **Problem:** These appear to be sample values and are presented as facts; the phone link repeats the same placeholder number. If any are not verified and owned by the school, visitors may be misdirected and trust in the institution may suffer.
   - **Fix:** Verify each public claim and contact channel with the institution, replace samples with approved information, and identify or remove unattributed testimonials.
   - **If we skip it:** Families may call or email the wrong destination, and unsupported claims can damage credibility.

### Should fix

5. **English mode is incomplete and the document language never changes** — **P1** (`src/app/layout.tsx:20`; `src/app/page.tsx:15-25`; `src/components/Campuses.tsx:8-31, 79-87, 126-128`; `src/components/News.tsx:8-31`; `src/lib/translations.ts:258-375`)
   - **What this is:** The toggle changes component state, but the root `<html>` stays `lang="bn"`; several campus descriptions/names, campus statistics, news dates/categories, admission payment labels, and other text are Bengali literals.
   - **Problem:** English visitors see a mixed-language page, and assistive technology/search tools continue to treat it as Bengali. The English translation object also lacks campus names and statistics required by the interface.
   - **Fix:** Complete and type-check both locales, move all visible copy to locale data, and keep the document `lang` synchronized with the selected language.
   - **If we skip it:** The toggle provides only a partial translation and screen readers may pronounce English passages using Bengali language rules.

6. **Tailwind classes assembled from variables may not produce styles** — **P1** (`src/components/About.tsx:113`; `src/components/Foundation.tsx:74`; `src/components/Hero.tsx:132`; `src/components/Programs.tsx:66`; `src/app/globals.css:1`; `tailwind.config.ts:1-29`)
   - **What this is:** Several utility names are assembled at runtime (`from-${pillar.color}-500`), and other classes use tokens absent from the active CSS setup (`bg-accent/10`, `hover:shadow-3xl`).
   - **Problem:** Tailwind scans source for complete class names, so the dynamic gradient classes are not reliably emitted; `accent` is not defined in the Tailwind theme, and the project does not explicitly load its legacy JS config with Tailwind 4's `@config` directive. Icon backgrounds and decorative effects can silently disappear.
   - **Fix:** Use complete static class strings or inline CSS variables for color variants; define any custom color/shadow in the Tailwind 4 CSS theme (or explicitly load the config if that is intended).
   - **If we skip it:** Some cards render without their intended color treatments, and styles can vary unexpectedly between dev and production.

7. **Remote stock images are fragile and slow, and one URL is malformed** — **P1** (`src/components/Hero.tsx:100-105`; `src/components/Programs.tsx:27, 71`; `src/components/Campuses.tsx:23, 63`; all image cards in `src/components/News.tsx`, `StudentLife.tsx`, and `Foundation.tsx`)
   - **What this is:** Seventeen images load directly from Unsplash using raw `<img>` elements; only the hero explicitly requests eager loading, and no image has intrinsic dimensions in markup.
   - **Problem:** The browser must fetch third-party assets without Next image sizing/format optimization or declared dimensions, which increases bandwidth and layout-shift risk. In the live page, 10 of 17 images failed to load, including every campus card and the third program image; the program URL `photo-1523050854058/6965ed25c7f5` contains a slash inside the photo identifier. The generic school photos also do not establish that these are Tamkeen campuses or students.
   - **Fix:** Use approved school photography, validate each source URL, and serve responsive images with dimensions and suitable priority/lazy-loading behavior.
   - **If we skip it:** Images may fail or shift the layout, the first screen can be slower, and visitors may mistake stock imagery for real campus photographs.

8. **The desktop header overflows, and mobile menu behavior still needs a device pass** — **P1** (`src/components/Navigation.tsx:20-38, 99-130`; `src/components/StudentLife.tsx:51`; `src/app/page.tsx:20`)
   - **What this is:** The fixed navigation links to the main sections, but student life (`id="studentlife"`) has no navigation link; the mobile menu overlays content and has no `aria-expanded`/`aria-controls` state or scroll lock.
   - **Problem:** At 1105px, nav content overflows its 1097px width and the admission CTA clips at the right edge. Visitors also cannot jump directly to student life from the header, and on short mobile screens the open menu can extend beyond the viewport while the page behind it remains scrollable.
   - **Fix:** Let the desktop links wrap, shrink, or switch to the mobile menu at a wider breakpoint; add a student-life link if it belongs in the primary information architecture; expose menu state to assistive technology; then verify menu height and focus order on actual phones.
   - **If we skip it:** The primary admission action is partially hidden on some desktop widths, and mobile navigation may be awkward or inaccessible for keyboard and screen-reader users.

9. **Page structure and accessibility semantics need cleanup** — **P2** (`src/components/Navigation.tsx:53`; `src/components/Footer.tsx:50`; `src/components/Hero.tsx:40`; `src/components/News.tsx:137-150`; `src/app/globals.css:57-78`)
   - **What this is:** The navigation logo and footer logo are both marked as `<h1>` in addition to the hero heading; the newsletter input has no programmatic label; animated elements do not honor reduced-motion preferences.
   - **Problem:** Heading navigation has multiple top-level headings, the email field relies on placeholder text that disappears while typing, and continuous/entrance animations can be uncomfortable for users who request reduced motion.
   - **Fix:** Use a non-heading element for repeated logos, add a visible or visually hidden form label and submission feedback, and disable or shorten animations under `prefers-reduced-motion`.
   - **If we skip it:** Screen-reader navigation and form use are less clear, while some users cannot reduce motion.

10. **The page is much longer and visually different from the supplied reference** — **P2** (`src/app/globals.css`; `src/app/page.tsx`; all files in `src/components/`)
   - **What this is:** The rendered page uses an emerald/cream palette, Bengali typography, generous spacing, rounded cards, gradients, floating decoration, and repeated entrance animations.
   - **Problem:** At 1105×840 the document is 11,612px tall. Compared with the supplied screenshot, the live hero uses a lecture-room photo instead of a campus building; the about section repeats the hero headline and spends a full screen on vision/mission instead of presenting the compact six-feature strip; and the campus cards sit below a large dark-green programs block. The repeated card/gradient treatment and emerald/amber/blue/rose/yellow/purple accents make it feel more like a template than the calmer emerald/gold reference.
   - **Fix:** If the supplied screenshot is the intended direction, align the section order and density with it: hero, six concise features, campus cards, then a compact admission/statistics panel. Keep the additional programs, student-life, news, and foundation content, but shorten it or move it to dedicated pages. Prioritize approved campus/student photography and use the reference's gold as a restrained accent.
   - **If we skip it:** The delivered page will continue to differ substantially from the attached design, and visitors must scroll through a very long page to reach campus and admission information.

11. **SEO metadata and share previews are incomplete** — **P2** (`src/app/layout.tsx:5-11`; project route structure)
   - **What this is:** The root has a title, description, and keywords, but there are no route-specific pages or visible Open Graph/Twitter preview metadata, sitemap, or robots file in the project inventory.
   - **Problem:** The school, programs, campuses, and news all share one URL and one search description; shared links have no configured preview image/title. A single-page structure also prevents useful per-campus and per-news search results.
   - **Fix:** Add accurate share metadata and crawl files for the current page, then give important programs/campuses/news real routes if the school needs those pages discoverable in search.
   - **If we skip it:** Search and social previews remain generic, and deep links to specific school information are unavailable.

12. **The client bundle and project configuration carry avoidable weight** — **P2** (`src/app/page.tsx:1-25`; `src/components/*.tsx`; `src/app/globals.css:153-160`; `package.json`; `tailwind.config.ts`)
   - **What this is:** `page.tsx` is a client component and every section is also marked client-side, although most content is static; custom CSS includes a reveal-on-scroll class with no use or observer in source; `framer-motion` is declared but unused.
   - **Problem:** This sends more client JavaScript and hydration work than the language switcher and scroll state require. The legacy Tailwind config and unused dependency/style add maintenance surface without a visible feature.
   - **Fix:** Keep language/navigation state in the smallest interactive shell and render static sections as server components; remove unused code/dependencies or wire them to a real feature, and use Tailwind 4's intended theme configuration.
   - **If we skip it:** Mobile devices download and hydrate code for static content, and future changes have extra configuration to maintain.

## Priority order

1. **P0:** Resolve the TypeScript errors so the app can type-check and deploy.
2. **P1:** Fix blank card descriptions, working admission/contact/newsletter actions, verified contact/trust content, complete localization, Tailwind utility generation, and image reliability.
3. **P2:** Improve mobile menu accessibility, document semantics/forms/motion, visual differentiation and spacing, SEO depth, and client-bundle/config cleanup.

## Verdict

**Not ready for production as currently written:** TypeScript fails, core content disappears in two sections, and key admission/contact controls do not work. Fix those P0/P1 items first, then review the rendered page at desktop and mobile sizes before launch.

## Not checked

Rendered desktop/mobile appearance, actual external image responses, browser console errors, contrast measurements, keyboard and screen-reader behavior, production build/deploy behavior, runtime performance metrics, real contact ownership, and the accuracy of the institution's claims. The UI/UX observations are based on source review because no accessible running instance was available.
