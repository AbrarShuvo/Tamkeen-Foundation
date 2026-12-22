// Bilingual content for the final Tamkeen Model Madrasa design.
// Only facts the madrasa has confirmed are written as facts; everything else stays a [placeholder].
import { officeEmail } from '@/lib/contact-settings';
import type { Language } from '@/lib/translations';

export type Localized = Record<Language, string>;

export const pick = (value: Localized, lang: Language) => value[lang];

export const brand = {
  name: { bn: 'তামকীন মডেল মাদরাসা', en: 'Tamkeen Model Madrasa' },
  nameLatin: 'TAMKEEN MODEL MADRASA',
  arabic: 'مدرسة التمكين النموذجية',
  parent: { bn: 'একটি তামকীন ফাউন্ডেশন প্রতিষ্ঠান', en: 'An institution of Tamkeen Foundation' },
  pledge: { bn: 'ইলম • ঈমান • চরিত্র', en: 'Ilm • Iman • Character' },
  footerLine: {
    bn: 'ইলম • ঈমান • চরিত্র — কুরআন-সুন্নাহর আলোয় আগামী প্রজন্ম গড়ার প্রত্যয়।',
    en: 'Ilm • Iman • Character — raising the next generation in the light of the Quran and Sunnah.',
  },
} as const;

// Filled in once the madrasa confirms them. Null shows the bracketed placeholder.
export const officeFacts = {
  academicYear: null as string | null,
  // On the 2025 posters of both branches.
  phone: '01714-205771' as string | null,
  email: officeEmail as string | null,
  address: null as string | null,
  officeHours: null as string | null,
  website: null as string | null,
};

export const placeholders = {
  academicYear: { bn: '[শিক্ষাবর্ষ]', en: '[academic year]' },
  phone: { bn: '[মোবাইল]', en: '[mobile]' },
  email: { bn: '[ইমেইল]', en: '[email]' },
  address: { bn: '[ঠিকানা]', en: '[address]' },
  officeHours: { bn: '[অফিস সময়]', en: '[office hours]' },
  website: { bn: '[ওয়েবসাইট]', en: '[website]' },
} satisfies Record<keyof typeof officeFacts, Localized>;

// Confirmed by the owner, Dec 17 2026.
const localizedFacts: Partial<Record<keyof typeof officeFacts, Localized>> = {
  officeHours: { bn: 'সকাল ৮টা – বিকেল ৫টা', en: '8 AM – 5 PM' },
  // Admission is open for the 2027 session.
  academicYear: { bn: '২০২৭', en: '2027' },
};

/** The confirmed value, or null while it is still missing, so the live site can leave it out. */
export const known = (key: keyof typeof officeFacts, lang: Language) => {
  const localized = localizedFacts[key];
  return localized ? pick(localized, lang) : officeFacts[key];
};

export const fact = (key: keyof typeof officeFacts, lang: Language) => {
  const localized = localizedFacts[key];
  return localized ? pick(localized, lang) : officeFacts[key] ?? placeholders[key][lang];
};

export const navItems = [
  { href: '/', label: { bn: 'হোম', en: 'Home' } },
  { href: '/about', label: { bn: 'আমাদের সম্পর্কে', en: 'About' } },
  { href: '/programs', label: { bn: 'বিভাগসমূহ', en: 'Departments' } },
  { href: '/campuses', label: { bn: 'শাখাসমূহ', en: 'Branches' } },
  { href: '/admission', label: { bn: 'ভর্তি', en: 'Admission' } },
  { href: '/news', label: { bn: 'নোটিশ', en: 'Notices' } },
  { href: '/contact', label: { bn: 'যোগাযোগ', en: 'Contact' } },
] as const;

export const hero = {
  chip: { bn: 'ইলম • ঈমান • চরিত্র', en: 'Ilm • Iman • Character' },
  title: { bn: 'কুরআন-সুন্নাহর আলোয় গড়ে উঠুক আগামী প্রজন্ম', en: 'Raising the next generation in the light of the Quran and Sunnah' },
  text: {
    bn: 'দ্বীনি ইলমের গভীরতা আর আধুনিক শিক্ষার মান—দুটোকে একসাথে রেখে শিশুদের ঈমান, জ্ঞান ও সুন্দর চরিত্র গড়ে তোলাই তামকীন মডেল মাদরাসার লক্ষ্য।',
    en: 'Deep Islamic learning and sound modern education, side by side: Tamkeen Model Madrasa sets out to build children’s faith, knowledge and good character.',
  },
  primary: { bn: 'ভর্তি তথ্য দেখুন', en: 'See admission info' },
  secondary: { bn: 'যোগাযোগ করুন', en: 'Contact us' },
};

export const atAGlance = [
  { value: { bn: '২টি', en: '2' }, label: { bn: 'শাখা, ঢাকায়', en: 'branches in Dhaka' } },
  { value: { bn: '৪টি', en: '4' }, label: { bn: 'শিক্ষা বিভাগ', en: 'departments' } },
  { value: { bn: 'সাপ্তাহিক', en: 'Weekly' }, label: { bn: 'মাল্টিমিডিয়া ক্লাস', en: 'multimedia classes' } },
  { value: { bn: 'মাসিক', en: 'Monthly' }, label: { bn: 'ইংলিশ ক্লাব ও সেমিনার', en: 'English club and seminars' } },
];

export const values = {
  eyebrow: { bn: 'আমাদের ভিত্তি', en: 'Our foundation' },
  title: { bn: 'তিনটি মূল্যবোধে গড়ে ওঠে প্রতিটি শিক্ষার্থী', en: 'Three values shape every student' },
  side: {
    bn: 'ইলম, ঈমান ও চরিত্র—তামকীনের প্রতিটি পাঠ, প্রতিটি দিন এই তিনটি ভিত্তির উপর দাঁড়িয়ে।',
    en: 'Ilm, iman and character: every lesson and every day at Tamkeen stands on these three.',
  },
  items: [
    { number: { bn: '০১', en: '01' }, title: { bn: 'ইলম', en: 'Ilm' }, text: { bn: 'কুরআন, হাদিস ও দ্বীনি জ্ঞানের পাশাপাশি বাংলা, ইংরেজি, গণিতসহ প্রয়োজনীয় আধুনিক বিষয়ের পাঠ।', en: 'The Quran, hadith and Islamic knowledge, together with Bangla, English, maths and the other modern subjects children need.' } },
    { number: { bn: '০২', en: '02' }, title: { bn: 'ঈমান', en: 'Iman' }, text: { bn: 'আল্লাহর প্রতি দৃঢ় বিশ্বাস ও ইবাদতের অভ্যাস—শিশুর অন্তরে শিক্ষার প্রথম ভিত্তি।', en: 'Firm faith in Allah and the habit of worship: the first foundation of learning in a child’s heart.' } },
    { number: { bn: '০৩', en: '03' }, title: { bn: 'চরিত্র', en: 'Character' }, text: { bn: 'আদব, সততা ও দায়িত্ববোধ—জ্ঞানকে আচরণে রূপ দেওয়ার প্রতিদিনের অনুশীলন।', en: 'Adab, honesty and responsibility: daily practice in turning knowledge into conduct.' } },
  ],
};

export const verse = {
  arabic: 'رَّبِّ زِدْنِي عِلْمًا',
  meaning: { bn: '“হে আমার রব, আমার জ্ঞান বৃদ্ধি করে দিন।”', en: '“My Lord, increase me in knowledge.”' },
  source: { bn: 'সূরা ত্বা-হা, আয়াত ১১৪', en: 'Surah Ta-Ha, 20:114' },
};

export const departments = {
  eyebrow: { bn: 'বিভাগসমূহ', en: 'Departments' },
  title: { bn: 'শিক্ষার প্রতিটি ধাপে যত্নশীল পাঠ', en: 'Careful teaching at every stage' },
  more: { bn: 'বিস্তারিত', en: 'Details' },
  items: [
    { id: 'nurani-nazera', photo: '/photos/departments/nurani-nazera.jpg', photoAlt: { bn: 'কাঠের ডেস্কে খোলা নূরানী কায়দা ও একটি কাঠি', en: "A beginner's Quran reading book open on a wooden desk" }, tone: 'from-deep to-emerald', title: { bn: 'নূরানী ও নাজেরা', en: 'Nurani and Nazera' }, text: { bn: 'সহিহ তিলাওয়াত ও মাখরাজের মজবুত ভিত্তি।', en: 'A strong base in correct recitation and makharij.' } },
    { id: 'hifz', photo: '/photos/departments/hifz.jpg', photoAlt: { bn: 'কাঠের রেহালে রাখা কুরআন শরীফ', en: "A Quran resting on a carved wooden stand" }, tone: 'from-emerald to-teal', title: { bn: 'হিফজুল কুরআন', en: 'Hifzul Quran' }, text: { bn: 'অভিজ্ঞ শিক্ষকের তত্ত্বাবধানে হিফজ।', en: 'Memorising the Quran under experienced teachers.' } },
    { id: 'kitab', photo: '/photos/departments/kitab.jpg', photoAlt: { bn: 'প্রদীপের পাশে সাজানো দ্বীনি কিতাব', en: "Classical Islamic books beside an oil lamp" }, tone: 'from-ink to-deep', title: { bn: 'কিতাব বিভাগ', en: 'Kitab department' }, text: { bn: 'আরবি ভাষা ও দ্বীনি কিতাবের পাঠ।', en: 'Arabic language and the study of classical Islamic texts.' } },
    { id: 'general', photo: '/photos/departments/general.jpg', photoAlt: { bn: 'গ্লোব, খাতা ও রঙিন পেন্সিল রাখা পড়ার টেবিল', en: "A study desk with a globe, notebooks and coloured pencils" }, tone: 'from-leaf to-[#4cb86e]', title: { bn: 'সাধারণ শিক্ষা', en: 'General education' }, text: { bn: 'বাংলা, ইংরেজি, গণিত ও বিজ্ঞান।', en: 'Bangla, English, maths and science.' } },
  ],
};

export const additions = {
  eyebrow: { bn: 'আধুনিক সংযোজন', en: 'What’s new' },
  title: { bn: 'দ্বীনি শিক্ষার পাশে আজকের দক্ষতা', en: 'Today’s skills alongside Islamic learning' },
  side: {
    bn: 'তামকীন মডেল মাদরাসার নতুন যাত্রায় নিয়মিত পাঠের সঙ্গে যুক্ত হচ্ছে এই চারটি আয়োজন।',
    en: 'With the new Tamkeen Model Madrasa, these four programmes join the regular lessons.',
  },
  items: [
    { icon: 'projector', badge: { bn: 'সাপ্তাহিক', en: 'Weekly' }, title: { bn: 'মাল্টিমিডিয়া ক্লাসরুম', en: 'Multimedia classroom' }, text: { bn: 'ল্যাপটপ ও প্রজেক্টরে সপ্তাহে অন্তত একটি ক্লাস, প্রশিক্ষিত শিক্ষকদের হাতে।', en: 'At least one class a week taught with a laptop and projector by trained teachers.' } },
    { icon: 'cpu', badge: { bn: 'মাসিক', en: 'Monthly' }, title: { bn: 'ডিজিটাল, এআই ও ক্যারিয়ার সেমিনার', en: 'Digital, AI and career seminar' }, text: { bn: 'প্রতি মাসে ডিজিটাল দক্ষতা, এআই ও ভবিষ্যৎ ক্যারিয়ার নিয়ে আলোচনা।', en: 'A monthly session on digital skills, AI and future careers.' } },
    { icon: 'languages', badge: { bn: 'মাসিক', en: 'Monthly' }, title: { bn: 'ইংলিশ ল্যাঙ্গুয়েজ ক্লাব', en: 'English language club' }, text: { bn: 'প্রতি মাসে ইংরেজি ভাষা চর্চার জন্য শিক্ষার্থীদের নিজস্ব ক্লাব।', en: 'A monthly club where students practise English.' } },
    { icon: 'trophy', badge: { bn: 'সারা বছর', en: 'All year' }, title: { bn: 'প্রতিভা অন্বেষণ ও প্রতিযোগিতা', en: 'Talent spotting and competitions' }, text: { bn: 'রোবোটিক্স, সাংস্কৃতিক উৎসব ও কুরআন তিলাওয়াত প্রতিযোগিতার জন্য প্রস্তুতি।', en: 'Preparing students for robotics, cultural festivals and Quran recitation competitions.' } },
  ],
};

export const gallery = {
  eyebrow: { bn: 'আমাদের দিনগুলো', en: 'Our days' },
  title: { bn: 'পাগড়ী প্রদান অনুষ্ঠান ও অভিভাবক সমাবেশ', en: 'Turban ceremony and parents’ gathering' },
  side: {
    bn: 'সীরাতুন নবী (সা.) উদযাপন ’২৫ উপলক্ষ্যে আয়োজিত অনুষ্ঠানের কিছু মুহূর্ত।',
    en: 'Moments from the ceremony held for the Seeratun Nabi (PBUH) celebration ’25.',
  },
  photos: [
    { src: '/photos/pagri-ceremony-stage.jpg', width: 1600, height: 900, alt: { bn: 'মঞ্চে এক শিক্ষার্থীর মাথায় পাগড়ী পরানো হচ্ছে', en: 'A turban being tied on a student on stage' } },
    { src: '/photos/students-boys-pagri-ceremony.jpg', width: 1600, height: 1200, alt: { bn: 'পাগড়ী পরা ছাত্ররা', en: 'Boys wearing their turbans' } },
    { src: '/photos/students-girls-pagri-ceremony.jpg', width: 1600, height: 1200, alt: { bn: 'অনুষ্ঠানে ছাত্রীরা', en: 'Girls at the ceremony' } },
    { src: '/photos/prize-giving.jpg', width: 1600, height: 1200, alt: { bn: 'এক শিক্ষার্থী পুরস্কার গ্রহণ করছে', en: 'A student receiving a prize' } },
    { src: '/photos/students-boys-group.jpg', width: 1600, height: 1200, alt: { bn: 'অনুষ্ঠানে ছাত্রদের দল', en: 'A group of boys at the ceremony' } },
    { src: '/photos/students-boys-front-row.jpg', width: 1600, height: 1200, alt: { bn: 'সামনের সারিতে বসা ছাত্ররা', en: 'Boys seated in the front row' } },
  ],
};

export const branchesIntro = {
  eyebrow: { bn: 'শাখাসমূহ', en: 'Branches' },
  title: { bn: 'ঢাকায় দুটি শাখা, এক নাম', en: 'Two branches in Dhaka, one name' },
  side: {
    bn: '২০২৬ সালের শেষে আমাদের দুটি মাদরাসা একসাথে তামকীন মডেল মাদরাসা নামে নতুন যাত্রা শুরু করছে।',
    en: 'At the end of 2026 our two madrasas begin a new chapter together as Tamkeen Model Madrasa.',
  },
  formerly: { bn: 'পূর্বনাম', en: 'Formerly' },
};

export const notices = {
  eyebrow: { bn: 'নোটিশ বোর্ড', en: 'Notice board' },
  title: { bn: 'সর্বশেষ ঘোষণা', en: 'Latest notices' },
  all: { bn: 'সব নোটিশ', en: 'All notices' },
  emptyNote: { bn: 'এই মুহূর্তে নতুন কোনো নোটিশ নেই। ভর্তি বা অন্য কোনো বিষয়ে জানতে অফিসে কল বা WhatsApp করুন।', en: 'There are no new notices right now. For admission or anything else, call or WhatsApp the office.' },
};

export const admissionCard = {
  label: 'ADMISSION',
  title: { bn: 'শিক্ষাবর্ষে ভর্তি চলছে', en: 'admissions are open' },
  titleNoYear: { bn: 'ভর্তি চলছে', en: 'Admissions are open' },
  text: {
    bn: 'ভর্তির নিয়ম, প্রয়োজনীয় কাগজপত্র ও আসন সংক্রান্ত তথ্য জানতে অফিসে যোগাযোগ করুন।',
    en: 'Contact the office for admission rules, the documents you need and available seats.',
  },
  button: { bn: 'আবেদনের তথ্য', en: 'How to apply' },
  phone: { bn: 'ফোন', en: 'Phone' },
  hours: { bn: 'সময়', en: 'Hours' },
};

export const announcement = {
  bn: (year: string | null, phone: string) => `${year ? `${year} শিক্ষাবর্ষে ` : ''}ভর্তি সংক্রান্ত তথ্যের জন্য যোগাযোগ করুন: ${phone}`,
  en: (year: string | null, phone: string) => `For ${year ? `${year} ` : ''}admissions, contact: ${phone}`,
};

export const closingCta = {
  title: { bn: 'আপনার সন্তানের শিক্ষাযাত্রা শুরু হোক তামকীনে', en: 'Begin your child’s learning journey at Tamkeen' },
  text: {
    bn: 'ভর্তি, বিভাগ বা শাখা নিয়ে যেকোনো প্রশ্নে আমাদের অফিসে যোগাযোগ করুন।',
    en: 'For any question about admission, departments or branches, contact our office.',
  },
};

export const board = {
  title: { bn: 'পরিচালনা পর্ষদে যাঁরা আছেন', en: 'Who serves on the board' },
  note: {
    bn: 'তামকীন ফাউন্ডেশনের পর্ষদে বিভিন্ন পেশার মানুষ মাদরাসার উন্নয়নে কাজ করছেন।',
    en: 'Tamkeen Foundation’s board brings people from different professions to develop the madrasa.',
  },
  roles: [
    { bn: 'ডেটা সায়েন্স, অটোমেশন ও ইংরেজি', en: 'Data science, automation and English' },
    { bn: 'পেশাদার ইউআই/ইউএক্স ডিজাইন', en: 'Professional UI/UX design' },
    { bn: 'শিল্পকলা ও ক্যালিগ্রাফি', en: 'Art and calligraphy' },
  ],
};
