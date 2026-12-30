'use strict';

(function () {
  const SUPPORTED_YEARS = ['2026', '2027', '2028', '2029'];

  const EXAMS = [
    { key: 'monthly_feb', bn: 'মাসিক টেস্ট (ফেব্রুয়ারি)', en: 'Monthly Test (February)', dateBn: 'ফেব্রুয়ারি ২০২৭ (তারিখ নোটিশে)', dateEn: 'February 2027 (date via notice)', fullMark: 50, passMark: 17 },
    { key: 'monthly_mar', bn: 'মাসিক টেস্ট (মার্চ)', en: 'Monthly Test (March)', dateBn: 'মার্চ ২০২৭ (তারিখ নোটিশে)', dateEn: 'March 2027 (date via notice)', fullMark: 50, passMark: 17 },
    { key: 'term1', bn: 'প্রথম সাময়িক পরীক্ষা', en: '1st Term Exam', dateBn: 'এপ্রিল ২০২৭', dateEn: 'April 2027', fullMark: 100, passMark: 33 },
    { key: 'monthly_may', bn: 'মাসিক টেস্ট (মে)', en: 'Monthly Test (May)', dateBn: 'মে ২০২৭ (তারিখ নোটিশে)', dateEn: 'May 2027 (date via notice)', fullMark: 50, passMark: 17 },
    { key: 'monthly_jun', bn: 'মাসিক টেস্ট (জুন)', en: 'Monthly Test (June)', dateBn: 'জুন ২০২৭ (তারিখ নোটিশে)', dateEn: 'June 2027 (date via notice)', fullMark: 50, passMark: 17 },
    { key: 'monthly_jul', bn: 'মাসিক টেস্ট (জুলাই)', en: 'Monthly Test (July)', dateBn: 'জুলাই ২০২৭ (তারিখ নোটিশে)', dateEn: 'July 2027 (date via notice)', fullMark: 50, passMark: 17 },
    { key: 'term2', bn: 'দ্বিতীয় সাময়িক পরীক্ষা', en: '2nd Term Exam', dateBn: 'আগস্ট ২০২৭', dateEn: 'August 2027', fullMark: 100, passMark: 33 },
    { key: 'monthly_sep', bn: 'মাসিক টেস্ট (সেপ্টেম্বর)', en: 'Monthly Test (September)', dateBn: 'সেপ্টেম্বর ২০২৭ (তারিখ নোটিশে)', dateEn: 'September 2027 (date via notice)', fullMark: 50, passMark: 17 },
    { key: 'monthly_oct', bn: 'মাসিক টেস্ট (অক্টোবর)', en: 'Monthly Test (October)', dateBn: 'অক্টোবর ২০২৭ (তারিখ নোটিশে)', dateEn: 'October 2027 (date via notice)', fullMark: 50, passMark: 17 },
    { key: 'monthly_nov', bn: 'মাসিক টেস্ট (নভেম্বর)', en: 'Monthly Test (November)', dateBn: 'নভেম্বর ২০২৭ (তারিখ নোটিশে)', dateEn: 'November 2027 (date via notice)', fullMark: 50, passMark: 17 },
    { key: 'annual', bn: 'বার্ষিক পরীক্ষা', en: 'Annual Exam', dateBn: 'ডিসেম্বর ২০২৭', dateEn: 'December 2027', fullMark: 100, passMark: 33 },
  ];

  const EXAM_MAP = {};
  EXAMS.forEach((e) => {
    EXAM_MAP[e.key] = e;
  });

  // Class labels & aliases (supports both legacy 2026 Nursery/Play and new 2027+ Shishu structure)
  const CLASS_LABELS = {
    shishu: { bn: 'শিশু শ্রেণি', en: 'Shishu Class' },
    nursery: { bn: 'নার্সারি', en: 'Nursery' },
    class1: { bn: '১ম শ্রেণি', en: 'Class 1' },
    class2: { bn: '২য় শ্রেণি', en: 'Class 2' },
    class3: { bn: '৩য় শ্রেণি', en: 'Class 3' },
  };

  const CLASS_ALIASES = {
    shishu: 'shishu',
    'শিশু': 'shishu',
    'শিশু শ্রেণি': 'shishu',
    play: 'shishu',
    'প্লে': 'shishu',
    nursery: 'nursery',
    'নার্সারি': 'nursery',
    class1: 'class1',
    '1': 'class1',
    '১': 'class1',
    '১ম': 'class1',
    '১ম শ্রেণি': 'class1',
    class2: 'class2',
    '2': 'class2',
    '২': 'class2',
    '২য়': 'class2',
    '২য়': 'class2',
    '২য় শ্রেণি': 'class2',
    '২য় শ্রেণি': 'class2',
    class3: 'class3',
    '3': 'class3',
    '৩': 'class3',
    '৩য়': 'class3',
    '৩য়': 'class3',
    '৩য় শ্রেণি': 'class3',
    '৩য় শ্রেণি': 'class3',
  };

  // Two-shift 2027 routine data reconciled against class-routine-2027-two-shift.pdf & prompt
  const MORNING_ROUTINE = [
    {
      classBn: 'শিশু শ্রেণি (আগে প্লে/নার্সারি)',
      classEn: 'Shishu Class (formerly Play/Nursery)',
      timeBn: 'সকাল ৮:৩০ – দুপুর ১:০০টা',
      timeEn: '8:30 AM – 1:00 PM',
      teacherBn: 'মাওলানা বাহাদুর (শ্রেণি শিক্ষক)',
      teacherEn: 'Mawlana Bahadur (Class Teacher)',
    },
    {
      classBn: '১ম শ্রেণি',
      classEn: 'Class 1',
      timeBn: 'সকাল ৮:৩০ – দুপুর ১:০০টা',
      timeEn: '8:30 AM – 1:00 PM',
      teacherBn: 'মাওলানা আবু সুফিয়ান (শ্রেণি শিক্ষক)',
      teacherEn: 'Mawlana Abu Sufian (Class Teacher)',
    },
    {
      classBn: '২য় শ্রেণি',
      classEn: 'Class 2',
      timeBn: 'সকাল ৮:৩০ – দুপুর ১:০০টা',
      timeEn: '8:30 AM – 1:00 PM',
      teacherBn: 'জনাব মৌলানা মনজুর (শ্রেণি শিক্ষক)',
      teacherEn: 'Mawlana Monjur (Class Teacher)',
    },
    {
      classBn: '৩য় শ্রেণি',
      classEn: 'Class 3',
      timeBn: 'সকাল ৮:৩০ – দুপুর ১:০০টা',
      timeEn: '8:30 AM – 1:00 PM',
      teacherBn: 'জনাব মৌলানা আয়াত (শ্রেণি শিক্ষক ও সার্বিক তত্ত্বাবধায়ক)',
      teacherEn: 'Mawlana Ayat (Class Teacher & Overall Supervisor)',
    },
  ];

  const AFTERNOON_ROUTINE = [
    {
      timeBn: 'বিকাল ২:৩০ – ৩:১০',
      timeEn: '2:30 PM – 3:10 PM',
      subjectBn: 'ইংরেজি',
      subjectEn: 'English',
      teacherBn: 'জনাব মৌলানা মনজুর',
      teacherEn: 'Mawlana Monjur',
      classesBn: '২য় ও ৩য় শ্রেণি',
      classesEn: 'Classes 2 & 3',
    },
    {
      timeBn: 'বিকাল ৩:১১ – ৩:৫০',
      timeEn: '3:11 PM – 3:50 PM',
      subjectBn: 'গণিত',
      subjectEn: 'Mathematics',
      teacherBn: 'জনাব মৌলানা আয়াত',
      teacherEn: 'Mawlana Ayat',
      classesBn: '২য় ও ৩য় শ্রেণি',
      classesEn: 'Classes 2 & 3',
    },
  ];

  const PROMOTION_POLICY = {
    bn: [
      'নতুন শিক্ষাবর্ষ ২০২৭ থেকে প্লে/নার্সারি-র পরিবর্তে শিশু শ্রেণি চালু করা হয়েছে।',
      'শিশু শ্রেণি থেকে উত্তীর্ণ শিক্ষার্থীরা সরাসরি ১ম শ্রেণিতে উন্নীত হবে।',
      'শিশু শ্রেণি থেকে অনুত্তীর্ণ শিক্ষার্থীরা নার্সারি শ্রেণিতে যাবে।',
      '২০২৬ সালের পুরনো ফলাফল ও নার্সারি রেকর্ড সম্পূর্ণ অক্ষুণ্ণ রাখা হয়েছে।',
    ],
    en: [
      'Starting from academic year 2027, Shishu Class replaces Play/Nursery as the entry class.',
      'Passing Shishu students are promoted to Class 1.',
      'Failing Shishu students move to Nursery.',
      'All historical 2026 results and Nursery records remain completely intact and searchable.',
    ],
  };

  const FEES_TABLE = [
    { typeBn: 'ভর্তি ফি', typeEn: 'Admission Fee', amountBn: '৪০০ ৳', amountEn: '400 BDT' },
    { typeBn: 'মাসিক বেতন', typeEn: 'Monthly Tuition Fee', amountBn: '১৭০ ৳', amountEn: '170 BDT' },
    { typeBn: 'সাময়িক / বার্ষিক পরীক্ষার ফি', typeEn: 'Term / Annual Exam Fee', amountBn: '১৭০ ৳', amountEn: '170 BDT' },
    { typeBn: 'মাসিক টেস্ট ফি', typeEn: 'Monthly Test Fee', amountBn: '১০ ৳ / মাস', amountEn: '10 BDT / month' },
    { typeBn: 'বইসহ মোট (শিশু / নার্সারি)', typeEn: 'Total with Books (Shishu / Nursery)', amountBn: '১,১১০ ৳', amountEn: '1,110 BDT' },
    { typeBn: 'বইসহ মোট (১ম শ্রেণি)', typeEn: 'Total with Books (Class 1)', amountBn: '১,১৫০ ৳', amountEn: '1,150 BDT' },
    { typeBn: 'বইসহ মোট (২য় শ্রেণি)', typeEn: 'Total with Books (Class 2)', amountBn: '১,০৯০ ৳', amountEn: '1,090 BDT' },
    { typeBn: 'বইসহ মোট (৩য় শ্রেণি)', typeEn: 'Total with Books (Class 3)', amountBn: '১,০২০ ৳', amountEn: '1,020 BDT' },
  ];

  const ADMISSION_DOCS = {
    bn: [
      'শিক্ষার্থীর পাসপোর্ট সাইজ ছবি',
      'জন্ম নিবন্ধনের ফটোকপি (জন্ম নিবন্ধন না থাকলে টিকা কার্ড নিয়ে আসবেন)',
      'পিতা-মাতার এনআইডি (NID) কার্ডের ফটোকপি',
      'অভিভাবকের সচল মোবাইল নম্বর',
    ],
    en: [
      'Student passport-size photograph',
      'Photocopy of birth registration certificate (or vaccination card if unavailable)',
      'Photocopy of parents’ NID card',
      'Active guardian mobile number',
    ],
  };

  const NOTICES_DATA = [
    {
      titleBn: '২০২৭ সালের দুই বেলা ক্লাস রুটিন (২য় ও ৩য় শ্রেণি)',
      titleEn: '2027 Two-Shift Class Routine (Classes 2 & 3)',
      dateBn: '৩০ ডিসেম্বর ২০২৬',
      dateEn: '30 Dec 2026',
      bodyBn: 'নতুন শিক্ষাবর্ষ ২০২৭ থেকে ২য় ও ৩য় শ্রেণিতে দুই বেলা ক্লাস চলবে। সকালের ক্লাস সকাল ৮:৩০ – দুপুর ১:০০টা (আগের রুটিন অনুযায়ী)। বিকালের ক্লাস: বিকাল ২:৩০ – ৩:১০ ইংরেজি (জনাব মৌলানা মনজুর) এবং বিকাল ৩:১১ – ৩:৫০ গণিত (জনাব মৌলানা আয়াত)। শনি–বৃহস্পতিবার ক্লাস, শুক্রবার ছুটি।',
      bodyEn: 'Starting 2027, Classes 2 and 3 will run in two shifts. Morning shift: 8:30 AM – 1:00 PM (as per previous routine). Afternoon shift: 2:30 PM – 3:10 PM English (Mawlana Monjur) and 3:11 PM – 3:50 PM Mathematics (Mawlana Ayat). Saturday–Thursday; Friday weekly off.',
    },
    {
      titleBn: 'নতুন শ্রেণি কাঠামো (শিশু শ্রেণি) ও প্রমোশন সিদ্ধান্ত',
      titleEn: 'New Class Structure (Shishu Class) & Promotion Policy',
      dateBn: '৩০ ডিসেম্বর ২০২৬',
      dateEn: '30 Dec 2026',
      bodyBn: 'নতুন শিক্ষাবর্ষ থেকে প্লে/নার্সারি-র পরিবর্তে শিশু শ্রেণি চালু হয়েছে। শিশু শ্রেণি থেকে উত্তীর্ণ শিক্ষার্থীরা ১ম শ্রেণিতে এবং অনুত্তীর্ণ শিক্ষার্থীরা নার্সারিতে যাবে।',
      bodyEn: 'From the new academic year, Shishu Class replaces Play/Nursery. Passing Shishu students advance to Class 1, while failing students move to Nursery.',
    },
    {
      titleBn: '৩য় শ্রেণির রি-এক্সাম বিজ্ঞপ্তি',
      titleEn: 'Class 3 Board Re-Exam Notice',
      dateBn: '৮ জানুয়ারি ২০২৭',
      dateEn: '8 Jan 2027',
      bodyBn: '২০২৬ সালের ৩য় শ্রেণির বোর্ড পরীক্ষায় যাদের ফলাফল Pending রয়েছে, তাদের রি-এক্সাম: শুক্রবার, ৮ জানুয়ারি ২০২৭।',
      bodyEn: 'For 2026 Class 3 board exam students with Pending grade, the Re-exam will be held on Friday, 8 January 2027.',
    },
    {
      titleBn: 'ভর্তি বিজ্ঞপ্তি — শিক্ষাবর্ষ ২০২৭',
      titleEn: 'Admission Notice — Academic Year 2027',
      dateBn: '২৯ ডিসেম্বর ২০২৬',
      dateEn: '29 Dec 2026',
      bodyBn: 'নুনু চৌধুরী বাড়ি, দারুত তাকওয়া নূরানী মাদ্রাসায় শিশু শ্রেণি, ১ম, ২য় ও ৩য় শ্রেণিতে ভর্তি চলছে। আনুষ্ঠানিক ক্লাস শুরু: ১৫ জানুয়ারি ২০২৭। ভর্তির সময়: সকাল ৯:০০ – দুপুর ১২:০০টা (শনি–বৃহস্পতিবার)। যোগাযোগ: 01841722228।',
      bodyEn: 'Admissions are open for Shishu, Class 1, Class 2, and Class 3 at Darut Taqwa Nurani Madrasa. Official classes begin 15 January 2027. Admission hours: 9:00 AM – 12:00 PM (Sat–Thu). Contact: 01841722228.',
    },
  ];

  const NASIHAT_LIST = {
    bn: [
      'সময়: মাদ্রাসার নির্ধারিত সময়ে প্রতিদিন শ্রেণিকক্ষে উপস্থিত হতে হবে এবং পড়াশোনায় মনোযোগী থাকতে হবে।',
      'নিয়ম-শৃঙ্খলা: মাদ্রাসার সকল নিয়ম-কানুন ও সময়সূচি আন্তরিকতার সাথে মেনে চলতে হবে।',
      'চরিত্র গঠন: সত্যবাদিতা, বিনয় ও উত্তম চরিত্র গঠনের মাধ্যমে আদর্শ শিক্ষার্থী হিসেবে নিজেকে গড়ে তুলতে হবে।',
      'অসৎ সঙ্গ ত্যাগ: অসৎ সঙ্গ, ঝগড়া-বিবাদ ও অপ্রয়োজনীয় কথাবার্তা থেকে সবসময় দূরে থাকতে হবে।',
      'নামাজ: নিয়মিত ওযু ও নামাজ আদায়ে অভ্যস্ত হতে হবে এবং সর্বদা পরিষ্কার-পরিচ্ছন্ন থাকতে হবে।',
      'শিক্ষকদের সম্মান: উস্তাদ ও বড়দের প্রতি সর্বদা আদব, শ্রদ্ধা ও ভক্তি বজায় রাখতে হবে।',
      'শৃঙ্খলা: শ্রেণিকক্ষ ও মাদ্রাসা প্রাঙ্গণে শান্ত-শিষ্ট, ভদ্র ও সুশৃঙ্খল আচরণ করতে হবে।',
      'মাদ্রাসার সম্পদের যত্ন: মাদ্রাসার বই-খাতা, আসবাবপত্র ও সকল সম্পদের যত্ন নিতে হবে এবং কোনো কিছু নষ্ট করা যাবে না।',
      'আদেশ-নিষেধ মান্য করা: উস্তাদ ও পরিচালকের উপদেশ ও নির্দেশনা মনোযোগ দিয়ে শুনতে ও মান্য করতে হবে।',
      'মাদ্রাসার সম্মান রক্ষা: নিজের কথা, আচরণ ও কাজের মাধ্যমে মাদ্রাসার সুনাম ও সম্মান অক্ষুণ্ণ রাখতে হবে।',
    ],
    en: [
      'Punctuality: Attend class on time every day and stay attentive in studies.',
      'Discipline: Sincerely follow all madrasa rules and schedules.',
      'Character: Cultivate truthfulness, humility, and noble character.',
      'Good Company: Avoid bad company, quarrels, and idle talk.',
      'Prayer & Cleanliness: Practice regular wudu, salah, and personal cleanliness.',
      'Respect Teachers: Always show respect and etiquette toward teachers and elders.',
      'Conduct: Maintain calm, polite, and orderly behavior inside classrooms and campus.',
      'Care for Property: Take care of madrasa books, furniture, and facilities.',
      'Obedience: Listen attentively to and follow the guidance of teachers and the Director.',
      'Honor of Madrasa: Uphold the reputation of the madrasa through good words and deeds.',
    ],
  };

  const I18N = {
    bn: {
      madrasa_name: 'দারুত তাকওয়া নূরানী মাদ্রাসা',
      madrasa_address: 'নুনু চৌধুরী বাড়ি জামে মসজিদ সংলগ্ন, ছদাহা, সাতকানিয়া, চট্টগ্রাম',
      header_subtitle: 'পরীক্ষার ফলাফল (মার্কশিটসহ) · ক্লাস রুটিন · ভর্তি তথ্য',
      header_meta: 'নুনু চৌধুরী বাড়ি জামে মসজিদ সংলগ্ন, ছদাহা, সাতকানিয়া, চট্টগ্রাম · স্থাপিত ২০২৩ · 01841722228',
      ticker_badge: 'জরুরি ঘোষণা',
      nav_results: 'ফলাফল',
      nav_routine: 'ক্লাস রুটিন',
      nav_admission: 'ভর্তি ও ফি',
      nav_notices: 'নোটিশ ও সূচি',
      nav_rules: 'নিয়মাবলী',
      promo_strip_title: 'নতুন শ্রেণি ও প্রমোশন নীতিমালা (২০২৭):',
      promo_strip_body: 'প্লে/নার্সারি-র পরিবর্তে শিশু শ্রেণি। শিশু শ্রেণি থেকে উত্তীর্ণ → ১ম শ্রেণি, অনুত্তীর্ণ → নার্সারি। ২০২৬-এর পুরনো ফলাফল অক্ষুণ্ণ রয়েছে।',
      form_head_note: 'ফলাফল দেখতে নিচের তথ্য প্রদান করুন',
      label_exam: 'পরীক্ষার নাম',
      label_year: 'পরীক্ষার সাল',
      label_class: 'শ্রেণি',
      label_roll: 'রোল নম্বর',
      roll_placeholder: 'বাংলা বা ইংরেজি অঙ্কে রোল লিখুন (যেমন: ৫ বা 5)',
      select_class: 'শ্রেণি নির্বাচন করুন',
      btn_reset: 'রিসেট',
      btn_search: 'ফলাফল দেখুন',
      btn_searching: 'খোঁজা হচ্ছে...',
      ms_tag: 'নম্বরপত্র / মার্কশিট',
      ms_student_name: 'শিক্ষার্থীর নাম',
      ms_class: 'শ্রেণি',
      ms_roll: 'রোল নম্বর',
      ms_year: 'শিক্ষাবর্ষ',
      ms_exam_name: 'পরীক্ষার নাম',
      ms_notice_prefix: 'বিজ্ঞপ্তি:',
      ms_subjects_heading: 'বিষয়ভিত্তিক প্রাপ্ত নম্বর',
      col_sl: 'ক্রমিক',
      col_subject: 'বিষয়',
      col_full: 'পূর্ণমান',
      col_pass: 'পাস নম্বর',
      col_obtained: 'প্রাপ্ত নম্বর',
      col_grade: 'গ্রেড',
      col_exam_date: 'সম্ভাব্য মাস / তারিখ',
      row_total: 'সর্বমোট',
      ms_summary_heading: 'সারসংক্ষেপ',
      sum_total: 'মোট নম্বর',
      sum_avg: 'গড়',
      sum_grade: 'গ্রেড',
      sum_merit: 'মেধাক্রম',
      sum_result: 'ফলাফল',
      sum_promotion: 'পরবর্তী শ্রেণি / প্রমোশন:',
      sig_teacher: 'শ্রেণি শিক্ষকের স্বাক্ষর',
      seal_text: 'মাদ্রাসার সিল',
      sig_director: 'পরিচালকের স্বাক্ষর',
      btn_print: 'ছাপান',
      btn_copy: 'লিংক কপি করুন',
      btn_copied: 'কপি হয়েছে',
      btn_share: 'শেয়ার করুন',
      routine_title: '২০২৭ সালের দুই বেলা ক্লাস রুটিন — ২য় ও ৩য় শ্রেণি',
      routine_badge: 'দুই বেলা ক্লাস রুটিন (শনি–বৃহস্পতিবার)',
      shift1_heading: '১ম বেলা (সকালের ক্লাস — সকল শ্রেণি)',
      shift1_time: 'সকাল ৮:৩০ – দুপুর ১:০০টা',
      shift1_note: 'সকালের ক্লাস আগের রুটিন অনুযায়ী সকাল ৮:৩০ – দুপুর ১:০০টা পর্যন্ত চলবে। (শনি–বৃহস্পতিবার, শুক্রবার সাপ্তাহিক ছুটি।)',
      shift2_heading: '২য় বেলা (বিকালের বিশেষ ক্লাস — ২য় ও ৩য় শ্রেণি)',
      shift2_time: 'বিকাল ২:৩০ – ৩:৫০',
      shift2_note: 'নতুন শিক্ষাবর্ষ ২০২৭ থেকে ২য় ও ৩য় শ্রেণির জন্য বিকালের বিশেষ ক্লাস চালু হয়েছে।',
      rt_col_class: 'শ্রেণি',
      rt_col_time: 'বেলা ও সময়',
      rt_col_subject: 'বিষয়',
      rt_col_teacher: 'শ্রেণি শিক্ষক',
      rt_col_teacher_only: 'শিক্ষক',
      routine_days_label: 'ক্লাসের দিন ও ছুটি:',
      routine_days_val: 'শনি–বৃহস্পতিবার ক্লাস, শুক্রবার সাপ্তাহিক ছুটি।',
      policy_title: 'নতুন শ্রেণি কাঠামো ও প্রমোশন নীতিমালা (২০২৭)',
      btn_print_routine: 'রুটিন ছাপান',
      btn_copy_routine: 'রুটিন লিংক কপি করুন',
      adm_heading: 'ভর্তি বিজ্ঞপ্তি — ভর্তি চলছে (শিক্ষাবর্ষ ২০২৭)',
      adm_classes_badge: 'শিশু শ্রেণি – ৩য় শ্রেণি',
      adm_time_label: 'ভর্তির সময়',
      adm_time_val: 'সকাল ৯:০০ – দুপুর ১২:০০টা (শনি–বৃহস্পতিবার)',
      adm_start_label: 'আনুষ্ঠানিক ক্লাস শুরু',
      adm_start_val: '১৫ জানুয়ারি ২০২৭',
      adm_intro: 'শিশু শ্রেণি (আগে প্লে/নার্সারি), ১ম, ২য় ও ৩য় শ্রেণিতে নতুন শিক্ষাবর্ষে ভর্তি চলছে। (শিশু শ্রেণি থেকে উত্তীর্ণ শিক্ষার্থীরা ১ম শ্রেণিতে এবং অনুত্তীর্ণ শিক্ষার্থীরা নার্সারিতে যাবে।)',
      adm_fee_heading: 'নির্ধারিত ফি তালিকা',
      fee_col_type: 'ফির ধরন',
      fee_col_amount: 'পরিমাণ',
      adm_docs_heading: 'ভর্তির প্রয়োজনীয় কাগজপত্র ও তথ্য',
      adm_scholarship: 'বিশেষ সুযোগ: এতিম, অসহায়/গরিব ও মেধাবী শিক্ষার্থীদের জন্য বেতন ও ফিতে বিশেষ ছাড়/বৃত্তির ব্যবস্থা রয়েছে।',
      adm_contact: 'যোগাযোগ: 01841722228 (ফোন ও WhatsApp) · নুনু চৌধুরী বাড়ি জামে মসজিদ সংলগ্ন, ছদাহা, সাতকানিয়া, চট্টগ্রাম',
      notice_exam_heading: '২০২৭ সালের পরীক্ষার সময়সূচি ও ছুটির ক্যালেন্ডার',
      reexam_title: '৩য় শ্রেণি বোর্ড রি-এক্সাম:',
      reexam_body: 'শুক্রবার, ৮ জানুয়ারি ২০২৭ (২০২৬ সালের Pending শিক্ষার্থীদের জন্য)।',
      holiday_cal_title: 'বার্ষিক ছুটির ক্যালেন্ডার:',
      holiday_cal_body: 'প্রতি শুক্রবার সাপ্তাহিক ছুটি (মাদ্রাসা বন্ধ)। সরকারি ও ধর্মীয় ছুটির তারিখ মাদ্রাসার নোটিশের মাধ্যমে জানানো হবে।',
      notices_board_heading: 'গুরুত্বপূর্ণ নোটিশ বোর্ড',
      rules_heading: 'মাদ্রাসার নিয়মাবলী ও পরিচালকের নসিহত',
      rules_morning_lbl: 'সকালের ক্লাস (সকল শ্রেণি)',
      rules_morning_val: 'শনি–বৃহস্পতিবার: সকাল ৮:৩০ – দুপুর ১:০০টা',
      rules_afternoon_lbl: 'বিকালের ক্লাস (২য় ও ৩য় শ্রেণি)',
      rules_afternoon_val: 'বিকাল ২:৩০ – ৩:১০ (ইংরেজি) ও ৩:১১ – ৩:৫০ (গণিত)',
      rules_class_title: 'শ্রেণিসমূহ ও প্রমোশন নিয়ম',
      rules_class_body: 'শ্রেণিসমূহ: শিশু শ্রেণি (আগে প্লে/নার্সারি), ১ম, ২য় ও ৩য় শ্রেণি। শিশু শ্রেণি থেকে উত্তীর্ণ শিক্ষার্থীরা ১ম শ্রেণিতে এবং অনুত্তীর্ণ শিক্ষার্থীরা নার্সারিতে যাবে। প্রতি শুক্রবার সাপ্তাহিক ছুটি।',
      nasihat_heading: 'পরিচালকের ১০টি নসিহত (শিশু থেকে ৩য় শ্রেণির শিক্ষার্থীদের জন্য)',
      rules_contact: 'যোগাযোগ: 01841722228 · নুনু চৌধুরী বাড়ি জামে মসজিদ সংলগ্ন, ছদাহা, সাতকানিয়া, চট্টগ্রাম',
      footer_text: 'দারুত তাকওয়া নূরানী মাদ্রাসা · নুনু চৌধুরী বাড়ি জামে মসজিদ সংলগ্ন, ছদাহা, সাতকানিয়া, চট্টগ্রাম · যোগাযোগ: 01841722228',
      err_unpublished: 'এই পরীক্ষার ফল এখনো প্রকাশ হয়নি',
      err_not_found: 'এই রোলের ফল পাওয়া যায়নি',
      err_select_class: 'অনুগ্রহ করে শ্রেণি নির্বাচন করুন',
      err_load_fail: 'ফলাফল লোড করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
      toast_copied: 'ফলাফলের লিংক কপি হয়েছে।',
      toast_routine_copied: 'ক্লাস রুটিনের লিংক কপি হয়েছে।',
      toast_copy_fail: 'লিংক কপি করা যায়নি।',
      toast_share_fallback: 'ফলাফলের লিংক কপি হয়েছে — এখন যেকোনো জায়গায় শেয়ার করতে পারবেন।',
      ticker_text:
        '📢 ভর্তি চলছে (শিশু – ৩য় শ্রেণি) · ভর্তির সময়: সকাল ৯:০০ – দুপুর ১২:০০টা · আনুষ্ঠানিক ক্লাস শুরু: ১৫ জানুয়ারি ২০২৭ · যোগাযোগ: 01841722228 ✦ ৩য় শ্রেণির রি-এক্সাম: শুক্রবার, ৮ জানুয়ারি ২০২৭ ✦ ২০২৭ দুই বেলা ক্লাস রুটিন (২য় ও ৩য় শ্রেণি): সকাল ৮:৩০–১:০০ এবং বিকাল ২:৩০–৩:১০ ইংরেজি (মনজুর), ৩:১১–৩:৫০ গণিত (আয়াত) ✦ মাসিক টেস্ট ২০২৭ (পূর্ণমান ৫০, পাস ১৭): ফেব্রুয়ারি, মার্চ, মে, জুন, জুলাই, সেপ্টেম্বর, অক্টোবর, নভেম্বর ২০২৭ (নির্দিষ্ট তারিখ নোটিশে জানানো হবে) ✦ ১ম সাময়িক পরীক্ষা: এপ্রিল ২০২৭ (পূর্ণমান ১০০, পাস ৩৩) ✦ ২য় সাময়িক পরীক্ষা: আগস্ট ২০২৭ (পূর্ণমান ১০০, পাস ৩৩) ✦ বার্ষিক পরীক্ষা: ডিসেম্বর ২০২৭ (পূর্ণমান ১০০, পাস ৩৩) ✦ বার্ষিক ছুটির ক্যালেন্ডার: প্রতি শুক্রবার সাপ্তাহিক ছুটি ✦',
    },
    en: {
      madrasa_name: 'Darut Taqwa Nurani Madrasa',
      madrasa_address: 'Beside Nunu Chowdhury Bari Jame Mosque, Chhadaha, Satkania, Chattogram',
      header_subtitle: 'Exam Results (With Marksheet) · Class Routine · Admission Info',
      header_meta: 'Beside Nunu Chowdhury Bari Jame Mosque, Chhadaha, Satkania, Chattogram · ESTD 2023 · 01841722228',
      ticker_badge: 'UPDATES',
      nav_results: 'Results',
      nav_routine: 'Class Routine',
      nav_admission: 'Admission & Fees',
      nav_notices: 'Notices & Calendar',
      nav_rules: 'Rules',
      promo_strip_title: 'New Class & Promotion Policy (2027):',
      promo_strip_body: 'Shishu Class replaces Play/Nursery. Passing Shishu → Class 1; Failing Shishu → Nursery. Historical 2026 results remain intact.',
      form_head_note: 'Please provide the following information to view results',
      label_exam: 'Examination',
      label_year: 'Year',
      label_class: 'Class',
      label_roll: 'Roll Number',
      roll_placeholder: 'Enter roll in Bengali or English digits (e.g., 5 or ৫)',
      select_class: 'Select Class',
      btn_reset: 'Reset',
      btn_search: 'View Result',
      btn_searching: 'Searching...',
      ms_tag: 'Academic Transcript / Marksheet',
      ms_student_name: 'Student Name',
      ms_class: 'Class',
      ms_roll: 'Roll No.',
      ms_year: 'Academic Year',
      ms_exam_name: 'Examination',
      ms_notice_prefix: 'Notice:',
      ms_subjects_heading: 'Subject-wise Marks',
      col_sl: 'SL',
      col_subject: 'Subject',
      col_full: 'Full Marks',
      col_pass: 'Pass Marks',
      col_obtained: 'Obtained',
      col_grade: 'Grade',
      col_exam_date: 'Month / Date',
      row_total: 'Total',
      ms_summary_heading: 'Summary',
      sum_total: 'Total Marks',
      sum_avg: 'Average',
      sum_grade: 'Grade',
      sum_merit: 'Merit',
      sum_result: 'Result',
      sum_promotion: 'Next Class / Promotion:',
      sig_teacher: 'Class Teacher Signature',
      seal_text: 'Madrasa Seal',
      sig_director: 'Director Signature',
      btn_print: 'Print',
      btn_copy: 'Copy Link',
      btn_copied: 'Copied',
      btn_share: 'Share',
      routine_title: '2027 Two-Shift Class Routine — Classes 2 & 3',
      routine_badge: 'Two-Shift Routine (Saturday–Thursday)',
      shift1_heading: 'Morning Shift (All Classes)',
      shift1_time: '8:30 AM – 1:00 PM',
      shift1_note: 'Morning classes continue per the regular schedule from 8:30 AM to 1:00 PM (Saturday–Thursday; Friday weekly off).',
      shift2_heading: 'Afternoon Shift (Special Classes — Classes 2 & 3)',
      shift2_time: '2:30 PM – 3:50 PM',
      shift2_note: 'Starting in academic year 2027, special afternoon classes operate for Classes 2 & 3.',
      rt_col_class: 'Class',
      rt_col_time: 'Shift & Time',
      rt_col_subject: 'Subject',
      rt_col_teacher: 'Class Teacher',
      rt_col_teacher_only: 'Teacher',
      routine_days_label: 'Class Days & Holiday:',
      routine_days_val: 'Saturday–Thursday classes, Friday weekly holiday.',
      policy_title: 'New Class Structure & Promotion Policy (2027)',
      btn_print_routine: 'Print Routine',
      btn_copy_routine: 'Copy Routine Link',
      adm_heading: 'Admission Notice — Admissions Open (2027)',
      adm_classes_badge: 'Shishu – Class 3',
      adm_time_label: 'Admission Hours',
      adm_time_val: '9:00 AM – 12:00 PM (Saturday–Thursday)',
      adm_start_label: 'Official Classes Start',
      adm_start_val: '15 January 2027',
      adm_intro: 'Admissions are open for Shishu Class (formerly Play/Nursery), Class 1, Class 2, and Class 3. (Passing Shishu students advance to Class 1; failing students move to Nursery.)',
      adm_fee_heading: 'Official Fee Structure',
      fee_col_type: 'Fee Type',
      fee_col_amount: 'Amount',
      adm_docs_heading: 'Required Documents',
      adm_scholarship: 'Special Support: Fee waivers and scholarships are available for orphan, underprivileged, and meritorious students.',
      adm_contact: 'Contact: 01841722228 (Phone & WhatsApp) · Beside Nunu Chowdhury Bari Jame Mosque, Chhadaha, Satkania, Chattogram',
      notice_exam_heading: '2027 Examination Schedule & Holiday Calendar',
      reexam_title: 'Class 3 Board Re-Exam:',
      reexam_body: 'Friday, 8 January 2027 (for 2026 Pending students).',
      holiday_cal_title: 'Annual Holiday Calendar:',
      holiday_cal_body: 'Weekly holiday every Friday (Madrasa closed). Public and religious holiday dates are announced via official notices.',
      notices_board_heading: 'Official Notice Board',
      rules_heading: 'Madrasa Rules & Director’s Advice',
      rules_morning_lbl: 'Morning Classes (All Classes)',
      rules_morning_val: 'Sat–Thu: 8:30 AM – 1:00 PM',
      rules_afternoon_lbl: 'Afternoon Classes (Classes 2 & 3)',
      rules_afternoon_val: '2:30 – 3:10 PM (English) & 3:11 – 3:50 PM (Math)',
      rules_class_title: 'Classes & Promotion Rules',
      rules_class_body: 'Classes: Shishu Class (formerly Play/Nursery), Class 1, Class 2, and Class 3. Passing Shishu students advance to Class 1, and failing students move to Nursery. Weekly holiday every Friday.',
      nasihat_heading: 'Director’s 10 Guidelines (For Shishu to Class 3 Students)',
      rules_contact: 'Contact: 01841722228 · Beside Nunu Chowdhury Bari Jame Mosque, Chhadaha, Satkania, Chattogram',
      footer_text: 'Darut Taqwa Nurani Madrasa · Beside Nunu Chowdhury Bari Jame Mosque, Chhadaha, Satkania, Chattogram · Contact: 01841722228',
      err_unpublished: 'Results for this exam have not been published yet',
      err_not_found: 'No result found for this roll number',
      err_select_class: 'Please select a class',
      err_load_fail: 'Failed to load results. Please try again.',
      toast_copied: 'Result link copied.',
      toast_routine_copied: 'Class routine link copied.',
      toast_copy_fail: 'Could not copy link.',
      toast_share_fallback: 'Result link copied — you can now share it anywhere.',
      ticker_text:
        '📢 ADMISSION RUNNING (Shishu – Class 3) · Hours: 9:00 AM – 12:00 PM · Classes Start: 15 Jan 2027 · Contact: 01841722228 ✦ Class 3 Re-Exam: Friday, 8 Jan 2027 ✦ 2027 Two-Shift Routine (Classes 2–3): Morning 8:30 AM–1:00 PM & Afternoon 2:30–3:10 PM English (Monjur), 3:11–3:50 PM Math (Ayat) ✦ Monthly Tests 2027 (Full 50, Pass 17): Feb, Mar, May, Jun, Jul, Sep, Oct, Nov 2027 (exact dates via notice) ✦ 1st Term: Apr 2027 (100/33) ✦ 2nd Term: Aug 2027 (100/33) ✦ Annual Exam: Dec 2027 (100/33) ✦ Weekly Holiday: Every Friday ✦',
    },
  };

  const EN_TO_BN = { '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪', '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯' };
  const BN_TO_EN = { '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9' };

  let currentLang = 'bn';
  let activeTab = 'results';
  let lastResult = null;
  let toastTimer = null;
  let routineToastTimer = null;
  let dataPromise = null;

  function toBnDigits(value) {
    return String(value).replace(/[0-9]/g, (d) => EN_TO_BN[d]);
  }

  function toEnDigits(value) {
    return String(value).replace(/[০-৯]/g, (d) => BN_TO_EN[d]);
  }

  function fmtNum(value) {
    return currentLang === 'bn' ? toBnDigits(value) : String(value);
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.bn[key] || key;
  }

  function normalizeRoll(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return null;
    const ascii = toEnDigits(trimmed);
    if (!/^\d+$/.test(ascii)) return null;
    const num = Number.parseInt(ascii, 10);
    if (!Number.isSafeInteger(num) || num <= 0) return null;
    return num;
  }

  function resolveClassKey(raw) {
    if (!raw) return '';
    const trimmed = String(raw).trim();
    return CLASS_ALIASES[trimmed.toLowerCase()] || CLASS_ALIASES[trimmed] || '';
  }

  function formatMerit(merit) {
    if (merit === null || merit === undefined) return '';
    if (typeof merit === 'string') return merit.trim();
    if (typeof merit === 'number' && Number.isFinite(merit)) {
      if (currentLang === 'en') {
        const mod100 = merit % 100;
        if (mod100 >= 11 && mod100 <= 13) return `${merit}th`;
        const mod10 = merit % 10;
        if (mod10 === 1) return `${merit}st`;
        if (mod10 === 2) return `${merit}nd`;
        if (mod10 === 3) return `${merit}rd`;
        return `${merit}th`;
      }
      const ordinals = { 1: '১ম', 2: '২য়', 3: '৩য়', 4: '৪র্থ', 5: '৫ম', 6: '৬ষ্ঠ', 7: '৭ম', 8: '৮ম', 9: '৯ম', 10: '১০ম' };
      return ordinals[merit] || `${toBnDigits(merit)}তম`;
    }
    return String(merit).trim();
  }

  function computeSubjectGrade(mark, fullMark, passMark) {
    if (typeof mark !== 'number' || !Number.isFinite(mark)) return '—';
    if (mark < passMark) return 'F';
    const pct = (mark / fullMark) * 100;
    if (pct >= 80) return 'A+';
    if (pct >= 70) return 'A';
    if (pct >= 60) return 'A-';
    if (pct >= 50) return 'B';
    if (pct >= 40) return 'C';
    return 'D';
  }

  function gradeStyleClass(grade) {
    if (grade === 'Pending') return 'grade-pending';
    if (grade === 'A+' || grade === 'A') return 'grade-top';
    if (grade === 'A-' || grade === 'B') return 'grade-good';
    if (grade === 'F') return 'grade-fail';
    return 'grade-mid';
  }

  function computeResultStatus(grade) {
    if (grade === 'Pending') return { label: 'Pending', cls: 'grade-pending' };
    if (grade === 'F') return { label: currentLang === 'bn' ? 'অকৃতকার্য' : 'Failed', cls: 'grade-fail' };
    return { label: currentLang === 'bn' ? 'উত্তীর্ণ' : 'Passed', cls: 'grade-top' };
  }

  /**
   * Consistent Promotion Handling:
   * - Passing Shishu (and legacy 2026 Nursery entry class) -> Class 1
   * - Failing Shishu (and legacy 2026 Nursery entry class) -> Nursery
   * - Class 1 pass -> Class 2; fail -> Class 1
   * - Class 2 pass -> Class 3; fail -> Class 2
   * - Class 3 Pending -> Re-exam notice; pass -> Completed Class 3
   */
  function getPromotionOutcome(classKey, grade) {
    const isBn = currentLang === 'bn';
    if (grade === 'Pending') {
      return {
        text: isBn
          ? 'Pending — রি-এক্সাম: শুক্রবার, ৮ জানুয়ারি ২০২৭'
          : 'Pending — Re-exam: Friday, 8 January 2027',
        isFail: true,
      };
    }

    const passed = grade !== 'F';

    if (classKey === 'shishu' || classKey === 'nursery') {
      if (passed) {
        return {
          text: isBn ? 'উত্তীর্ণ → ১ম শ্রেণিতে উন্নীত' : 'Passed → Promoted to Class 1',
          isFail: false,
        };
      }
      return {
        text: isBn ? 'অনুত্তীর্ণ → নার্সারিতে যাবে' : 'Failed → Moves to Nursery',
        isFail: true,
      };
    }

    if (classKey === 'class1') {
      return passed
        ? { text: isBn ? 'উত্তীর্ণ → ২য় শ্রেণিতে উন্নীত' : 'Passed → Promoted to Class 2', isFail: false }
        : { text: isBn ? 'অনুত্তীর্ণ → ১ম শ্রেণি (একই শ্রেণি)' : 'Failed → Remains in Class 1', isFail: true };
    }

    if (classKey === 'class2') {
      return passed
        ? { text: isBn ? 'উত্তীর্ণ → ৩য় শ্রেণিতে উন্নীত' : 'Passed → Promoted to Class 3', isFail: false }
        : { text: isBn ? 'অনুত্তীর্ণ → ২য় শ্রেণি (একই শ্রেণি)' : 'Failed → Remains in Class 2', isFail: true };
    }

    if (classKey === 'class3') {
      return passed
        ? { text: isBn ? 'উত্তীর্ণ (৩য় শ্রেণি বোর্ড পরীক্ষা সম্পন্ন)' : 'Passed (Class 3 Board Exam Completed)', isFail: false }
        : { text: isBn ? 'অনুত্তীর্ণ' : 'Failed', isFail: true };
    }

    return { text: '—', isFail: false };
  }

  function loadResultsData() {
    if (!dataPromise) {
      dataPromise = fetch('./results.json', { cache: 'no-cache' })
        .then((resp) => {
          if (!resp.ok) throw new Error('HTTP ' + resp.status);
          return resp.json();
        })
        .catch((err) => {
          dataPromise = null;
          throw err;
        });
    }
    return dataPromise;
  }

  // DOM References
  const langToggle = document.getElementById('lang-toggle');
  const langToggleLabel = document.getElementById('lang-toggle-label');
  const tickerContent1 = document.getElementById('ticker-content-1');
  const tickerContent2 = document.getElementById('ticker-content-2');

  const navTabs = Array.from(document.querySelectorAll('.nav-tab'));
  const tabPanels = {
    results: document.getElementById('tab-results'),
    routine: document.getElementById('tab-routine'),
    admission: document.getElementById('tab-admission'),
    notices: document.getElementById('tab-notices'),
    rules: document.getElementById('tab-rules'),
  };

  const form = document.getElementById('result-form');
  const examSelect = document.getElementById('exam-select');
  const yearSelect = document.getElementById('year-select');
  const classSelect = document.getElementById('class-select');
  const rollInput = document.getElementById('roll-input');
  const resetBtn = document.getElementById('reset-btn');
  const searchBtn = document.getElementById('search-btn');

  const errorBox = document.getElementById('error-box');
  const errorMark = document.getElementById('error-mark');
  const errorMessage = document.getElementById('error-message');
  const resultCard = document.getElementById('result-card');

  const resMadrasa = document.getElementById('res-madrasa');
  const resAddress = document.getElementById('res-address');
  const resExam = document.getElementById('res-exam');
  const resExamShort = document.getElementById('res-exam-short');
  const resName = document.getElementById('res-name');
  const resClass = document.getElementById('res-class');
  const resRoll = document.getElementById('res-roll');
  const resYear = document.getElementById('res-year');

  const pendingBanner = document.getElementById('pending-banner');
  const pendingText = document.getElementById('pending-text');
  const marksTbody = document.getElementById('marks-tbody');
  const tfootFull = document.getElementById('tfoot-full');
  const tfootTotal = document.getElementById('tfoot-total');
  const tfootGrade = document.getElementById('tfoot-grade');

  const summaryGrid = document.getElementById('summary-grid');
  const resTotal = document.getElementById('res-total');
  const resAverage = document.getElementById('res-average');
  const resGrade = document.getElementById('res-grade');
  const meritItem = document.getElementById('merit-item');
  const resMerit = document.getElementById('res-merit');
  const resStatus = document.getElementById('res-status');
  const promoBox = document.getElementById('promotion-outcome-box');
  const resPromotion = document.getElementById('res-promotion');

  const printBtn = document.getElementById('print-btn');
  const copyBtn = document.getElementById('copy-btn');
  const copyBtnText = document.getElementById('copy-btn-text');
  const shareBtn = document.getElementById('share-btn');
  const toastMsg = document.getElementById('toast-msg');

  const morningRoutineTbody = document.getElementById('morning-routine-tbody');
  const afternoonRoutineTbody = document.getElementById('afternoon-routine-tbody');
  const policyList = document.getElementById('policy-list');
  const printRoutineBtn = document.getElementById('print-routine-btn');
  const copyRoutineBtn = document.getElementById('copy-routine-btn');
  const copyRoutineText = document.getElementById('copy-routine-text');
  const routineToastMsg = document.getElementById('routine-toast-msg');

  const feesTbody = document.getElementById('fees-tbody');
  const admDocsList = document.getElementById('adm-docs-list');
  const examCalendarTbody = document.getElementById('exam-calendar-tbody');
  const noticesList = document.getElementById('notices-list');
  const nasihatList = document.getElementById('nasihat-list');

  function populateDropdowns() {
    const prevExam = examSelect.value || 'annual';
    const prevYear = yearSelect.value || '2026';
    const prevClass = classSelect.value || '';

    examSelect.innerHTML = '';
    EXAMS.forEach((ex) => {
      const opt = document.createElement('option');
      opt.value = ex.key;
      opt.textContent = currentLang === 'bn' ? ex.bn : ex.en;
      if (ex.key === prevExam) opt.selected = true;
      examSelect.appendChild(opt);
    });

    yearSelect.innerHTML = '';
    SUPPORTED_YEARS.forEach((yr) => {
      const opt = document.createElement('option');
      opt.value = yr;
      opt.textContent = fmtNum(yr);
      if (yr === prevYear) opt.selected = true;
      yearSelect.appendChild(opt);
    });

    populateClassDropdown(yearSelect.value, prevClass);
  }

  function populateClassDropdown(year, preserveValue) {
    const isHistorical2026 = year === '2026';
    const options = isHistorical2026
      ? [
          { value: '', label: t('select_class') },
          {
            value: 'nursery',
            label: currentLang === 'bn'
              ? 'নার্সারি (২০২৬ — বর্তমান শিশু শ্রেণি)'
              : 'Nursery (2026 — now Shishu Class)',
          },
          { value: 'class1', label: CLASS_LABELS.class1[currentLang] },
          { value: 'class2', label: CLASS_LABELS.class2[currentLang] },
          { value: 'class3', label: CLASS_LABELS.class3[currentLang] },
        ]
      : [
          { value: '', label: t('select_class') },
          { value: 'shishu', label: CLASS_LABELS.shishu[currentLang] },
          {
            value: 'nursery',
            label: currentLang === 'bn'
              ? 'নার্সারি (অনুত্তীর্ণদের জন্য)'
              : 'Nursery (For Non-Promoted)',
          },
          { value: 'class1', label: CLASS_LABELS.class1[currentLang] },
          { value: 'class2', label: CLASS_LABELS.class2[currentLang] },
          { value: 'class3', label: CLASS_LABELS.class3[currentLang] },
        ];

    classSelect.innerHTML = '';
    let matched = false;
    options.forEach((o) => {
      const opt = document.createElement('option');
      opt.value = o.value;
      opt.textContent = o.label;
      if (preserveValue && o.value === preserveValue) {
        opt.selected = true;
        matched = true;
      }
      classSelect.appendChild(opt);
    });

    // Seamless compatibility if user switches year between 2026 and 2027 with shishu/nursery selected
    if (!matched && preserveValue === 'shishu' && isHistorical2026) {
      classSelect.value = 'nursery';
    } else if (!matched && preserveValue === 'nursery' && !isHistorical2026) {
      classSelect.value = 'shishu';
    }
  }

  function renderStaticSections() {
    const isBn = currentLang === 'bn';

    // Ticker
    const tick = t('ticker_text');
    tickerContent1.textContent = tick;
    tickerContent2.textContent = tick;

    // Morning Routine
    morningRoutineTbody.innerHTML = '';
    MORNING_ROUTINE.forEach((row) => {
      const tr = document.createElement('tr');
      const tdCls = document.createElement('td');
      tdCls.className = 'subj-cell';
      tdCls.textContent = isBn ? row.classBn : row.classEn;

      const tdTime = document.createElement('td');
      tdTime.className = 'num-cell';
      tdTime.textContent = isBn ? row.timeBn : row.timeEn;

      const tdTeacher = document.createElement('td');
      tdTeacher.textContent = isBn ? row.teacherBn : row.teacherEn;

      tr.appendChild(tdCls);
      tr.appendChild(tdTime);
      tr.appendChild(tdTeacher);
      morningRoutineTbody.appendChild(tr);
    });

    // Afternoon Routine (Classes 2 & 3)
    afternoonRoutineTbody.innerHTML = '';
    AFTERNOON_ROUTINE.forEach((row) => {
      const tr = document.createElement('tr');
      const tdTime = document.createElement('td');
      tdTime.className = 'num-cell bold-cell';
      tdTime.textContent = isBn ? row.timeBn : row.timeEn;

      const tdSubj = document.createElement('td');
      tdSubj.className = 'subj-cell';
      tdSubj.textContent = isBn ? row.subjectBn : row.subjectEn;

      const tdTeacher = document.createElement('td');
      tdTeacher.textContent = isBn ? row.teacherBn : row.teacherEn;

      const tdClasses = document.createElement('td');
      tdClasses.className = 'num-cell bold-cell';
      tdClasses.textContent = isBn ? row.classesBn : row.classesEn;

      tr.appendChild(tdTime);
      tr.appendChild(tdSubj);
      tr.appendChild(tdTeacher);
      tr.appendChild(tdClasses);
      afternoonRoutineTbody.appendChild(tr);
    });

    // Promotion Policy List
    policyList.innerHTML = '';
    PROMOTION_POLICY[currentLang].forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      policyList.appendChild(li);
    });

    // Fees Table
    feesTbody.innerHTML = '';
    FEES_TABLE.forEach((row) => {
      const tr = document.createElement('tr');
      const tdType = document.createElement('td');
      tdType.className = 'subj-cell';
      tdType.textContent = isBn ? row.typeBn : row.typeEn;

      const tdAmt = document.createElement('td');
      tdAmt.className = 'num-cell bold-cell';
      tdAmt.textContent = isBn ? row.amountBn : row.amountEn;

      tr.appendChild(tdType);
      tr.appendChild(tdAmt);
      feesTbody.appendChild(tr);
    });

    // Admission Docs
    admDocsList.innerHTML = '';
    ADMISSION_DOCS[currentLang].forEach((doc) => {
      const li = document.createElement('li');
      li.textContent = doc;
      admDocsList.appendChild(li);
    });

    // Exam Calendar Table
    examCalendarTbody.innerHTML = '';
    EXAMS.forEach((ex, idx) => {
      const tr = document.createElement('tr');
      const tdSl = document.createElement('td');
      tdSl.className = 'sl-cell';
      tdSl.textContent = fmtNum(idx + 1);

      const tdName = document.createElement('td');
      tdName.className = 'subj-cell';
      tdName.textContent = isBn ? ex.bn : ex.en;

      const tdDate = document.createElement('td');
      tdDate.className = 'num-cell';
      tdDate.textContent = isBn ? ex.dateBn : ex.dateEn;

      const tdFull = document.createElement('td');
      tdFull.className = 'num-cell';
      tdFull.textContent = fmtNum(ex.fullMark);

      const tdPass = document.createElement('td');
      tdPass.className = 'num-cell';
      tdPass.textContent = fmtNum(ex.passMark);

      tr.appendChild(tdSl);
      tr.appendChild(tdName);
      tr.appendChild(tdDate);
      tr.appendChild(tdFull);
      tr.appendChild(tdPass);
      examCalendarTbody.appendChild(tr);
    });

    // Notices Board
    noticesList.innerHTML = '';
    NOTICES_DATA.forEach((n) => {
      const div = document.createElement('article');
      div.className = 'notice-item';
      const h4 = document.createElement('h4');
      h4.textContent = isBn ? n.titleBn : n.titleEn;
      const meta = document.createElement('div');
      meta.className = 'notice-meta';
      meta.textContent = isBn ? n.dateBn : n.dateEn;
      const p = document.createElement('p');
      p.textContent = isBn ? n.bodyBn : n.bodyEn;
      div.appendChild(h4);
      div.appendChild(meta);
      div.appendChild(p);
      noticesList.appendChild(div);
    });

    // Nasihat List
    nasihatList.innerHTML = '';
    NASIHAT_LIST[currentLang].forEach((txt) => {
      const li = document.createElement('li');
      li.textContent = txt;
      nasihatList.appendChild(li);
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'bn';
    document.documentElement.lang = currentLang;
    langToggleLabel.textContent = currentLang === 'bn' ? 'English' : 'বাংলা';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && I18N[currentLang][key]) {
        el.textContent = I18N[currentLang][key];
      }
    });

    rollInput.placeholder = t('roll_placeholder');
    populateDropdowns();
    renderStaticSections();

    if (lastResult) {
      renderResult(lastResult, false);
    }
  }

  function setActiveTab(tabName, updateHash) {
    if (!tabPanels[tabName]) return;
    activeTab = tabName;
    navTabs.forEach((btn) => {
      const isAct = btn.dataset.tab === tabName;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-current', isAct ? 'page' : 'false');
    });
    Object.keys(tabPanels).forEach((key) => {
      tabPanels[key].classList.toggle('hidden', key !== tabName);
    });
    if (updateHash) {
      const url = new URL(window.location.href);
      url.hash = tabName;
      window.history.replaceState({}, '', url.toString());
    }
  }

  function showToast(el, text, isRoutine) {
    if (isRoutine) {
      if (routineToastTimer) clearTimeout(routineToastTimer);
      el.textContent = text;
      el.classList.remove('hidden');
      routineToastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
    } else {
      if (toastTimer) clearTimeout(toastTimer);
      el.textContent = text;
      el.classList.remove('hidden');
      toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
    }
  }

  function showNotice(message, isUnpublished) {
    lastResult = null;
    resultCard.classList.add('hidden');
    errorBox.classList.toggle('notice-info', Boolean(isUnpublished));
    errorMark.textContent = isUnpublished ? 'i' : '!';
    errorMessage.textContent = message;
    errorBox.classList.remove('hidden');
  }

  function renderResult(payload, shouldScroll) {
    lastResult = payload;
    errorBox.classList.add('hidden');

    const examMeta = EXAM_MAP[payload.examKey];
    const examLabel = examMeta ? (currentLang === 'bn' ? examMeta.bn : examMeta.en) : payload.examName;
    const classLabel =
      payload.year === '2026' && payload.storageClassKey === 'nursery'
        ? (currentLang === 'bn' ? 'নার্সারি (২০২৬)' : 'Nursery (2026)')
        : (CLASS_LABELS[payload.storageClassKey] ? CLASS_LABELS[payload.storageClassKey][currentLang] : payload.className);

    resMadrasa.textContent = currentLang === 'bn' ? payload.madrasa : t('madrasa_name');
    resAddress.textContent = currentLang === 'bn' ? payload.address : t('madrasa_address');
    resExam.textContent = `${examLabel} — ${fmtNum(payload.year)}`;
    resExamShort.textContent = examLabel;
    resName.textContent = payload.student.name;
    resClass.textContent = classLabel;
    resRoll.textContent = fmtNum(payload.student.roll);
    resYear.textContent = fmtNum(payload.year);

    if (payload.pendingNotice) {
      pendingText.textContent = payload.pendingNotice;
      pendingBanner.classList.remove('hidden');
    } else {
      pendingText.textContent = '';
      pendingBanner.classList.add('hidden');
    }

    marksTbody.innerHTML = '';
    payload.subjects.forEach((subject, idx) => {
      const tr = document.createElement('tr');

      const tdSl = document.createElement('td');
      tdSl.className = 'sl-cell';
      tdSl.textContent = fmtNum(idx + 1);

      const tdSubj = document.createElement('td');
      tdSubj.className = 'subj-cell';
      tdSubj.textContent = subject;

      const tdFull = document.createElement('td');
      tdFull.className = 'num-cell';
      tdFull.textContent = fmtNum(payload.fullMarkPerSubject);

      const tdPass = document.createElement('td');
      tdPass.className = 'num-cell';
      tdPass.textContent = fmtNum(payload.passMarkPerSubject);

      const tdMark = document.createElement('td');
      tdMark.className = 'num-cell mark-val';
      const rawMark = payload.student.marks[subject];
      if (typeof rawMark === 'number' && Number.isFinite(rawMark)) {
        tdMark.textContent = fmtNum(rawMark);
      } else if (rawMark !== undefined && rawMark !== null && String(rawMark).trim() !== '') {
        tdMark.textContent = String(rawMark);
      } else {
        tdMark.textContent = '—';
      }

      const tdGrade = document.createElement('td');
      tdGrade.className = 'num-cell';
      const subjGrade = computeSubjectGrade(rawMark, payload.fullMarkPerSubject, payload.passMarkPerSubject);
      const gSpan = document.createElement('span');
      gSpan.className = `subj-grade ${subjGrade === '—' ? 'grade-mid' : gradeStyleClass(subjGrade)}`;
      gSpan.textContent = subjGrade;
      tdGrade.appendChild(gSpan);

      tr.appendChild(tdSl);
      tr.appendChild(tdSubj);
      tr.appendChild(tdFull);
      tr.appendChild(tdPass);
      tr.appendChild(tdMark);
      tr.appendChild(tdGrade);
      marksTbody.appendChild(tr);
    });

    tfootFull.textContent = fmtNum(payload.fullTotalMarks);
    tfootTotal.textContent = fmtNum(payload.student.total);
    tfootGrade.textContent = payload.student.grade;

    resTotal.textContent = `${fmtNum(payload.student.total)} / ${fmtNum(payload.fullTotalMarks)}`;
    resAverage.textContent = fmtNum(payload.student.average);

    resGrade.textContent = payload.student.grade;
    resGrade.className = `grade-pill ${gradeStyleClass(payload.student.grade)}`;

    const meritDisplay = formatMerit(payload.student.merit);
    if (meritDisplay) {
      resMerit.textContent = meritDisplay;
      meritItem.classList.remove('hidden');
      summaryGrid.classList.remove('cols-4');
      summaryGrid.classList.add('cols-5');
    } else {
      resMerit.textContent = '';
      meritItem.classList.add('hidden');
      summaryGrid.classList.remove('cols-5');
      summaryGrid.classList.add('cols-4');
    }

    const statusObj = computeResultStatus(payload.student.grade);
    resStatus.textContent = statusObj.label;
    resStatus.className = `status-pill ${statusObj.cls}`;

    const promo = getPromotionOutcome(payload.storageClassKey, payload.student.grade);
    resPromotion.textContent = promo.text;
    promoBox.classList.toggle('promo-fail', promo.isFail);

    resultCard.classList.remove('hidden');
    if (shouldScroll) {
      resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function buildShareUrl() {
    const url = new URL(window.location.href);
    url.search = '';
    url.hash = 'results';
    if (lastResult) {
      url.searchParams.set('year', lastResult.year);
      url.searchParams.set('exam', lastResult.examKey);
      url.searchParams.set('class', lastResult.storageClassKey);
      url.searchParams.set('roll', String(lastResult.student.roll));
    }
    return url.toString();
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  async function lookupResult(year, examKey, cls, rawRoll, updateHistory) {
    const examMeta = EXAM_MAP[examKey];
    if (!examMeta) {
      showNotice(t('err_unpublished'), true);
      return;
    }

    searchBtn.disabled = true;
    const btnLabel = searchBtn.querySelector('.btn-label');
    if (btnLabel) btnLabel.textContent = t('btn_searching');

    try {
      const data = await loadResultsData();
      const yearObj = data.years && data.years[year];
      const examObj = yearObj && yearObj[examKey];

      const hasPublishedClasses =
        examObj &&
        examObj.classes &&
        Object.keys(examObj.classes).some(
          (k) => Array.isArray(examObj.classes[k].students) && examObj.classes[k].students.length > 0
        );

      if (!hasPublishedClasses) {
        showNotice(t('err_unpublished'), true);
        return;
      }

      const requestedClassKey = resolveClassKey(cls);
      if (!requestedClassKey) {
        showNotice(t('err_select_class'), false);
        return;
      }

      // Non-destructive compatibility mapping:
      // For historical 2026 data, if 'shishu' is requested and 'shishu' isn't in 2026 JSON,
      // safely map to the intact legacy 'nursery' records without modifying 2026 data.
      let storageClassKey = requestedClassKey;
      if (!examObj.classes[storageClassKey] && requestedClassKey === 'shishu' && examObj.classes.nursery) {
        storageClassKey = 'nursery';
      } else if (!examObj.classes[storageClassKey] && requestedClassKey === 'nursery' && examObj.classes.shishu) {
        storageClassKey = 'shishu';
      }

      const clsObj = examObj.classes[storageClassKey];
      if (!clsObj || !Array.isArray(clsObj.students) || clsObj.students.length === 0) {
        showNotice(t('err_unpublished'), true);
        return;
      }

      const rollNum = normalizeRoll(rawRoll);
      if (rollNum === null) {
        showNotice(t('err_not_found'), false);
        return;
      }

      const found = clsObj.students.find((s) => s.roll === rollNum);
      if (!found) {
        showNotice(t('err_not_found'), false);
        return;
      }

      const subjects = Array.isArray(clsObj.subjects) ? clsObj.subjects : [];
      const safeMarks = {};
      subjects.forEach((subj) => {
        if (found.marks && Object.prototype.hasOwnProperty.call(found.marks, subj)) {
          safeMarks[subj] = found.marks[subj];
        }
      });

      const fullMarkPerSubject = examObj.fullMarkPerSubject || examMeta.fullMark;
      const passMarkPerSubject = examObj.passMarkPerSubject || examMeta.passMark;
      const isPendingBoard =
        year === '2026' && examKey === 'annual' && storageClassKey === 'class3' && found.grade === 'Pending';

      const payload = {
        madrasa: data.madrasa || 'দারুত তাকওয়া নূরানী মাদ্রাসা',
        address: data.address || 'নুনু চৌধুরী বাড়ি জামে মসজিদ সংলগ্ন, ছদাহা, সাতকানিয়া, চট্টগ্রাম',
        year,
        examKey,
        examName: examObj.examName || examMeta.bn,
        storageClassKey,
        className: CLASS_LABELS[storageClassKey] ? CLASS_LABELS[storageClassKey].bn : storageClassKey,
        fullMarkPerSubject,
        passMarkPerSubject,
        fullTotalMarks: subjects.length * fullMarkPerSubject,
        subjects,
        student: {
          roll: found.roll,
          name: found.name,
          marks: safeMarks,
          total: found.total,
          average: found.average,
          grade: found.grade,
          merit: found.merit !== undefined && found.merit !== null ? found.merit : '',
        },
        pendingNotice: isPendingBoard
          ? 'Pending — রি-এক্সাম: শুক্রবার, ৮ জানুয়ারি ২০২৭'
          : null,
      };

      renderResult(payload, true);

      if (updateHistory) {
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.set('year', payload.year);
        nextUrl.searchParams.set('exam', payload.examKey);
        nextUrl.searchParams.set('class', payload.storageClassKey);
        nextUrl.searchParams.set('roll', String(payload.student.roll));
        nextUrl.hash = 'results';
        window.history.replaceState({}, '', nextUrl.toString());
      }
    } catch (_err) {
      showNotice(t('err_load_fail'), false);
    } finally {
      searchBtn.disabled = false;
      if (btnLabel) btnLabel.textContent = t('btn_search');
    }
  }

  // Event Listeners
  navTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveTab(btn.dataset.tab, true);
    });
  });

  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'bn' ? 'en' : 'bn');
  });

  yearSelect.addEventListener('change', () => {
    populateClassDropdown(yearSelect.value, classSelect.value);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    lookupResult(yearSelect.value, examSelect.value, classSelect.value, rollInput.value, true);
  });

  resetBtn.addEventListener('click', () => {
    examSelect.value = 'annual';
    yearSelect.value = '2026';
    populateClassDropdown('2026', '');
    rollInput.value = '';
    lastResult = null;
    errorBox.classList.add('hidden');
    resultCard.classList.add('hidden');
    const cleanUrl = new URL(window.location.href);
    cleanUrl.search = '';
    cleanUrl.hash = 'results';
    window.history.replaceState({}, '', cleanUrl.toString());
    classSelect.focus();
  });

  printBtn.addEventListener('click', () => {
    document.body.classList.remove('print-routine');
    document.body.classList.add('print-marksheet');
    window.print();
  });

  printRoutineBtn.addEventListener('click', () => {
    document.body.classList.remove('print-marksheet');
    document.body.classList.add('print-routine');
    window.print();
  });

  window.addEventListener('afterprint', () => {
    document.body.classList.remove('print-marksheet', 'print-routine');
  });

  copyBtn.addEventListener('click', async () => {
    const shareUrl = buildShareUrl();
    try {
      await copyTextToClipboard(shareUrl);
      copyBtnText.textContent = t('btn_copied');
      showToast(toastMsg, t('toast_copied'), false);
      setTimeout(() => {
        copyBtnText.textContent = t('btn_copy');
      }, 2500);
    } catch (_err) {
      showToast(toastMsg, t('toast_copy_fail'), false);
    }
  });

  copyRoutineBtn.addEventListener('click', async () => {
    const url = new URL(window.location.href);
    url.search = '';
    url.hash = 'routine';
    try {
      await copyTextToClipboard(url.toString());
      copyRoutineText.textContent = t('btn_copied');
      showToast(routineToastMsg, t('toast_routine_copied'), true);
      setTimeout(() => {
        copyRoutineText.textContent = t('btn_copy_routine');
      }, 2500);
    } catch (_err) {
      showToast(routineToastMsg, t('toast_copy_fail'), true);
    }
  });

  shareBtn.addEventListener('click', async () => {
    const shareUrl = buildShareUrl();
    const title = lastResult
      ? `${lastResult.student.name} — ${lastResult.examName} ${fmtNum(lastResult.year)} | ${lastResult.madrasa}`
      : t('header_subtitle');
    const text = lastResult
      ? `${lastResult.madrasa} (${lastResult.examName} ${fmtNum(lastResult.year)})\n${t('ms_student_name')}: ${lastResult.student.name}\n${t('ms_class')}: ${lastResult.className}, ${t('ms_roll')}: ${fmtNum(lastResult.student.roll)}\n${t('sum_total')}: ${fmtNum(lastResult.student.total)}/${fmtNum(lastResult.fullTotalMarks)}, ${t('sum_grade')}: ${lastResult.student.grade}`
      : title;

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: shareUrl });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    try {
      await copyTextToClipboard(shareUrl);
      showToast(toastMsg, t('toast_share_fallback'), false);
    } catch (_err) {
      showToast(toastMsg, t('toast_copy_fail'), false);
    }
  });

  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace(/^#/, '');
    if (tabPanels[h] && h !== activeTab) {
      setActiveTab(h, false);
    }
  });

  // Initial Setup
  applyLanguage('bn');
  loadResultsData().catch(() => {});

  // Deep link handling (?year=...&exam=...&class=...&roll=... and #routine / #admission / #notices / #rules)
  const params = new URLSearchParams(window.location.search);
  const initYear = params.get('year');
  const initExam = params.get('exam');
  const initClass = params.get('class');
  const initRoll = params.get('roll');
  const initHash = window.location.hash.replace(/^#/, '');

  if (initYear && SUPPORTED_YEARS.includes(initYear)) {
    yearSelect.value = initYear;
    populateClassDropdown(initYear, '');
  }
  if (initExam && EXAM_MAP[initExam]) {
    examSelect.value = initExam;
  }
  if (initClass) {
    const resolved = resolveClassKey(initClass);
    if (resolved) {
      if (yearSelect.value === '2026' && resolved === 'shishu') {
        classSelect.value = 'nursery';
      } else {
        classSelect.value = resolved;
      }
    }
  }

  if (initClass && initRoll) {
    setActiveTab('results', false);
    rollInput.value = initRoll;
    lookupResult(yearSelect.value, examSelect.value, initClass, initRoll, false);
  } else if (initHash && tabPanels[initHash]) {
    setActiveTab(initHash, false);
  } else {
    setActiveTab('results', false);
  }
})();
