export type VerificationStatus = 'draft' | 'pending_verification' | 'verified' | 'published';

export type OrganizationCandidate = {
  slug: string;
  name: string;
  nameEn: string;
  status: VerificationStatus;
};

export type CampusProfile = {
  slug: string;
  name: string;
  nameEn: string;
  formerName: string | null;
  formerNameEn: string | null;
  city: string | null;
  cityEn: string | null;
  area: string | null;
  areaEn: string | null;
  address: string | null;
  image: string | null;
  gallery: string[];
  description: string | null;
  facilities: string[];
  phone: string | null;
  email: string | null;
  mapUrl: string | null;
  programIds: string[];
  status: VerificationStatus;
};

// Confirmed by the madrasa (Dec 2026): both madrasas take the name Tamkeen Model Madrasa after the upgrade.
// Former names are kept so parents recognise each branch.
export const organizationCandidates: OrganizationCandidate[] = [];

export const campusProfiles: CampusProfile[] = [
  {
    slug: 'khilgaon',
    name: 'খিলগাঁও শাখা',
    nameEn: 'Khilgaon branch',
    formerName: 'রাজধানী সাওতুল কুরআন মাদ্রাসা',
    formerNameEn: 'Rajdhani Sawtul Quran Madrasa',
    area: 'তালতলা, খিলগাঁও',
    areaEn: 'Taltola, Khilgaon',
    city: 'ঢাকা',
    cityEn: 'Dhaka',
    address: null,
    image: null,
    gallery: [],
    description: null,
    facilities: [],
    phone: null,
    email: null,
    mapUrl: null,
    programIds: [],
    status: 'verified',
  },
  {
    slug: 'riazbag',
    name: 'রিয়াজবাগ শাখা',
    nameEn: 'Riazbag branch',
    formerName: 'আল লাতীফুল খাবীর ক্যাডেট মাদ্রাসা',
    formerNameEn: 'Al Latiful Khabir Cadet Madrasa',
    area: 'রিয়াজবাগ',
    areaEn: 'Riazbag',
    city: 'ঢাকা',
    cityEn: 'Dhaka',
    address: null,
    image: null,
    gallery: [],
    description: null,
    facilities: [],
    phone: null,
    email: null,
    mapUrl: null,
    programIds: [],
    status: 'verified',
  },
];

// The four departments shown in the final design.
export const programCategories = [
  { id: 'nurani-nazera', name: 'নূরানী ও নাজেরা', nameEn: 'Nurani and Nazera' },
  { id: 'hifz', name: 'হিফজুল কুরআন', nameEn: 'Hifzul Quran' },
  { id: 'kitab', name: 'কিতাব বিভাগ', nameEn: 'Kitab department' },
  { id: 'general', name: 'সাধারণ শিক্ষা', nameEn: 'General education' },
] as const;

export const newsCategories = [
  'Announcements',
  'Educational activities',
  'Events',
  'Achievements',
  'Admission updates',
  'Institutional updates',
] as const;

export type NewsArticle = {
  slug: string;
  title: string;
  titleEn: string;
  category: (typeof newsCategories)[number];
  publishedAt: string;
  coverImage: string | null;
  author?: string;
  body: string[];
  status: VerificationStatus;
};

// Empty until approved articles are supplied.
export const newsArticles: NewsArticle[] = [];

export const institutionalStatistics = [
  { id: 'founded', status: 'pending_verification' },
  { id: 'campuses', status: 'pending_verification' },
  { id: 'students', status: 'pending_verification' },
  { id: 'teachers', status: 'pending_verification' },
] as const;

export const contactDetails = {
  status: 'pending_verification' as VerificationStatus,
  phone: null,
  email: null,
  address: null,
  mapUrl: null,
  socialLinks: [],
};

export const admissionFormMode = 'demo' as const;

export const publicCampuses = campusProfiles.filter((item) => item.status === 'verified');
export const publishedNews = newsArticles.filter((item) => item.status === 'published');
