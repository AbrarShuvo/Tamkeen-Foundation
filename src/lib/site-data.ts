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
  city: string | null;
  area: string | null;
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

export const organizationCandidates: OrganizationCandidate[] = [
  {
    slug: 'rajdhani-sawtul-quran',
    name: 'রাজধানী সাওতুল কুরআন মাদ্রাসা',
    nameEn: 'Rajdhani Sawtul Quran Madrasa',
    status: 'pending_verification',
  },
  {
    slug: 'al-latiful-khabir-cadet-madrasa',
    name: 'আল লাতীফুল খাবীর ক্যাডেট মাদ্রাসা',
    nameEn: 'Al Latiful Khabir Cadet Madrasa',
    status: 'pending_verification',
  },
];

// No campus is currently approved for a public profile.
export const campusProfiles: CampusProfile[] = [];

export const programCategories = [
  { id: 'quran-hifz', name: 'কুরআন ও হিফজ', nameEn: 'Quran and Hifz' },
  { id: 'islamic-studies', name: 'ইসলামী জ্ঞান', nameEn: 'Islamic studies' },
  { id: 'arabic', name: 'আরবি ভাষা', nameEn: 'Arabic language' },
  { id: 'general-education', name: 'সাধারণ শিক্ষা', nameEn: 'General education' },
  { id: 'languages', name: 'ভাষা ও যোগাযোগ', nameEn: 'Language and communication' },
  { id: 'skills', name: 'প্রযুক্তি ও ব্যবহারিক দক্ষতা', nameEn: 'Technology and practical skills' },
  { id: 'character', name: 'নৈতিকতা ও চরিত্র গঠন', nameEn: 'Ethics and character development' },
  { id: 'leadership', name: 'নেতৃত্ব ও আত্মবিশ্বাস', nameEn: 'Leadership and confidence' },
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
