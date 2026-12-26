import { Lead, Activity, Course, Contract, Plan } from '../types';

export const INITIAL_LEADS: Omit<Lead, 'id' | 'created_at' | 'updated_at'>[] = [
  { company: 'آریا تجارت مدرن', contactName: 'سارا رضایی', stage: 'negotiation', value: 45000000, phone: '02188776655', email: 'sara@aryatejarat.ir' },
  { company: 'فناوری‌های نوین پارس', contactName: 'علی اکبری', stage: 'new', value: 28000000, phone: '02122334455', email: 'ali@parstech.com' },
  { company: 'گروه صنعتی البرز', contactName: 'محمد تهرانی', stage: 'contract', value: 95000000, phone: '02144556677', email: 'm.tehrani@alborzind.ir' },
  { company: 'پخش سراسری رادین', contactName: 'زهرا مرادی', stage: 'contacted', value: 18000000, phone: '02166554433', email: 'radin@radinco.ir' },
  { company: 'مهندسی عمران ستاره', contactName: 'رضا کیانی', stage: 'closed', value: 120000000, phone: '02177889900', email: 'kiani@setareh.co' },
  { company: 'پدیده سلامت سیمرغ', contactName: 'دکتر مریم سلطانی', stage: 'lost', value: 35000000, phone: '02188990011', email: 'info@simurghmed.ir' },
];

export const INITIAL_ACTIVITIES: Omit<Activity, 'id' | 'created_at' | 'updated_at'>[] = [
  { type: 'call', title: 'تماس اولیه و ارزیابی نیازها', date: '1403/09/15', status: 'completed', leadName: 'آریا تجارت مدرن', notes: 'علاقه‌مند به سیستم اتوماسیون فروش و قیف هوشمند.' },
  { type: 'meeting', title: 'جلسه دمو حضوری', date: '1403/09/18', status: 'pending', leadName: 'فناوری‌های نوین پارس', notes: 'ارائه قابلیت‌های مدیریت لیدها در شرکت.' },
  { type: 'followup', title: 'پیگیری پیش‌نویس قرارداد', date: '1403/09/20', status: 'pending', leadName: 'گروه صنعتی البرز', notes: 'منتظر تأیید مدیر مالی.' },
  { type: 'email', title: 'ارسال کاتالوگ و تعرفه پلن‌ها', date: '1403/09/12', status: 'completed', leadName: 'پخش سراسری رادین', notes: 'ایمیل با موفقیت ارسال شد.' },
];

export const INITIAL_COURSES: Omit<Course, 'id' | 'created_at' | 'updated_at'>[] = [
  { title: 'اصول پیشرفته مذاکره تجاری ب2ب', duration: '۴۵ دقیقه', instructor: 'دکتر کامران راد', category: 'negotiation', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'چگونه در جلسات سخت مذاکره، تخفیف ندهیم و ارزش را حفظ کنیم.', views: 1420 },
  { title: 'طراحی قیف فروش و تبدیل لید سرد', duration: '۶۰ دقیقه', instructor: 'سارا مهربان', category: 'funnel', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'مراحل قدم‌به‌قدم هدایت مشتری از مرحله آشنایی تا عقد قرارداد.', views: 980 },
  { title: 'روانشناسی خریدار سازمانی', duration: '۳۵ دقیقه', instructor: 'آرش کیوان', category: 'psychology', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'درک دغدغه‌های مدیران خرید و بخش‌های تدارکات.', views: 1850 },
  { title: 'مدیریت و انگیزه‌بخشی به تیم فروش', duration: '۵۰ دقیقه', instructor: 'مهندس فریدون بهمنی', category: 'management', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'شاخص‌های کلیدی عملکرد (KPI) و پاداش‌دهی مؤثر.', views: 760 },
];

export const INITIAL_CONTRACTS: Omit<Contract, 'id' | 'created_at' | 'updated_at'>[] = [
  { leadId: 'lead-1', companyName: 'گروه صنعتی البرز', amount: 95000000, date: '1403/09/10', commissionRate: 15, status: 'active' },
  { leadId: 'lead-2', companyName: 'مهندسی عمران ستاره', amount: 120000000, date: '1403/08/25', commissionRate: 12, status: 'settled' },
];

export const PLANS: Plan[] = [
  { id: 'starter', name: 'پایه (شروع سریع)', price: 490000, period: 'ماهانه', features: ['تا ۵۰۰ لید فعال', 'مدیریت فعالیت‌ها', 'دسترسی به دوره پایه مذاکره', 'پشتیبانی تیکتی'], recommended: false },
  { id: 'professional', name: 'حرفه‌ای (تیم فروش)', price: 1290000, period: 'ماهانه', features: ['لید نامحدود', 'قیف فروش پیشرفته', 'گزارش‌های هوشمند مالی', 'دسترسی کامل به دوره‌ها', 'پشتیبانی تلفنی و اختصاصی'], recommended: true },
  { id: 'enterprise', name: 'سازمانی (ویژه شرکت‌ها)', price: 2990000, period: 'ماهانه', features: ['چندکاربره با کنترل دسترسی', 'API اختصاصی و اتوماسیون', 'مشاور اختصاصی فروش', 'آموزش حضوری تیم', 'سخت‌افزار امنیتی'], recommended: false },
];

export const INITIAL_PLANS = PLANS;
