export type CourseCategoryKey = 'negotiation' | 'sales_funnel' | 'sales_psychology' | 'team_management';

export interface Course {
  id?: string;
  title: string;
  duration: string;
  instructor: string;
  category: CourseCategoryKey;
  videoUrl: string;
  description: string;
  views: number;
  created_at?: string;
  updated_at?: string;
}

export const COURSE_CATEGORIES: Record<CourseCategoryKey, string> = {
  negotiation: 'مذاکره',
  sales_funnel: 'قیف فروش',
  sales_psychology: 'روانشناسی فروش',
  team_management: 'مدیریت تیم',
};

export type LeadStage = 'new' | 'negotiation' | 'contract' | 'closed';

export const LEAD_STAGES: Record<LeadStage, string> = {
  new: 'سرنخ جدید',
  negotiation: 'در حال مذاکره',
  contract: 'قرارداد',
  closed: 'بسته‌شده',
};

export interface Lead {
  id?: string;
  company: string;
  contactName: string;
  stage: LeadStage;
  value: number;
  phone: string;
  email: string;
  created_at?: string;
  updated_at?: string;
  actor_id?: string;
}

export type ActivityType = 'call' | 'meeting' | 'demo' | 'email' | 'followup';

export const ACTIVITY_TYPES: Record<ActivityType, string> = {
  call: 'تماس تلفنی',
  meeting: 'جلسه حضوری',
  demo: 'دمو و پرزنت',
  email: 'ایمیل رسمی',
  followup: 'پیگیری',
};

export interface Activity {
  id?: string;
  type: ActivityType;
  title: string;
  date: string;
  status: 'pending' | 'completed' | 'cancelled';
  leadId?: string;
  leadName?: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
  actor_id?: string;
}

export interface Contract {
  id?: string;
  leadId: string;
  companyName: string;
  amount: number;
  date: string;
  commissionRate: number;
  status: 'active' | 'pending' | 'settled';
  created_at?: string;
  updated_at?: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  period: string;
  features: string[];
  recommended?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'member';
  status: 'active' | 'suspended';
  profile: {
    companySize?: string;
    salesGoal?: string;
    industry?: string;
  };
  plan?: {
    id: string;
    name: string;
    status: 'pending' | 'approved' | 'rejected';
    updated_at: string;
  };
  created_at?: string;
}
