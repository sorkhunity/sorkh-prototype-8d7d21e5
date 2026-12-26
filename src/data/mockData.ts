import { Lead, Activity, Course, Contract, Plan } from '../types';

export const COURSE_CATEGORY_MAP: Record<string, string> = {
  negotiation: 'مذاکره',
  sales_funnel: 'قیف فروش',
  sales_psychology: 'روانشناسی فروش',
  team_management: 'مدیریت تیم'
};

export const INITIAL_PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'پلن پایه',
    price: 490000,
    period: 'ماهانه',
    features: [
      'دسترسی کامل به CRM هوشمند',
      'مدیریت تا ۲۰۰ لید فعال',
      'ثبت فعالیت‌ها و یادآورها',
      'پشتیبانی ایمیلی'
    ],
    recommended: false
  },
  {
    id: 'professional',
    name: 'پلن حرفه‌ای',
    price: 1290000,
    period: 'ماهانه',
    features: [
      'همه امکانات پلن پایه',
      'مدیریت لید نامحدود',
      'قیف فروش پیشرفته و اتوماسیون',
      'دسترسی کامل به دانشگاه آموزشی فروش',
      'گزارش‌گیری پیشرفته و تحلیل قیف'
    ],
    recommended: true
  },
  {
    id: 'enterprise',
    name: 'پلن سازمانی',
    price: 2990000,
    period: 'ماهانه',
    features: [
      'همه امکانات پلن حرفه‌ای',
      'مدیریت تیم‌های فروش چندسطحی',
      'محاسبه خودکار پورسانت و قراردادها',
      'مشاور اختصاصی و مدیر موفقیت',
      'اتصال به API و سامانه‌های سازمانی'
    ],
    recommended: false
  }
];

export const INITIAL_LEADS: Omit<Lead, 'id' | 'created_at' | 'updated_at'>[] = [
  {
    company: 'شرکت بازرگانی پارس',
    contactName: 'مهندس رضایی',
    stage: 'negotiation',
    value: 45000000,
    phone: '۰۲۱-۸۸۵۵۴۴۳۳',
    email: 'rezaei@parstrade.co'
  },
  {
    company: 'فن‌آوران نوین آرمان',
    contactName: 'سارا احمدی',
    stage: 'new',
    value: 28000000,
    phone: '۰۲۱-۲۲۱۱۵۵۶۶',
    email: 's.ahmadi@arman-tech.ir'
  },
  {
    company: 'صنایع پلاستیک زاگرس',
    contactName: 'علی مرادی',
    stage: 'contract',
    value: 120000000,
    phone: '۰۳۱-۳۶۲۲۱۱۰۰',
    email: 'moradi@zagrosplast.com'
  },
  {
    company: 'توسعه تجارت کیش',
    contactName: 'مریم اکبری',
    stage: 'closed',
    value: 85000000,
    phone: '۰۷۶-۴۴۴۲۲۱۱۱',
    email: 'akbari@kish-trade.net'
  },
  {
    company: 'رایان پرداز شرق',
    contactName: 'حامد ناصری',
    stage: 'new',
    value: 35000000,
    phone: '۰۵۱-۳۸۴۴۵۵۶۶',
    email: 'naseri@rayan-shargh.org'
  }
];

export const INITIAL_ACTIVITIES: Omit<Activity, 'id' | 'created_at' | 'updated_at'>[] = [
  {
    type: 'call',
    title: 'تماس پیگیری پیش‌فاکتور شماره ۱۰۴',
    date: '۱۴۰۳/۰۸/۲۵ - ۱۰:۳۰',
    status: 'completed',
    leadName: 'شرکت بازرگانی پارس',
    notes: 'مذاکره مثبت بود؛ منتظر تأیید مدیر خرید هستند.'
  },
  {
    type: 'meeting',
    title: 'جلسه دمو نرم‌افزار CRM برای تیم فروش',
    date: '۱۴۰۳/۰۸/۲۶ - ۱۴:۰۰',
    status: 'pending',
    leadName: 'فن‌آوران نوین آرمان',
    notes: 'بررسی قابلیت یکپارچه‌سازی با سیستم حسابداری'
  },
  {
    type: 'followup',
    title: 'ارسال نمونه قرارداد و پیش‌نویس شرایط همکاری',
    date: '۱۴۰۳/۰۸/۲۴ - ۱۶:۱۵',
    status: 'completed',
    leadName: 'صنایع پلاستیک زاگرس',
    notes: 'قرارداد ارسال شد؛ تماس مجدد شنبه آینده.'
  }
];

export const INITIAL_COURSES: Omit<Course, 'id' | 'created_at' | 'updated_at'>[] = [
  {
    title: 'تکنیک‌های مذاکره پیشرفته در فروش B2B',
    duration: '۴۵ دقیقه',
    instructor: 'دکتر کامران راد',
    category: 'مذاکره',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'چگونه در مذاکرات سخت تجاری با مدیران ارشد به توافق برد-برد برسیم و قیمت پیشنهادی را دفاع کنیم.',
    views: 1420
  },
  {
    title: 'طراحی و بهینه‌سازی قیف فروش (Sales Funnel)',
    duration: '۶۰ دقیقه',
    instructor: 'سارا مهربان',
    category: 'قیف فروش',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'شناسایی نقاط ریزش لیدها، ارتقای نرخ تبدیل در هر مرحله و سیستم‌سازی پیگیری‌ها.',
    views: 980
  },
  {
    title: 'روانشناسی خریدار سازمانی و شناخت نیاز پنهان',
    duration: '۳۵ دقیقه',
    instructor: 'آرش کیوان',
    category: 'روانشناسی فروش',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'چگونه بفهمیم مدیران سازمان چه دغدغه‌ای دارند و محصول خود را به عنوان حل‌کننده مشکل ارائه دهیم.',
    views: 2150
  },
  {
    title: 'مدیریت و انگیزه‌بخشی به تیم فروش دورکار',
    duration: '۵۰ دقیقه',
    instructor: 'مریم سلطانی',
    category: 'مدیریت تیم',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'شاخص‌های کلیدی عملکرد (KPI) و روش‌های پیگیری روزانه فعالیت‌های بازاریابی بدون ایجاد مقاومت.',
    views: 840
  }
];

export const INITIAL_CONTRACTS: Omit<Contract, 'id' | 'created_at' | 'updated_at'>[] = [
  {
    leadId: 'lead-3',
    companyName: 'صنایع پلاستیک زاگرس',
    amount: 120000000,
    date: '۱۴۰۳/۰۸/۲۰',
    commissionRate: 5,
    status: 'active'
  },
  {
    leadId: 'lead-4',
    companyName: 'توسعه تجارت کیش',
    amount: 85000000,
    date: '۱۴۰۳/۰۸/۱۵',
    commissionRate: 4,
    status: 'settled'
  }
];
