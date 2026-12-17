/**
 * Ways parents reach the office. Fill these in as the madrasa confirms them.
 */

/** Office mobile on both branches' 2025 posters, in international form for WhatsApp. */
export const officeWhatsApp = '8801714205771';

/**
 * Web3Forms access key, created with the office Gmail at web3forms.com. The key only lets the
 * site send mail to that inbox, so it is safe to keep in the code. Empty means the form sends
 * the enquiry through WhatsApp instead.
 */
export const formAccessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';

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
