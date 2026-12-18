/**
 * Ways parents reach the office. Fill these in as the madrasa confirms them.
 */

/** Office mobile on both branches' 2025 posters, in international form for WhatsApp. */
export const officeWhatsApp = '8801714205771';

/** Main office email, given by the owner on Dec 18 2026. */
export const officeEmail = 'tamkeen.bd@gmail.com';

/**
 * The admission and contact forms email the office through FormSubmit (formsubmit.co).
 * The first enquiry sends an "Activate Form" mail to the office Gmail; mail arrives after
 * that link is clicked once. Empty means the form sends the enquiry through WhatsApp instead.
 */
export const formEndpoint = officeEmail ? `https://formsubmit.co/ajax/${officeEmail}` : '';

/**
 * Notice board: a Google Sheet published as CSV (File > Share > Publish to web > CSV).
 * Columns: date (YYYY-MM-DD), title_bn, details_bn, title_en, details_en.
 */
export const noticesCsvUrl = process.env.NEXT_PUBLIC_NOTICES_CSV_URL ?? '';

export const telLink = (phone: string) => `tel:+88${phone.replace(/\D/g, '')}`;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${officeWhatsApp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const mapLink = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
