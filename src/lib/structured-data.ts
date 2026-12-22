import { absoluteUrl, siteUrl } from '@/lib/base-path';
import { officeEmail } from '@/lib/contact-settings';
import type { CampusProfile } from '@/lib/site-data';
import { publicCampuses } from '@/lib/site-data';

/**
 * schema.org data for search engines. Only facts already shown on the site go here,
 * so Google's reading of the page matches what parents see.
 */

const orgId = () => absoluteUrl('/#organization');
const campusId = (slug: string) => absoluteUrl(`/campuses/${slug}#school`);
const intlPhone = (phone: string) => `+88${phone.replace(/\D/g, '')}`;

/** Postal details per branch, in English, matching the addresses in site-data. */
const campusAddress: Record<string, { streetAddress: string; addressLocality: string; postalCode?: string }> = {
  khilgaon: { streetAddress: 'House Jha-29, Block A, Taltola', addressLocality: 'Khilgaon', postalCode: '1219' },
  riazbag: { streetAddress: '139/4/A, next to Riazbag Jame Masjid, Riazbag', addressLocality: 'Khilgaon' },
};

export function campusSchema(campus: CampusProfile) {
  if (!siteUrl) return null;
  const address = campusAddress[campus.slug];
  return {
    '@context': 'https://schema.org',
    '@type': 'School',
    '@id': campusId(campus.slug),
    name: `Tamkeen Model Madrasa, ${campus.nameEn}`,
    alternateName: [`তামকীন মডেল মাদরাসা, ${campus.name}`, campus.formerName, campus.formerNameEn].filter(Boolean),
    url: absoluteUrl(`/campuses/${campus.slug}`),
    image: absoluteUrl('/photos/pagri-ceremony-stage.jpg'),
    logo: absoluteUrl('/brand/mark-word.png'),
    telephone: campus.phones.map(intlPhone),
    email: campus.email ?? officeEmail,
    ...(address
      ? {
          address: {
            '@type': 'PostalAddress',
            ...address,
            addressRegion: 'Dhaka',
            addressCountry: 'BD',
          },
        }
      : {}),
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(campus.mapQuery)}`,
    knowsAbout: campus.departments.map((item) => item.en),
    parentOrganization: { '@id': orgId() },
  };
}

export function siteSchema() {
  if (!siteUrl) return null;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': absoluteUrl('/#website'),
        url: absoluteUrl('/'),
        name: 'Tamkeen Model Madrasa',
        alternateName: ['তামকীন মডেল মাদরাসা', 'Tamkeen Madrasa'],
        inLanguage: ['bn', 'en'],
        publisher: { '@id': orgId() },
      },
      {
        '@type': 'EducationalOrganization',
        '@id': orgId(),
        name: 'Tamkeen Model Madrasa',
        alternateName: ['তামকীন মডেল মাদরাসা', 'Tamkeen Madrasa'],
        url: absoluteUrl('/'),
        logo: absoluteUrl('/brand/mark-word.png'),
        image: absoluteUrl('/photos/pagri-ceremony-stage.jpg'),
        email: officeEmail,
        telephone: intlPhone('01714-205771'),
        areaServed: { '@type': 'City', name: 'Dhaka' },
        parentOrganization: { '@type': 'Organization', name: 'Tamkeen Foundation', alternateName: 'তামকীন ফাউন্ডেশন', url: absoluteUrl('/foundation') },
        subOrganization: publicCampuses.map((campus) => ({ '@id': campusId(campus.slug) })),
      },
    ],
  };
}
