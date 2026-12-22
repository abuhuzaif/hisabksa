// Destination: lib/i18n/community.ts
// Text for the "Why we built Hisaab KSA" mission section and the reviews / suggestions box
// shown above the footer on every page.
import type { Locale } from './index';

export type CommunityText = {
  badge: string;
  title: string;
  intro: string[];
  visionTitle: string;
  vision: { icon: string; title: string; text: string }[];
  checkTitle: string;
  checks: string[];
  checkCta: string;
  note: string;
  footerMission: string;
  // reviews & suggestions
  revBadge: string;
  revTitle: string;
  revText: string;
  revEmpty: string;
  revLoading: string;
  tabReview: string;
  tabSuggest: string;
  name: string;
  city: string;
  rating: string;
  reviewMsg: string;
  reviewPh: string;
  suggestMsg: string;
  suggestPh: string;
  contact: string;
  send: string;
  sending: string;
  reviewThanks: string;
  suggestThanks: string;
  error: string;
  tooShort: string;
  needName: string;
  needRating: string;
  wait: string;
  moderation: string;
  stars: string; // "{n} out of 5"
  adminPending: string;
  adminSuggestions: string;
  approve: string;
  remove: string;
  adminNone: string;
};

const en: CommunityText = {
  badge: 'OUR MISSION',
  title: 'Why we built Hisaab KSA',
  intro: [
    'Many expatriates want to start a business in Saudi Arabia. A legal route exists, but the rules are spread across many government portals and they change often.',
    'Because of this confusion, many people pay “agents” and “consultants” thousands of riyals for information that is free. Some fall for false promises, and some are pushed into illegal Tasattur (cover) arrangements that can cost them everything.',
    'We built this website and app so that anyone who wants to do business in Saudi Arabia gets clear, honest, step-by-step guidance. It is free, in English, Arabic and Urdu.',
  ],
  visionTitle: 'Our vision',
  vision: [
    {
      icon: '🧭',
      title: 'Clear guidance',
      text: 'Every step, from the MISA licence to ZATCA, GOSI and iqama, explained in simple words with links to official sources.',
    },
    {
      icon: '🛡️',
      title: 'No more being cheated',
      text: 'Know the real procedure and the government fees before you pay anyone, so no one can sell you what is free.',
    },
    {
      icon: '⚖️',
      title: 'Only the legal way',
      text: 'We show legal routes only. Never Tasattur: it can mean prison, heavy fines and losing your business.',
    },
    {
      icon: '🆓',
      title: 'Free for everyone',
      text: 'No sign-up and no hidden charges. Just open, read and calculate.',
    },
  ],
  checkTitle: 'Before you pay any agent or consultant',
  checks: [
    'Ask for a written list of every government fee and the agent’s own fee, shown separately.',
    'Check the fees and requirements yourself on the official portal (MISA, Ministry of Commerce, Balady, Qiwa, ZATCA).',
    'Make sure your licence, CR and bank account are in your own name and under your own control.',
    'Never pay for “guaranteed approval” or shortcuts. They do not exist.',
  ],
  checkCta: 'Read the free step-by-step guide →',
  note: 'Hisaab KSA is not a government website. Rules can change, so always confirm on the official portal.',
  footerMission: 'Our mission: free, honest guidance for every expatriate doing business in Saudi Arabia.',
  revBadge: 'REVIEWS & SUGGESTIONS',
  revTitle: 'What our users say',
  revText: 'Your experience helps other expatriates. Share a review, or tell us what we should add or fix.',
  revEmpty: 'No reviews yet. Be the first to share your experience.',
  revLoading: 'Loading reviews…',
  tabReview: '⭐ Write a review',
  tabSuggest: '💡 Send a suggestion',
  name: 'Your name',
  city: 'City (optional)',
  rating: 'Your rating',
  reviewMsg: 'Your review',
  reviewPh: 'How did Hisaab KSA help you?',
  suggestMsg: 'Your suggestion',
  suggestPh: 'What should we add, improve or correct?',
  contact: 'Email or WhatsApp (optional, only we will see it)',
  send: 'Send',
  sending: 'Sending…',
  reviewThanks: 'Thank you! Your review will appear here after a quick check.',
  suggestThanks: 'Thank you! We read every suggestion.',
  error: 'Could not send. Please check your internet and try again.',
  tooShort: 'Please write at least 10 characters.',
  needName: 'Please write your name.',
  needRating: 'Please choose a rating.',
  wait: 'Please wait a minute before sending again.',
  moderation: 'Reviews are checked before they are shown. Your name and city appear with your review.',
  stars: '{n} out of 5',
  adminPending: 'Pending reviews (admin)',
  adminSuggestions: 'Latest suggestions (admin)',
  approve: 'Approve',
  remove: 'Delete',
  adminNone: 'Nothing new.',
};

const ar: CommunityText = {
  badge: 'رسالتنا',
  title: 'لماذا أنشأنا حساب KSA؟',
  intro: [
    'كثير من المقيمين يرغبون في بدء نشاط تجاري في السعودية. الطريق النظامي موجود، لكن الأنظمة موزعة على منصات حكومية كثيرة وتتغير باستمرار.',
    'وبسبب هذا الالتباس يدفع كثيرون آلاف الريالات لـ«وسطاء» و«مستشارين» مقابل معلومات مجانية. بعضهم يقع ضحية وعود كاذبة، وبعضهم يُدفع إلى التستر التجاري المخالف الذي قد يكلّفه كل شيء.',
    'أنشأنا هذا الموقع والتطبيق ليحصل كل من يريد ممارسة الأعمال في السعودية على إرشاد واضح وصادق خطوة بخطوة، مجاناً وبالعربية والإنجليزية والأردية.',
  ],
  visionTitle: 'رؤيتنا',
  vision: [
    {
      icon: '🧭',
      title: 'إرشاد واضح',
      text: 'كل خطوة، من ترخيص وزارة الاستثمار إلى الزكاة والضريبة والتأمينات والإقامة، مشروحة بكلمات بسيطة مع روابط للمصادر الرسمية.',
    },
    {
      icon: '🛡️',
      title: 'لا مزيد من الاستغلال',
      text: 'اعرف الإجراءات الحقيقية والرسوم الحكومية قبل أن تدفع لأي أحد، حتى لا يبيعك أحد ما هو مجاني.',
    },
    {
      icon: '⚖️',
      title: 'الطريق النظامي فقط',
      text: 'نعرض الطرق النظامية فقط. لا للتستر أبداً، فقد يعني السجن والغرامات الكبيرة وخسارة نشاطك.',
    },
    {
      icon: '🆓',
      title: 'مجاني للجميع',
      text: 'بدون تسجيل وبدون رسوم مخفية. افتح واقرأ واحسب.',
    },
  ],
  checkTitle: 'قبل أن تدفع لأي وسيط أو مستشار',
  checks: [
    'اطلب قائمة مكتوبة بكل رسم حكومي وأتعاب الوسيط، كلٌّ على حدة.',
    'تحقق بنفسك من الرسوم والمتطلبات على المنصة الرسمية (وزارة الاستثمار، وزارة التجارة، بلدي، قوى، هيئة الزكاة).',
    'تأكد أن الترخيص والسجل التجاري والحساب البنكي باسمك وتحت تصرفك.',
    'لا تدفع أبداً مقابل «موافقة مضمونة» أو طرق مختصرة، فهي غير موجودة.',
  ],
  checkCta: 'اقرأ الدليل المجاني خطوة بخطوة ←',
  note: 'حساب KSA ليس موقعاً حكومياً. الأنظمة قد تتغير، فتأكد دائماً من المنصة الرسمية.',
  footerMission: 'رسالتنا: إرشاد مجاني وصادق لكل مقيم يمارس الأعمال في السعودية.',
  revBadge: 'التقييمات والاقتراحات',
  revTitle: 'ماذا يقول مستخدمونا',
  revText: 'تجربتك تساعد المقيمين الآخرين. شاركنا تقييمك، أو أخبرنا بما يجب أن نضيفه أو نصححه.',
  revEmpty: 'لا توجد تقييمات بعد. كن أول من يشارك تجربته.',
  revLoading: 'جارٍ تحميل التقييمات…',
  tabReview: '⭐ اكتب تقييماً',
  tabSuggest: '💡 أرسل اقتراحاً',
  name: 'اسمك',
  city: 'المدينة (اختياري)',
  rating: 'تقييمك',
  reviewMsg: 'تقييمك',
  reviewPh: 'كيف ساعدك حساب KSA؟',
  suggestMsg: 'اقتراحك',
  suggestPh: 'ما الذي يجب أن نضيفه أو نحسّنه أو نصححه؟',
  contact: 'البريد أو واتساب (اختياري، نراه نحن فقط)',
  send: 'إرسال',
  sending: 'جارٍ الإرسال…',
  reviewThanks: 'شكراً لك! سيظهر تقييمك هنا بعد مراجعة سريعة.',
  suggestThanks: 'شكراً لك! نحن نقرأ كل اقتراح.',
  error: 'تعذّر الإرسال. تحقق من الإنترنت وحاول مرة أخرى.',
  tooShort: 'يرجى كتابة 10 أحرف على الأقل.',
  needName: 'يرجى كتابة اسمك.',
  needRating: 'يرجى اختيار التقييم.',
  wait: 'يرجى الانتظار دقيقة قبل الإرسال مرة أخرى.',
  moderation: 'تتم مراجعة التقييمات قبل عرضها. يظهر اسمك ومدينتك مع تقييمك.',
  stars: '{n} من 5',
  adminPending: 'تقييمات بانتظار الموافقة (المشرف)',
  adminSuggestions: 'أحدث الاقتراحات (المشرف)',
  approve: 'موافقة',
  remove: 'حذف',
  adminNone: 'لا يوجد جديد.',
};

const ur: CommunityText = {
  badge: 'ہمارا مقصد',
  title: 'ہم نے حساب KSA کیوں بنایا؟',
  intro: [
    'بہت سے غیر ملکی سعودی عرب میں اپنا کاروبار شروع کرنا چاہتے ہیں۔ قانونی راستہ موجود ہے، لیکن قوانین بہت سی سرکاری ویب سائٹس پر بکھرے ہوئے ہیں اور اکثر بدلتے رہتے ہیں۔',
    'اسی الجھن کی وجہ سے بہت سے لوگ ”ایجنٹوں“ اور ”کنسلٹنٹس“ کو ہزاروں ریال اس معلومات کے لیے دے دیتے ہیں جو بالکل مفت ہے۔ کچھ جھوٹے وعدوں کا شکار ہو جاتے ہیں، اور کچھ کو غیر قانونی تستر (کسی اور کے نام پر کاروبار) میں دھکیل دیا جاتا ہے، جس میں سب کچھ ڈوب سکتا ہے۔',
    'ہم نے یہ ویب سائٹ اور ایپ اس لیے بنائی ہے کہ جو بھی سعودی عرب میں کاروبار کرنا چاہے، اسے صاف، سچی اور قدم بہ قدم رہنمائی ملے۔ بالکل مفت، اردو، عربی اور انگریزی میں۔',
  ],
  visionTitle: 'ہمارا وژن',
  vision: [
    {
      icon: '🧭',
      title: 'صاف رہنمائی',
      text: 'MISA لائسنس سے لے کر ZATCA، GOSI اور اقامہ تک ہر قدم آسان الفاظ میں، سرکاری ذرائع کے لنکس کے ساتھ۔',
    },
    {
      icon: '🛡️',
      title: 'اب کوئی دھوکا نہیں',
      text: 'کسی کو پیسے دینے سے پہلے اصل طریقہ اور سرکاری فیس خود جان لیں، تاکہ کوئی آپ کو مفت چیز بیچ نہ سکے۔',
    },
    {
      icon: '⚖️',
      title: 'صرف قانونی راستہ',
      text: 'ہم صرف قانونی راستے بتاتے ہیں۔ تستر کبھی نہیں، اس میں جیل، بھاری جرمانہ اور کاروبار ختم ہو سکتا ہے۔',
    },
    {
      icon: '🆓',
      title: 'سب کے لیے مفت',
      text: 'نہ سائن اپ، نہ کوئی چھپی فیس۔ بس کھولیں، پڑھیں اور حساب لگائیں۔',
    },
  ],
  checkTitle: 'کسی ایجنٹ یا کنسلٹنٹ کو پیسے دینے سے پہلے',
  checks: [
    'ہر سرکاری فیس اور ایجنٹ کی اپنی فیس کی الگ الگ تحریری فہرست مانگیں۔',
    'فیس اور شرائط خود سرکاری پورٹل پر چیک کریں (MISA، وزارتِ تجارت، بلدی، قوٰی، ZATCA)۔',
    'یقینی بنائیں کہ لائسنس، CR اور بینک اکاؤنٹ آپ کے اپنے نام پر اور آپ کے اپنے کنٹرول میں ہوں۔',
    '”گارنٹی والی منظوری“ یا شارٹ کٹ کے لیے کبھی پیسے نہ دیں، ایسا کچھ ہوتا ہی نہیں۔',
  ],
  checkCta: 'مفت قدم بہ قدم گائیڈ پڑھیں ←',
  note: 'حساب KSA سرکاری ویب سائٹ نہیں ہے۔ قوانین بدل سکتے ہیں، اس لیے ہمیشہ سرکاری پورٹل پر تصدیق کریں۔',
  footerMission: 'ہمارا مقصد: سعودی عرب میں کاروبار کرنے والے ہر غیر ملکی کے لیے مفت اور سچی رہنمائی۔',
  revBadge: 'ریویوز اور تجاویز',
  revTitle: 'ہمارے صارفین کیا کہتے ہیں',
  revText: 'آپ کا تجربہ دوسرے غیر ملکیوں کی مدد کرتا ہے۔ ریویو لکھیں، یا بتائیں کہ ہمیں کیا شامل یا درست کرنا چاہیے۔',
  revEmpty: 'ابھی کوئی ریویو نہیں۔ سب سے پہلے اپنا تجربہ شیئر کریں۔',
  revLoading: 'ریویوز لوڈ ہو رہے ہیں…',
  tabReview: '⭐ ریویو لکھیں',
  tabSuggest: '💡 تجویز بھیجیں',
  name: 'آپ کا نام',
  city: 'شہر (اختیاری)',
  rating: 'آپ کی ریٹنگ',
  reviewMsg: 'آپ کا ریویو',
  reviewPh: 'حساب KSA نے آپ کی کیسے مدد کی؟',
  suggestMsg: 'آپ کی تجویز',
  suggestPh: 'ہمیں کیا شامل کرنا، بہتر بنانا یا درست کرنا چاہیے؟',
  contact: 'ای میل یا واٹس ایپ (اختیاری، صرف ہم دیکھیں گے)',
  send: 'بھیجیں',
  sending: 'بھیجا جا رہا ہے…',
  reviewThanks: 'شکریہ! آپ کا ریویو مختصر جانچ کے بعد یہاں نظر آئے گا۔',
  suggestThanks: 'شکریہ! ہم ہر تجویز پڑھتے ہیں۔',
  error: 'بھیجا نہیں جا سکا۔ انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔',
  tooShort: 'کم از کم 10 حروف لکھیں۔',
  needName: 'اپنا نام لکھیں۔',
  needRating: 'ریٹنگ منتخب کریں۔',
  wait: 'دوبارہ بھیجنے سے پہلے ایک منٹ انتظار کریں۔',
  moderation: 'ریویو دکھانے سے پہلے جانچے جاتے ہیں۔ آپ کا نام اور شہر ریویو کے ساتھ نظر آئے گا۔',
  stars: '5 میں سے {n}',
  adminPending: 'منظوری کے منتظر ریویوز (ایڈمن)',
  adminSuggestions: 'تازہ تجاویز (ایڈمن)',
  approve: 'منظور کریں',
  remove: 'حذف کریں',
  adminNone: 'کچھ نیا نہیں۔',
};

export const COMMUNITY: Record<Locale, CommunityText> = { en, ar, ur };
