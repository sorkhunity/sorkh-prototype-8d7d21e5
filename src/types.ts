export type LeadStage = 'new' | 'contacted' | 'negotiation' | 'contract' | 'closed' | 'lost';
export type ActivityType = 'call' | 'meeting' | 'followup' | 'email';
export type ActivityStatus = 'pending' | 'completed' | 'cancelled';
export type CourseCategory = 'negotiation' | 'funnel' | 'psychology' | 'management';
export type ContractStatus = 'active' | 'settled' | 'cancelled';

export const LEAD_STAGE_LABELS: Record<LeadStage, string> = {
  new: 'لید جدید',
  contacted: 'تماس گرفته‌شده',
  negotiation: 'در حال مذاکره',
  contract: 'قرارداد/توافق',
  closed: 'بسته شده',
  lost: 'ازدست‌رفته'
};

export const ACTIVITY_TYPE_LABELS: Record<ActivityType, string> = {
  call: 'تماس تلفنی',
  meeting: 'جلسه حضوری/آنلاین',
  followup: 'پیگیری',
  email: 'ارسال ایمیل'
};

export const ACTIVITY_STATUS_LABELS: Record<ActivityStatus, string> = {
  pending: 'در انتظار انجام',
  completed: 'انجام‌شده',
  cancelled: 'لغو شده'
};

export const COURSE_CATEGORY_LABELS: Record<CourseCategory, string> = {
  negotiation: 'مذاکره',
  funnel: 'قیف فروش',
  psychology: 'روانشناسی فروش',
  management: 'مدیریت تیم'
};

export const CONTRACT_STATUS_LABELS: Record<ContractStatus, string> = {
  active: 'جاری',
  settled: 'تسویه‌شده',
  cancelled: 'فسخ‌شده'
};

export interface Lead {
  id: string;
  company: string;
  contactName: string;
  stage: LeadStage;
  value: number;
  phone: string;
  email: string;
  created_at?: string;
  updated_at?: string;
}

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  date: string;
  status: ActivityStatus;
  leadName: string;
  notes: string;
  created_at?: string;
  updated_at?: string;
}

export interface Course {
  id: string;
  title: string;
  duration: string;
  instructor: string;
  category: CourseCategory;
  videoUrl: string;
  description: string;
  views: number;
  created_at?: string;
  updated_at?: string;
}

export interface Contract {
  id: string;
  leadId: string;
  companyName: string;
  amount: number;
  date: string;
  commissionRate: number;
  status: ContractStatus;
  created_at?: string;
  updated_at?: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  period: string;
  features: string[];
  recommended: boolean;
}
