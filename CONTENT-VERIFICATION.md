# Content verification and launch checklist

The site publishes the brand, branches and plans confirmed by the owner, with bracketed placeholders for anything not yet confirmed. Review each item with the institution before changing its status or adding it to public content.

## Missing official details

| Information | Current state | Needed before publication |
| --- | --- | --- |
| Name and brand | Confirmed by the owner (Dec 2026) | Name তামকীন মডেল মাদরাসা / Tamkeen Model Madrasa, parent Tamkeen Foundation, logo and colors from the brand identity sheet. |
| Branches | Two verified branches shown | খিলগাঁও (Taltola, Khilgaon; formerly Rajdhani Sawtul Quran Madrasa) and রিয়াজবাগ (formerly Al-Latiful Khabir Cadet Madrasa). Addresses, phone numbers, departments and features come from each branch's 2025 admission posters (shared by the owner, Dec 17 2026); recheck them for 2027. Email and map links still needed. The office phone 01714-205771 is the number on both branches' posters. |
| Departments | Four shown from the homepage design | Confirm which branch runs which department, class names, curriculum and certification. |
| Planned additions | Shown as plans from the owner | Weekly multimedia class, monthly digital/AI and career seminar, monthly English club, talent spotting and competitions. Update wording once they start. |
| Board | Roles only, no names | Add names only with approval. |
| Admission | Steps are general; academic year is a placeholder | Official year, eligibility, documents, deadlines and fees. |
| Notices | Three sample rows on the homepage, clearly marked as placeholders; none published | Approved notices with date and bilingual copy. |
| Contact information | All values are bracketed placeholders like [মোবাইল] | Approved phone, email, office hours, addresses and social links (edit `officeFacts` in `src/lib/brand-content.ts`). |
| Leadership, history, statistics | Not shown | Add only with a source and approval. |

## Photos

- The six photos in `public/photos/` come from the owner and show the Sirat-un-Nabi 2025 programme and turban ceremony. They are real institutional photos, not stock images.
- They show children's faces. Confirm guardians are fine with these appearing on the public site before it goes live.
- Branch pages show department cards instead of a photo until branch photos are supplied.

## External integrations required

- Admission and contact forms need an approved backend or email provider, privacy and data-retention rules, access controls, delivery and failure handling, and spam protection before real submissions are enabled. Current forms only validate locally in demo mode; they do not send or store entered values.
- Configure `NEXT_PUBLIC_SITE_URL` to the institution’s approved public domain before deployment. Until then, canonical URLs are omitted and the production sitemap is empty.
- Add official social account URLs and campus map URLs only after verification.
- Structured data should be added after the public domain and factual institution name, address and contact data have been approved. No institutional address or registration claims are encoded now.
- If external photo hosts are approved later, add only those hosts to the Next.js image allowlist. Prefer optimized local assets under `public/` for official photography.

## Data status rules

`src/lib/site-data.ts` is the editable source of public data. Use `draft` while preparing content, `pending_verification` while checking it, `verified` for approved campus/institution records, and `published` for approved news. The public campus and news selectors filter by the publishable statuses; keep pending records out of those arrays.
