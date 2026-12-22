// Bilingual copy for the inner pages in the final design.
import type { Localized } from '@/lib/brand-content';

type Faq = { question: Localized; answer: Localized };

export const pageHeroes: Record<'about' | 'programs' | 'campuses' | 'admission' | 'news' | 'foundation' | 'contact', { eyebrow: Localized; title: Localized; intro: Localized }> = {
  about: {
    eyebrow: { bn: 'আমাদের সম্পর্কে', en: 'About us' },
    title: { bn: 'দ্বীনি ইলম আর আধুনিক শিক্ষা, একসাথে', en: 'Islamic learning and modern education, together' },
    intro: { bn: 'তামকীন মডেল মাদরাসা তামকীন ফাউন্ডেশনের একটি শিক্ষাপ্রতিষ্ঠান। ঢাকায় আমাদের দুটি শাখা।', en: 'Tamkeen Model Madrasa is an institution of Tamkeen Foundation, with two branches in Dhaka.' },
  },
  programs: {
    eyebrow: { bn: 'বিভাগসমূহ', en: 'Departments' },
    title: { bn: 'শিক্ষার প্রতিটি ধাপে যত্নশীল পাঠ', en: 'Careful teaching at every stage' },
    intro: { bn: 'নূরানী থেকে কিতাব পর্যন্ত দ্বীনি পাঠের পাশাপাশি সাধারণ শিক্ষা, আর নতুন যাত্রায় যুক্ত হচ্ছে আধুনিক দক্ষতার আয়োজন।', en: 'From Nurani to Kitab, alongside general education, with new modern-skills programmes joining in the new chapter.' },
  },
  campuses: {
    eyebrow: { bn: 'শাখাসমূহ', en: 'Branches' },
    title: { bn: 'ঢাকায় দুটি শাখা, এক নাম', en: 'Two branches in Dhaka, one name' },
    intro: { bn: '২০২৬ সালের শেষে আমাদের দুটি মাদরাসা একসাথে তামকীন মডেল মাদরাসা নামে নতুন যাত্রা শুরু করছে।', en: 'At the end of 2026 our two madrasas begin a new chapter together as Tamkeen Model Madrasa.' },
  },
  admission: {
    eyebrow: { bn: 'ভর্তি তথ্য', en: 'Admission' },
    title: { bn: '২০২৭ শিক্ষাবর্ষে আপনার সন্তানের ভর্তি', en: 'Admitting your child for 2027' },
    intro: { bn: 'খিলগাঁওয়ের তালতলা মার্কেট ও রিয়াজবাগ শাখায় মাদ্রাসা ভর্তি: নূরানী, নাজেরা, হিফজ, আলিয়া ও জেনারেল বিভাগ। নিয়ম, কাগজপত্র ও আসনের তথ্য জানতে অফিসে যোগাযোগ করুন।', en: 'Madrasa admission at our Taltola Market and Riazbag branches in Khilgaon: Nurani, Nazera, Hifz, Alia and General. Contact the office for the rules, the documents you need and available seats.' },
  },
  news: {
    eyebrow: { bn: 'নোটিশ বোর্ড', en: 'Notice board' },
    title: { bn: 'নোটিশ ও ঘোষণা', en: 'Notices and announcements' },
    intro: { bn: 'ভর্তি, পরীক্ষা, ছুটি ও অনুষ্ঠানের সর্বশেষ নোটিশ।', en: 'The latest notices on admission, exams, holidays and events.' },
  },
  foundation: {
    eyebrow: { bn: 'অভিভাবক প্রতিষ্ঠান', en: 'Parent organisation' },
    title: { bn: 'তামকীন ফাউন্ডেশন', en: 'Tamkeen Foundation' },
    intro: { bn: 'তামকীন ফাউন্ডেশন তামকীন মডেল মাদরাসার অভিভাবক প্রতিষ্ঠান।', en: 'Tamkeen Foundation is the parent organisation of Tamkeen Model Madrasa.' },
  },
  contact: {
    eyebrow: { bn: 'যোগাযোগ', en: 'Contact' },
    title: { bn: 'আমাদের সঙ্গে যোগাযোগ করুন', en: 'Get in touch' },
    intro: { bn: 'ভর্তি, বিভাগ বা শাখা নিয়ে যেকোনো প্রশ্নে অফিসে যোগাযোগ করুন।', en: 'Contact the office with any question about admission, departments or branches.' },
  },
};

export const aboutPage = {
  identityTitle: { bn: 'আমাদের পরিচয়', en: 'Who we are' },
  identity: [
    { bn: 'তামকীন মডেল মাদরাসা তামকীন ফাউন্ডেশনের একটি দ্বীনি শিক্ষাপ্রতিষ্ঠান। ঢাকার তালতলা (খিলগাঁও) ও রিয়াজবাগে আমাদের দুটি শাখা।', en: 'Tamkeen Model Madrasa is an Islamic school run by Tamkeen Foundation, with two branches in Dhaka: Taltola (Khilgaon) and Riazbag.' },
    { bn: 'শাখা দুটি আগে রাজধানী সাওতুল কুরআন মাদ্রাসা ও আল লাতীফুল খাবীর ক্যাডেট মাদ্রাসা নামে পরিচিত ছিল। ২০২৬ সালের শেষে দুটিই তামকীন মডেল মাদরাসা নামে নতুন যাত্রা শুরু করছে।', en: 'The branches were known as Rajdhani Sawtul Quran Madrasa and Al Latiful Khabir Cadet Madrasa. At the end of 2026 both begin a new chapter as Tamkeen Model Madrasa.' },
    { bn: 'দ্বীনি ইলমের গভীরতা আর আধুনিক শিক্ষার মান—দুটোকে একসাথে রেখে শিশুদের ঈমান, জ্ঞান ও সুন্দর চরিত্র গড়ে তোলাই আমাদের লক্ষ্য।', en: 'Our aim is to build children’s faith, knowledge and good character, keeping deep Islamic learning and sound modern education side by side.' },
  ],
  valuesTitle: { bn: 'তিনটি মূল্যবোধ', en: 'Three values' },
  galleryTitle: { bn: 'আমাদের দিনগুলো', en: 'Our days' },
};

export const programsPage = {
  departmentsTitle: { bn: 'চারটি বিভাগ', en: 'Four departments' },
  additionsTitle: { bn: 'আধুনিক সংযোজন', en: 'What’s new' },
  syllabusTitle: { bn: 'সিলেবাস ও শ্রেণি', en: 'Syllabus and classes' },
  syllabus: { bn: 'নতুন যাত্রায় সিলেবাস আরও উন্নত করা হচ্ছে। শ্রেণি, বয়সসীমা ও পাঠ্যক্রমের বিস্তারিত অফিস থেকে জেনে নিন; নিশ্চিত হলে এই পৃষ্ঠায় যুক্ত করা হবে।', en: 'The syllabus is being improved for the new chapter. Ask the office about classes, age limits and curriculum; they will be added here once confirmed.' },
  faqs: [
    { question: { bn: 'কোন বিভাগে কোন বয়সে ভর্তি হওয়া যায়?', en: 'At what age can a child join each department?' }, answer: { bn: 'বয়সসীমা ও শ্রেণির তথ্য অফিস থেকে জেনে নিন। নিশ্চিত হলে এখানে প্রকাশ করা হবে।', en: 'Please ask the office. Age limits and classes will be published here once confirmed.' } },
    { question: { bn: 'হিফজের পাশাপাশি সাধারণ শিক্ষা কি পড়ানো হয়?', en: 'Is general education taught alongside hifz?' }, answer: { bn: 'সাধারণ শিক্ষা বিভাগে বাংলা, ইংরেজি, গণিত ও বিজ্ঞান পড়ানো হয়। কোন বিভাগে কীভাবে মিলিয়ে পড়ানো হয় তা অফিস থেকে জেনে নিন।', en: 'The general education department teaches Bangla, English, maths and science. Ask the office how it is combined with each department.' } },
    { question: { bn: 'মাল্টিমিডিয়া ক্লাস কত দিন পরপর হয়?', en: 'How often are multimedia classes held?' }, answer: { bn: 'প্রশিক্ষিত শিক্ষকরা সপ্তাহে অন্তত একটি ক্লাস ল্যাপটপ ও প্রজেক্টরে নেবেন।', en: 'Trained teachers take at least one class a week with a laptop and projector.' } },
  ] satisfies Faq[],
};

export const campusPage = {
  contactTitle: { bn: 'শাখার ঠিকানা ও ফোন', en: 'Branch address and phone' },
  visitTitle: { bn: 'আগে দেখুন, তারপর সিদ্ধান্ত নিন', en: 'Visit first, then decide' },
  contactNote: { bn: 'ভর্তির আগে শাখায় এসে নিজে দেখে যান, অথবা ফোনে কথা বলুন। যেকোনো প্রশ্নে আমাদের অফিস সাহায্য করবে।', en: 'Visit a branch and see it for yourself before you decide, or call us. The office is happy to help with any question.' },
  departmentsTitle: { bn: 'এই শাখার বিভাগ', en: 'Departments at this branch' },
  departmentsNote: { bn: 'কোন শাখায় কোন বিভাগ চালু তা অফিস থেকে নিশ্চিত হয়ে নিন।', en: 'Please confirm with the office which departments run at each branch.' },
  back: { bn: 'সব শাখা', en: 'All branches' },
};

export const admissionPage = {
  stepsTitle: { bn: 'ভর্তির ধাপ', en: 'How admission works' },
  steps: [
    { bn: 'বিভাগ ও শাখা বেছে নিন।', en: 'Choose a department and branch.' },
    { bn: 'অফিসে যোগাযোগ করে ভর্তির নিয়ম ও আসন সংক্রান্ত তথ্য জেনে নিন।', en: 'Contact the office about the rules and available seats.' },
    { bn: 'অফিসের নির্দেশনা অনুযায়ী প্রয়োজনীয় কাগজপত্র জমা দিন।', en: 'Hand in the documents the office asks for.' },
    { bn: 'অফিস থেকে ভর্তি নিশ্চিত করুন।', en: 'Confirm the admission with the office.' },
  ],
  documentsTitle: { bn: 'প্রয়োজনীয় কাগজপত্র', en: 'Documents you need' },
  documentsNote: { bn: 'কাগজপত্রের তালিকা, ফি ও সময়সীমা নিশ্চিত হলে এখানে প্রকাশ করা হবে। এখন অফিস থেকে জেনে নিন।', en: 'The document list, fees and deadlines will be published here once confirmed. For now, please ask the office.' },
};

export const contactPage = {
  phoneTitle: { bn: 'ফোন', en: 'Phone' },
  emailTitle: { bn: 'ইমেইল', en: 'Email' },
  hoursTitle: { bn: 'অফিস সময়', en: 'Office hours' },
  branchesTitle: { bn: 'শাখাসমূহ', en: 'Branches' },
};

export const foundationPage = {
  aboutTitle: { bn: 'ফাউন্ডেশন সম্পর্কে', en: 'About the foundation' },
  about: { bn: 'তামকীন ফাউন্ডেশন তামকীন মডেল মাদরাসা পরিচালনা করে। মাদরাসার নতুন যাত্রায় আধুনিক সংযোজন, উন্নত সিলেবাস ও শিক্ষকদের প্রশিক্ষণে ফাউন্ডেশন কাজ করছে।', en: 'Tamkeen Foundation runs Tamkeen Model Madrasa. For the madrasa’s new chapter, the foundation is working on the modern-skills programmes, an improved syllabus and teacher training.' },
  governanceTitle: { bn: 'নিবন্ধন ও পরিচালনা', en: 'Registration and governance' },
  governance: { bn: 'নিবন্ধন ও পরিচালনা কাঠামোর বিস্তারিত নিশ্চিত হলে এখানে প্রকাশ করা হবে।', en: 'Registration and governance details will be published here once confirmed.' },
};
