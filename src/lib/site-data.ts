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
  addressEn: string | null;
  image: string | null;
  gallery: string[];
  description: string | null;
  facilities: string[];
  /** Departments this branch runs, from its own admission posters. */
  departments: { bn: string; en: string }[];
  /** Points the branch advertises on its posters. */
  features: { bn: string; en: string }[];
  phones: string[];
  email: string | null;
  mapUrl: string | null;
  /** Used for the map button until an exact Google Maps link is supplied. */
  mapQuery: string;
  programIds: string[];
  status: VerificationStatus;
};

// Confirmed by the madrasa (Dec 2026): both madrasas take the name Tamkeen Model Madrasa after the upgrade.
// Former names are kept so parents recognise each branch.
export const organizationCandidates: OrganizationCandidate[] = [];

export const campusProfiles: CampusProfile[] = [
  {
    slug: 'khilgaon',
    // The owner's title for this branch (Dec 2026). Both branches are in Khilgaon.
    name: 'তালতলা মার্কেট শাখা',
    nameEn: 'Taltola Market branch',
    formerName: 'রাজধানী সাওতুল কুরআন মাদ্রাসা',
    formerNameEn: 'Rajdhani Sawtul Quran Madrasa',
    area: 'তালতলা, খিলগাঁও',
    areaEn: 'Taltola, Khilgaon',
    city: 'ঢাকা',
    cityEn: 'Dhaka',
    address: 'বাড়ি ঝ-২৯, ব্লক-এ, খিলগাঁও, তালতলা, ঢাকা-১২১৯ (খিলগাঁও থানা সংলগ্ন, তালতলা মার্কেটের পূর্ব পাশে)',
    addressEn: 'House Jha-29, Block A, Khilgaon, Taltola, Dhaka-1219 (next to Khilgaon police station, east of Taltola Market)',
    image: null,
    gallery: [],
    description: null,
    facilities: [],
    departments: [
      { bn: 'হিফজুল কুরআন বিভাগ: নূরানী, নাযেরা, তাসমী, বেসিক কুরআন, হিফজ ও মুসাবাক্বাহ', en: 'Hifzul Quran: Nurani, Nazera, Tasmi, Basic Quran, Hifz and Musabaqah' },
      { bn: 'জেনারেল বিভাগ: প্লে গ্রুপ থেকে ৬ষ্ঠ শ্রেণি', en: 'General: play group to class 6' },
      { bn: 'আবাসিক, অনাবাসিক ও ডে-কেয়ার, সঙ্গে স্পেশাল কেয়ার', en: 'Residential, day and day-care, with special care' },
    ],
    features: [
      { bn: 'থ্রি ল্যাঙ্গুয়েজ কুরআনিক ক্লাস: বাংলার পাশাপাশি আরবি ও ইংরেজিতে বিশেষ গুরুত্ব', en: 'Three Language Quranic Class: Arabic and English alongside Bangla' },
      { bn: 'বালক ও বালিকাদের পৃথক ব্যবস্থা', en: 'Separate arrangements for boys and girls' },
      { bn: 'অভিজ্ঞ ও প্রশিক্ষণপ্রাপ্ত শিক্ষক-শিক্ষিকা', en: 'Experienced, trained teachers' },
      { bn: 'পিছিয়ে পড়া শিক্ষার্থীদের জন্য বিশেষ ক্লাস', en: 'Extra classes for students who need more help' },
      { bn: 'হিফজের পাশাপাশি জেনারেল বিষয়ে পাঠদান', en: 'General subjects taught alongside hifz' },
      { bn: '৩য় শ্রেণির মধ্যে শুদ্ধভাবে কুরআন ও সালাত শিক্ষা', en: 'Correct Quran recitation and salah by class 3' },
      { bn: 'জাতীয় ও আন্তর্জাতিক হিফজ প্রতিযোগিতায় অংশগ্রহণ', en: 'Taking part in national and international hifz competitions' },
      { bn: 'প্রবাসী অভিভাবকদের সন্তানদের বিশেষ তত্ত্বাবধান', en: 'Special care for children of parents living abroad' },
      { bn: 'সার্বক্ষণিক সিসি ক্যামেরায় ক্লাস তত্ত্বাবধান', en: 'Classes monitored by CCTV at all times' },
      { bn: 'উন্নত আবাসিক ব্যবস্থা ও স্বাস্থ্যসম্মত খাবার', en: 'Good residential facilities and healthy meals' },
    ],
    phones: ['01714-205771', '01716-506517'],
    email: null,
    mapUrl: null,
    mapQuery: 'Taltola Market, Khilgaon, Dhaka 1219',
    programIds: [],
    status: 'verified',
  },
  {
    slug: 'riazbag',
    name: 'রিয়াজবাগ শাখা',
    nameEn: 'Riazbag branch',
    formerName: 'আল লাতীফুল খাবীর ক্যাডেট মাদ্রাসা',
    formerNameEn: 'Al Latiful Khabir Cadet Madrasa',
    area: 'রিয়াজবাগ, খিলগাঁও',
    areaEn: 'Riazbag, Khilgaon',
    city: 'ঢাকা',
    cityEn: 'Dhaka',
    address: '১৩৯/৪/এ, রিয়াজবাগ জামে মসজিদ সংলগ্ন, রিয়াজবাগ, খিলগাঁও, ঢাকা',
    addressEn: '139/4/A, next to Riazbag Jame Masjid, Riazbag, Khilgaon, Dhaka',
    image: null,
    gallery: [],
    description: null,
    facilities: [],
    departments: [
      { bn: 'আলিয়া বিভাগ: প্লে থেকে দশম শ্রেণি', en: 'Alia section: play group to class 10' },
      { bn: 'আন্তর্জাতিক মানের হিফজুল কুরআন বিভাগ', en: 'Hifzul Quran to an international standard' },
      { bn: 'নূরানী ও নাযেরা বিভাগ', en: 'Nurani and Nazera' },
      { bn: 'বয়স্কদের দ্বীনি শিক্ষা', en: 'Islamic classes for adults' },
    ],
    features: [
      { bn: 'আরবি, বাংলা ও ইংরেজি মাধ্যমে পাঠদান', en: 'Teaching in Arabic, Bangla and English' },
      { bn: 'বালক ও বালিকাদের সম্পূর্ণ পৃথক শাখা', en: 'Fully separate sections for boys and girls' },
      { bn: 'আবাসিক, অনাবাসিক ও ডে-কেয়ার; ছেলে ও মেয়েদের পৃথক হোস্টেল', en: 'Residential, day and day-care, with separate hostels for boys and girls' },
      { bn: 'আন্তর্জাতিক তাহফিজুল কুরআন প্রতিযোগিতায় অংশগ্রহণ', en: 'Taking part in international Quran memorisation competitions' },
      { bn: 'মাদরাসার ভেতরে ও বাইরে সার্বক্ষণিক সিসি ক্যামেরা', en: 'CCTV inside and outside the madrasa at all times' },
    ],
    phones: ['01714-205771', '01535-000080'],
    email: null,
    mapUrl: null,
    mapQuery: 'Riazbag Jame Masjid, Dhaka',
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


export const publicCampuses = campusProfiles.filter((item) => item.status === 'verified');
export const publishedNews = newsArticles.filter((item) => item.status === 'published');
