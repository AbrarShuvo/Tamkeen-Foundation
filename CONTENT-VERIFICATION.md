# Content verification and launch checklist

The site deliberately publishes only the institutional identity and mission supplied in the project brief. Review each item with the institution before changing its status or adding it to public content.

## Missing official details

| Information | Current state | Needed before publication |
| --- | --- | --- |
| Campus network identity and rebranding | Pending verification | Confirm whether the two named institutions are part of Madrasatut Tamkeen, whether they are merging, and the approved master brand and campus names. |
| Campus records | No public campus profiles | Confirm each campus name, city, area, full address, description, facilities, programs, phone, email and map URL. Add only after approval. |
| Leadership | Role placeholders only | Approved names, titles, qualifications and photographs for founder, governing body, principal and academic leadership. |
| Institutional history | Timeline placeholder | Confirmed dates and events with supporting source or approval. |
| Statistics | All values shown as pending | Verified year founded, campus count, student count and teacher/staff count, with an “as of” date and source. |
| Education programs | All categories are potential only | Confirm offered programs, class names, curriculum, board, certification, examination system, duration, teaching methods and assessment. |
| Admission | General guidance only | Official process, eligibility, required documents, deadlines, fees, seat availability, selection and confirmation steps, and campus-specific details. |
| News and events | No articles are published | Approved article title, category, date, author when known, bilingual copy and image rights. |
| Foundation | Parent relationship and broad aim supplied; legal information pending | Approved governance, registration and legal status, initiatives, objectives and leadership. Do not add donation/payment claims without an approved system. |
| Contact information | All values pending | Approved phone, email, office and campus addresses, map links and official social accounts. |
| Brand assets | Text based Arabic mark remains | Supply approved logo files, usage rules, favicon and social sharing artwork if available. |

## Temporary imagery and placeholders

- Homepage hero uses a representative Unsplash classroom image. The visible caption states that it is not an institutional photo. Replace it with approved school photography when supplied.
- Campus directory displays a labeled photo placeholder; no campus photographs are available in the project.
- Draft organization cards use the same labeled placeholder and are not represented as confirmed campuses.
- Program and news templates use labeled placeholders unless an approved image is added.
- Leadership names, history events, campus details, statistics, admission requirements, contact information, news and foundation governance have pending-state messaging rather than invented values.
- No testimonials, campus counts, student counts, teacher counts, addresses, phone numbers, social URLs, deadlines or fees are published in the new public route content.

## Unverified names supplied in the brief

These appear only as draft organization candidates on `/campuses`:

- রাজধানী সাওতুল কুরআন মাদ্রাসা — Rajdhani Sawtul Quran Madrasa
- আল লাতীফুল খাবীর ক্যাডেট মাদ্রাসা — Al Latiful Khabir Cadet Madrasa

Their final rebranding, merger status, relationship to the new master brand and locations remain unconfirmed. They are not campus profile records.

## External integrations required

- Admission and contact forms need an approved backend or email provider, privacy and data-retention rules, access controls, delivery and failure handling, and spam protection before real submissions are enabled. Current forms only validate locally in demo mode; they do not send or store entered values.
- Configure `NEXT_PUBLIC_SITE_URL` to the institution’s approved public domain before deployment. Until then, canonical URLs are omitted and the production sitemap is empty.
- Add official social account URLs and campus map URLs only after verification.
- Structured data should be added after the public domain and factual institution name, address and contact data have been approved. No institutional address or registration claims are encoded now.
- If external photo hosts are approved later, add only those hosts to the Next.js image allowlist. Prefer optimized local assets under `public/` for official photography.

## Data status rules

`src/lib/site-data.ts` is the editable source of public data. Use `draft` while preparing content, `pending_verification` while checking it, `verified` for approved campus/institution records, and `published` for approved news. The public campus and news selectors filter by the publishable statuses; keep pending records out of those arrays.
