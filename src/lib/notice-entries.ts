/**
 * Notices kept in the site itself. They show together with any rows from the office's Google Sheet.
 * Same columns as the sheet; `image` is a file in /public, such as the scanned or designed notice.
 * `branch_bn`/`branch_en` label a notice that is for one branch only; leave them out for both branches.
 */
export type NoticeEntry = {
  date: string;
  title_bn: string;
  details_bn: string;
  title_en: string;
  details_en: string;
  branch_bn?: string;
  branch_en?: string;
  image?: string;
};

export const noticeEntries: NoticeEntry[] = [
  {
    date: '2026-12-15',
    branch_bn: 'রিয়াজবাগ শাখা, খিলগাঁও',
    branch_en: 'Riazbagh branch, Khilgaon',
    title_bn: 'বর্ষ সমাপনী ছুটি ও নতুন শিক্ষাবর্ষের কার্যক্রম',
    details_bn: [
      'বর্ষ সমাপনী ছুটি: ১৬.১২.২০২৬ (বুধবার) থেকে ৩১.১২.২০২৬ (বৃহস্পতিবার) পর্যন্ত সকল ক্লাস বন্ধ থাকবে।',
      'বার্ষিক পরীক্ষার ফলাফল: ২৪.১২.২০২৬ (বৃহস্পতিবার) সকাল ১০টায় প্রকাশ করা হবে, ইন শা আল্লাহ।',
      'নতুন সেশনে ভর্তি ও নাম রেজিস্ট্রেশন: ২৪.১২.২০২৬ (বৃহস্পতিবার) থেকে শুরু হবে, ইন শা আল্লাহ।',
      'নতুন সেশনের বই উৎসব: ০২.০১.২০২৭ (শনিবার) সকাল ১০টায় অনুষ্ঠিত হবে, ইন শা আল্লাহ।',
      '— মুহাম্মদ নূরুল আমীন, প্রিন্সিপাল, রিয়াজবাগ শাখা',
    ].join('\n'),
    title_en: 'Year-end holiday and the new academic session',
    details_en: [
      'Year-end holiday: no classes from Wednesday 16 December to Thursday 31 December 2026.',
      'Annual exam results: Thursday 24 December 2026 at 10 AM, in sha Allah.',
      'New session admission and registration: opens on Thursday 24 December 2026, in sha Allah.',
      'New session book festival: Saturday 2 January 2027 at 10 AM, in sha Allah.',
      '— Muhammad Nurul Amin, Principal, Riazbagh branch',
    ].join('\n'),
    image: '/notices/2026-12-15-riazbagh-notice.png',
  },
  {
    date: '2026-12-15',
    branch_bn: 'তালতলা মার্কেট শাখা, খিলগাঁও',
    branch_en: 'Taltola Market branch, Khilgaon',
    title_bn: 'বর্ষ সমাপনী ছুটি ও নতুন শিক্ষাবর্ষের কার্যক্রম',
    details_bn: [
      'বর্ষ সমাপনী ছুটি: ১৫.১২.২০২৬ (মঙ্গলবার) থেকে ৩১.১২.২০২৬ (বৃহস্পতিবার) পর্যন্ত সকল ক্লাস বন্ধ থাকবে।',
      'বার্ষিক পরীক্ষার ফলাফল: ২৩.১২.২০২৬ (বুধবার) সকাল ১০টায় প্রকাশ করা হবে, ইন শা আল্লাহ।',
      'হিফজুল কুরআন ক্লাস: ২৩.১২.২০২৬ (বুধবার) সকাল থেকে শুরু হবে, ইন শা আল্লাহ।',
      'নতুন সেশনে ভর্তি ও নাম রেজিস্ট্রেশন: ২৩.১২.২০২৬ (বুধবার) থেকে শুরু হবে, ইন শা আল্লাহ।',
      'নতুন সেশনের বই উৎসব: ০২.০১.২০২৭ (শনিবার) সকাল ১০টায় অনুষ্ঠিত হবে, ইন শা আল্লাহ।',
      '— মুহাম্মদ নূরুল আমীন, প্রিন্সিপাল, তালতলা মার্কেট শাখা',
    ].join('\n'),
    title_en: 'Year-end holiday and the new academic session',
    details_en: [
      'Year-end holiday: no classes from Tuesday 15 December to Thursday 31 December 2026.',
      'Annual exam results: Wednesday 23 December 2026 at 10 AM, in sha Allah.',
      'Hifzul Quran classes: begin on the morning of Wednesday 23 December 2026, in sha Allah.',
      'New session admission and registration: opens on Wednesday 23 December 2026, in sha Allah.',
      'New session book festival: Saturday 2 January 2027 at 10 AM, in sha Allah.',
      '— Muhammad Nurul Amin, Principal, Taltola Market branch',
    ].join('\n'),
    image: '/notices/2026-12-15-taltola-notice-letterhead.png',
  },
];
