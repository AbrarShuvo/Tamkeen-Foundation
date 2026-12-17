// Language translations for Tamkeen Model Madrasa website

export type Language = 'bn' | 'en';

export interface Translation {
  nav: {
    home: string;
    about: string;
    education: string;
    campuses: string;
    admission: string;
    news: string;
    foundation: string;
    contact: string;
    applyNow: string;
    learnMore: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    cta1: string;
    cta2: string;
  };
  heroDesc: {
    desc1: string;
    desc2: string;
    desc3: string;
  };
  about: {
    title: string;
    description: string;
    visionTitle: string;
    visionDescription: string;
    missionTitle: string;
    missionDescription: string;
  };
  pillars: {
    title: string;
    subtitle: string;
    pillar1Title: string;
    pillar2Title: string;
    pillar3Title: string;
    pillar4Title: string;
    pillar5Title: string;
    pillar6Title: string;
  };
  programs: {
    title: string;
    subtitle: string;
    program1Title: string;
    program2Title: string;
    program3Title: string;
    learnMore: string;
  };
  campuses: {
    title: string;
    subtitle: string;
    viewCampus: string;
    contact: string;
    name1: string;
    name2: string;
    name3: string;
    stats: {
      campuses: string;
      students: string;
      staff: string;
    };
    campusStats: {
      desc1: string;
      desc2: string;
      desc3: string;
    };
  };
  studentLife: {
    title: string;
    subtitle: string;
    description: string;
  };
  admission: {
    headline: string;
    subtitle: string;
    cta1: string;
    cta2: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    benefit1: string;
    benefit2: string;
    benefit3: string;
    benefit4: string;
  };
  news: {
    title: string;
    subtitle: string;
    readMore: string;
    seeAll: string;
    news1: string;
    news2: string;
    news3: string;
  };
  footer: {
    mission: string;
    links: string;
    campusLinks: string;
    contactUs: string;
    copyright: string;
    social: {
      facebook: string;
      twitter: string;
      youtube: string;
      linkedin: string;
    };
  };
  foundation: {
    pillar1: string;
    pillar2: string;
    pillar3: string;
    pillar4: string;
    desc1: string;
    desc2: string;
    desc3: string;
    desc4: string;
  };
  stats: {
    desc1: string;
    desc2: string;
    desc3: string;
  };
}

export const translations: Record<Language, Translation> = {
  bn: {
    nav: {
      home: "হোম",
      about: "আমাদের সম্পর্কে",
      education: "শিক্ষা কার্যক্রম",
      campuses: "ক্যাম্পাসসমূহ",
      admission: "ভর্তি",
      news: "সংবাদ",
      foundation: "তামকীন ফাউন্ডেশন",
      contact: "যোগাযোগ",
      applyNow: "ভর্তি আবেদন",
      learnMore: "আরও জানুন",
    },
    heroDesc: {
      desc1: "অভ্যন্তরীণ মূল্যবোধ এবং আধুনিক জ্ঞানের সমন্বয়",
      desc2: "শিক্ষার্থীদের জন্য একটি পূর্ণাঙ্গ বিকাশের মাধ্যম",
      desc3: "চরিত্র গঠন ও দক্ষতা বিকাশে আমাদের কাজ",
    },
    hero: {
      headline: "ইলম, ঈমান ও চরিত্রে গড়ে উঠুক আগামী প্রজন্ম",
      subtitle: "কুরআন ও সুন্নাহর আলোকে জ্ঞান, দক্ষতা ও নৈতিকতার সমন্বয়ে একটি আদর্শ প্রজন্ম গড়ে তোলাই আমাদের লক্ষ্য।",
      cta1: "ভর্তি সম্পর্কে জানুন",
      cta2: "আমাদের সম্পর্কে",
    },
    about: {
      title: "তামকীন মডেল মাদরাসা",
      description: "তামকীন মডেল মাদরাসা (মদ্রসা-তে-তামকীন) একটি আধুনিক ইসলামি শিক্ষা প্রতিষ্ঠান যা কুরআন ও সুন্নাহর আলোকে গড়ে উঠছে। আমাদের শিক্ষার দর্শন হলো এমন প্রজন্ম তৈরি করা যারা ঈমান, ইলম এবং চরিত্রে দৃঢ়ভাবে প্রতিষ্ঠিত থাকে। আমরা বিশ্বাস করি যে একটি পূর্ণাঙ্গ শিক্ষা কেবল জ্ঞানই নয়, বরং এটি চরিত্র গঠন, দক্ষতা বিকাশ এবং সামাজিক দায়িত্ববোধের সমন্বয়।",
      visionTitle: "আমাদের দৃষ্টিভঙ্গি",
      visionDescription: "হতে হবে একটি আধুনিক ও মডার্ন ইসলামি শিক্ষা প্রতিষ্ঠান যা ইসলামি শিক্ষার সাথে আধুনিক জ্ঞান ও প্রযুক্তির সমন্বয় ঘটাবে। আমরা তৈরি করব এমন এক প্রজন্ম যারা কুরআন ও সুন্নাহর আলোকে গড়ে উঠবে, আধুনিক বিশ্বে নিজেকে প্রতিষ্ঠিত করবে এবং সমাজের জন্য নেতৃত্বদানের ক্ষমতা অর্জন করবে।",
      missionTitle: "আমাদের মিশন",
      missionDescription: "কুরআন ও সুন্নাহর আলোকে জ্ঞান, দক্ষতা ও নৈতিকতার সমন্বয়ে একটি আদর্শ প্রজন্ম গড়ে তোলা। শিক্ষার্থীদের কঠোর পরিশ্রম, স্বাবলম্বী হওয়া, সৃজনশীল চিন্তা এবং সামাজিক দায়িত্ববোধে প্রশিক্ষণ দেওয়া। আধুনিক ও আন্তর্জাতিক মানের শিক্ষা ব্যবস্থা প্রদান করা যা ইসলামি মূল্যবোধের সাথে সামঞ্জস্যপূর্ণ।",
    },
    pillars: {
      title: "আমাদের শিক্ষাদর্শন",
      subtitle: "একটি পূর্ণাঙ্গ শিক্ষা ব্যবস্থা যা শেখায়, গড়ে তোলে এবং অনুপ্রাণিত করে",
      pillar1Title: "কুরআন ও হিফজ",
      pillar2Title: "ইসলামী জ্ঞান",
      pillar3Title: "আধুনিক শিক্ষা",
      pillar4Title: "নৈতিকতা ও চরিত্র গঠন",
      pillar5Title: "দক্ষতা ও সৃজনশীলতা",
      pillar6Title: "নেতৃত্ব ও আত্মবিশ্বাস",
    },
    programs: {
      title: "শিক্ষা কার্যক্রমসমূহ",
      subtitle: "বিভিন্ন পর্যায়ের শিক্ষার্থীদের জন্য নকশাবদ্ধ শিক্ষা কার্যক্রম",
      program1Title: "বেশিক শিক্ষা",
      program2Title: "মাধ্যমিক ও উচ্চ মাধ্যমিক",
      program3Title: "স্নাতক পর্যায়ে শিক্ষা",
      learnMore: "আরও জানুন",
    },
    campuses: {
      title: "আমাদের ক্যাম্পাসসমূহ",
      subtitle: "একাধিক শিক্ষা কেন্দ্রে প্রদত্ত মানসম্মত শিক্ষা",
      viewCampus: "ক্যাম্পাস দেখুন",
      contact: "যোগাযোগ",
      name1: "রাজধানী সাওতুল কুরআন মাদ্রাসা",
      name2: "আল লাতীফুল খাবীর ক্যাডেট মাদ্রাসা",
      name3: "বিদ্যামণ্ডল শিক্ষা কেন্দ্র",
      stats: {
        campuses: "ক্যাম্পাসসমূহ",
        students: "শিক্ষার্থী",
        staff: "শিক্ষকবৃন্দ",
      },
      campusStats: {
        desc1: "প্রতিষ্ঠিত শিক্ষা কেন্দ্র",
        desc2: "অভিভাবক শিক্ষার্থী",
        desc3: "জনৈয় এবং প্রশাসন",
      },
    },
    studentLife: {
      title: "শিক্ষার্থী জীবন",
      subtitle: "শুধু শেখা নয়, গড়ে তোলা একটি পূর্ণাঙ্গ মানুষ",
      description: "তামকীন মডেল মাদরাসাে শিক্ষার্থীদের কেবল পাঠ্যক্রমই নয়, বরং জীবনের সব দিক গড়ে তোলার সুযোগ দেওয়া হয়। ক্লাসরুম শিক্ষা, গ্রুপ আলোচনা, ক্রীড়া কার্যক্রম, সাংস্কৃতিক অনুষ্ঠান এবং সামাজিক কার্যক্রমে অংশগ্রহণের মাধ্যমে শিক্ষার্থীরা তাদের ব্যক্তিত্ব বিকাশ করে।",
    },
    footer: {
      mission: "কুরআন ও সুন্নাহর আলোকে জ্ঞান, দক্ষতা ও নৈতিকতার সমন্বয়ে একটি আদর্শ প্রজন্ম গড়ে তোলাই আমাদের লক্ষ্য।",
      social: {
        facebook: 'Facebook',
        twitter: 'Twitter',
        youtube: 'YouTube',
        linkedin: 'LinkedIn',
      },
      links: "দ্রুত লিংকসমূহ",
      campusLinks: "ক্যাম্পাসসমূহ",
      contactUs: "যোগাযোগ",
      copyright: "© ২০২৬ তামকীন মডেল মাদরাসা। সর্বস্বত্ব সংরক্ষিত।",
    },
    foundation: {
      pillar1: "মানবতার সেবা",
      pillar2: "শিক্ষার বিস্তার",
      pillar3: "উন্নয়ন কর্মকাণ্ড",
      pillar4: "নেতৃত্ব গঠন",
      desc1: "সামাজিক দায়িত্ববোধ ও মানুষের সেবার মাধ্যমে সমাজের প্রত্যেকটি স্তরে কার্যকর অবদান। আমাদের শিক্ষার্থীরা চরিত্র ও সামাজিক দায়িত্ববোধে প্রশিক্ষিত হয়।",
      desc2: "বাংলাদেশের প্রত্যন্ত অঞ্চলেও ইসলামি শিক্ষার মাধ্যমে জ্ঞানের আলো ছড়িয়ে দেওয়া। আধুনিক পদ্ধতিতে শিক্ষা ব্যবস্থার উন্নয়ন ও প্রসারে আমাদের কাজ।",
      desc3: "গবেষণামূলক এবং চিন্তাদানের মাধ্যমে শিক্ষার্থীদের সৃজনশীল ও বিশ্লেষণমূলক দক্ষতা গড়ে তোলা। নতুন জ্ঞান ও অভিজ্ঞতার আলোকে সমাজের উন্নয়ন ঘটাতে পারা।",
      desc4: "সুন্দর ভবিষ্যতের নেতৃদল তৈরি। শিক্ষার্থীদের নেতৃত্ব, দায়িত্ববোধ এবং সামাজিক পরিবর্তনের ক্ষমতা বিকাশে আমরা কাজ করি।",
    },
    stats: {
      desc1: "প্রতিষ্ঠিত শিক্ষা কেন্দ্র",
      desc2: "অভিভাবক শিক্ষার্থী",
      desc3: "জনৈয় এবং প্রশাসন",
    },
    admission: {
      headline: "আপনার সন্তানের সুন্দর ভবিষ্যৎ গড়ার যাত্রা শুরু হোক এখানে",
      subtitle: "ভর্তির জন্য আবেদন করুন এবং আমাদের শিক্ষা পরিবেশে যুক্ত হোন",
      cta1: "ভর্তি প্রক্রিয়া জানুন",
      cta2: "যোগাযোগ করুন",
      step1: "আবেদন পূরণ করুন",
      step2: "লিখিত পরীক্ষা",
      step3: "সাক্ষাতকার",
      step4: "ভর্তি নির্ণয়",
      benefit1: "ভর্তি তথ্য প্রাপ্তির জন্য যোগাযোগ করুন",
      benefit2: "পরবর্তী ভর্তি কার্যক্রম সম্পর্কে জানতে পারবেন",
      benefit3: "সাক্ষাতকারের সময় ও তারিখ নির্ধারণ করা হবে",
      benefit4: "ক্যাম্পাস পরিদর্শনের সুযোগ",
    },
    news: {
      title: "সংবাদ ও কার্যক্রম",
      subtitle: "প্রতিষ্ঠান থেকে সাম্প্রতিক আপডেট",
      readMore: "পড়ুন",
      seeAll: "সব দেখুন",
      news1: "নতুন শিক্ষাবর্ষ ২০২৬-২০২৭ এর শুভ যাত্রা শুরু",
      news2: "কুরআন হিফজ প্রতিযোগিতার ফলাফল প্রকাশ",
      news3: "নতুন ভর্তি তথ্য বিবরণী প্রকাশিত",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      education: "Academic Programs",
      campuses: "Campuses",
      admission: "Admission",
      news: "News",
      foundation: "Tamkeen Foundation",
      contact: "Contact",
      applyNow: "Apply Now",
      learnMore: "Learn More",
    },
    hero: {
      headline: "Building the Next Generation in Knowledge, Faith and Character",
      subtitle: "Our aim is to develop an ideal generation by combining knowledge, skills and ethics in the light of the Quran and Sunnah.",
      cta1: "Learn About Admission",
      cta2: "About Us",
    },
    heroDesc: {
      desc1: "A complete development through integrated learning",
      desc2: "Inner values with outer knowledge",
      desc3: "Building confidence and capability",
    },
    about: {
      title: "Tamkeen Model Madrasa",
      description: "Tamkeen Model Madrasa is a modern Islamic educational institution being built according to the teachings of the Quran and Sunnah. Our educational philosophy is to create a generation that stands firmly in faith, knowledge, and character. We believe that true education encompasses not only academic learning but also character building, skill development, and social responsibility.",
      visionTitle: "Our Vision",
      visionDescription: "To become a modern Islamic educational institution that integrates traditional Islamic learning with contemporary knowledge and technology. We will create a generation that stands firm on the Quran and Sunnah, establishes itself in the modern world, and gains the capacity to lead society.",
      missionTitle: "Our Mission",
      missionDescription: "To develop an ideal generation combining knowledge, skills, and ethics according to the Quran and Sunnah. To train students in hard work, self-reliance, creative thinking, and social responsibility. To provide modern international-standard education systems that are consistent with Islamic values.",
    },
    pillars: {
      title: "Our Educational Approach",
      subtitle: "A comprehensive educational system that teaches, builds, and inspires",
      pillar1Title: "Quran & Hifz",
      pillar2Title: "Islamic Knowledge",
      pillar3Title: "Modern Education",
      pillar4Title: "Ethics & Character",
      pillar5Title: "Skills & Creativity",
      pillar6Title: "Leadership & Confidence",
    },
    programs: {
      title: "Academic Programs",
      subtitle: "Customized educational programs for students at different levels",
      program1Title: "Elementary Education",
      program2Title: "Secondary & Higher Secondary",
      program3Title: "Graduate Level Studies",
      learnMore: "Learn More",
    },
    campuses: {
      title: "Our Campuses",
      subtitle: "Quality education delivered across multiple learning centers",
      viewCampus: "View Campus",
      contact: "Contact",
      name1: "Rajdhani Saotul Quran Madrasa",
      name2: "Al Latiful Khabir Cadet Madrasa",
      name3: "Bidyamondol Learning Center",
      stats: {
        campuses: "Campuses",
        students: "Students",
        staff: "Staff Members",
      },
      campusStats: {
        desc1: "Verified educational centers",
        desc2: "Active learners",
        desc3: "Educators and administrators",
      },
    },
    studentLife: {
      title: "Student Life",
      subtitle: "More than just learning—developing complete individuals",
      description: "At Tamkeen Model Madrasa, students are given opportunities to develop not just their academics but all aspects of their personalities. Through classroom learning, group discussions, sports activities, cultural events, and community service, students build their character and capabilities.",
    },
    admission: {
      headline: "Begin the Journey of Building Your Child's Bright Future Here",
      subtitle: "Apply for admission and join our educational environment",
      cta1: "Learn Admission Process",
      cta2: "Contact Us",
      step1: "Fill Application Form",
      step2: "Written Examination",
      step3: "Interview",
      step4: "Admission Decision",
      benefit1: "Contact for admission information",
      benefit2: "Learn about next admission cycle",
      benefit3: "Interview schedule and timing will be set",
      benefit4: "Campus visit opportunity",
    },
    news: {
      title: "News & Activities",
      subtitle: "Recent updates from the institution",
      readMore: "Read More",
      seeAll: "View All",
      news1: "New Academic Year 2026-27 Begins",
      news2: "Quran Hifz Competition Results Announced",
      news3: "New Admission Information Released",
    },
    foundation: {
      pillar1: "Service to Humanity",
      pillar2: "Spreading Education",
      pillar3: "Development Initiatives",
      pillar4: "Leadership Building",
      desc1: "Contributing to every layer of society through social responsibility and service. Our students are trained in character and social commitment.",
      desc2: "Spreading the light of Islamic knowledge to remote areas of Bangladesh. We work on developing and expanding modern educational systems.",
      desc3: "Developing students' creative and analytical skills through research-based and thought-provoking methods. Contributing to social change with new knowledge and experiences.",
      desc4: "Creating future leaders for a better tomorrow. We work on developing leadership, responsibility, and capacity for social transformation in students.",
    },
    stats: {
      desc1: "Verified educational centers",
      desc2: "Active learners",
      desc3: "Educators and administrators",
    },
    footer: {
      mission: "Our mission is to develop an ideal generation combining knowledge, skills, and ethics according to the Quran and Sunnah.",
      social: {
        facebook: 'Facebook',
        twitter: 'Twitter',
        youtube: 'YouTube',
        linkedin: 'LinkedIn',
      },
      links: "Quick Links",
      campusLinks: "Campuses",
      contactUs: "Contact Us",
      copyright: "© 2026 Tamkeen Model Madrasa. All rights reserved.",
    },
  }
};

export const getTranslation = (key: string, lang: Language): string => {
  const keys = key.split('.');
  let value: unknown = translations[lang];
  for (const k of keys) {
    if (typeof value !== 'object' || value === null || !(k in value)) return '';
    value = (value as Record<string, unknown>)[k];
  }
  return typeof value === 'string' ? value : '';
};
