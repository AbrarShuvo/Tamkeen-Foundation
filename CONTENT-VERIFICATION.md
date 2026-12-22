# Content verification and launch checklist

The site publishes the brand, branches and plans confirmed by the owner. Details not yet confirmed are left as `null` and hidden on the live site. Review each item with the institution before changing its status or adding it to public content.

## Missing official details

| Information | Current state | Needed before publication |
| --- | --- | --- |
| Name and brand | Confirmed by the owner (Dec 2026) | Name তামকীন মডেল মাদরাসা / Tamkeen Model Madrasa, parent Tamkeen Foundation, logo and colors from the brand identity sheet. |
| Branches | Two verified branches shown | তালতলা মার্কেট শাখা (Taltola, Khilgaon; the owner's title, Dec 2026; formerly Rajdhani Sawtul Quran Madrasa) and রিয়াজবাগ (formerly Al-Latiful Khabir Cadet Madrasa). Addresses, phone numbers, departments and features come from each branch's 2025 admission posters (shared by the owner, Dec 17 2026); recheck them for 2027. Email and map links still needed. The office phone 01714-205771 is the number on both branches' posters. |
| Departments | Four shown from the homepage design | Confirm which branch runs which department, class names, curriculum and certification. |
| Planned additions | Shown as plans from the owner | Weekly multimedia class, monthly digital/AI and career seminar, monthly English club, talent spotting and competitions. Update wording once they start. |
| Board | Roles only, no names | Add names only with approval. |
| Admission | Steps are general; the academic year is hidden until set | Official year, eligibility, documents, deadlines and fees. |
| Notices | Notices in `src/lib/notice-entries.ts` (each with an optional notice image in `public/notices/`) show together with rows from the office's Google Sheet (`NOTICES_CSV_URL`, optional; a sheet row may also give an `image` path). Optional `branch_bn`/`branch_en` show a branch label. First notice: the Dec 15 2026 year-end holiday and new session notice for the Taltola Market (Khilgaon) branch only, text given by the owner on Dec 19 2026 | Add new notices to the file or the sheet. Notice images follow the owner's letterhead house style (Dec 19 2026): logo and name on white, faint logo watermark, body in one cream box with black text and dark green dates, green footer band; template in the project's tamkeen-notices folder. |
| Contact information | Phone 01714-205771 and office hours 8 AM – 5 PM confirmed; email tamkeen.bd@gmail.com | The closed day, Facebook and YouTube links, and exact Google Maps links for each branch (edit `officeFacts` in `src/lib/brand-content.ts` and `mapUrl` in `src/lib/site-data.ts`). Confirm 01714-205771 is on WhatsApp. |
| Leadership, history, statistics | Not shown | Add only with a source and approval. |

## Photos

- The six photos in `public/photos/` come from the owner and show the Sirat-un-Nabi 2025 programme and turban ceremony. They are real institutional photos, not stock images.
- They show children's faces. Confirm guardians are fine with these appearing on the public site before it goes live.
- Branch pages show department cards instead of a photo until branch photos are supplied.

## External integrations required

- Forms: they email the office Gmail tamkeen.bd@gmail.com through FormSubmit (which receives parents' details on its way to the inbox), with WhatsApp kept as a second button. The first enquiry sends an "Activate Form" email that must be clicked once. A hidden honeypot box stops simple spam bots.
- The site address and base path are filled in by the GitHub Pages workflow. When the domain is added under Settings > Pages, the next run uses it automatically.
- Add official social account URLs and campus map URLs only after verification.
- Structured data should be added after the public domain and factual institution name, address and contact data have been approved. No institutional address or registration claims are encoded now.
- If external photo hosts are approved later, add only those hosts to the Next.js image allowlist. Prefer optimized local assets under `public/` for official photography.

## Data status rules

`src/lib/site-data.ts` is the editable source of public data. Use `draft` while preparing content, `pending_verification` while checking it, `verified` for approved campus/institution records, and `published` for approved news. The public campus and news selectors filter by the publishable statuses; keep pending records out of those arrays.

## Search (SEO), Dec 22 2026
- Canonicals, sitemap and robots now use https://tamkeenmadrasa.com.
- schema.org data added: site-wide WebSite + EducationalOrganization, and a School entry per branch page. It repeats only facts already shown on the site (names, former names, addresses, phones, email, departments). No coordinates, founding year or ratings.
- Page titles and descriptions rewritten around what parents search (madrasa, hifz, Khilgaon, Taltola, Riazbag), using existing content only.
- Second pass, Dec 22 2026, from what Google itself suggests and shows: titles use the spelling parents type (মাদ্রাসা) next to the official name; the Taltola branch carries the owner's title তালতলা মার্কেট শাখা; the Riazbag address says খিলগাঁও (owner's correction); the admission page says 2027 and gives the opening dates from the two Dec 15 notices. Update the admission year and dates each session (`academicYear` in `src/lib/brand-content.ts`, the admission title and the first admission FAQ).
