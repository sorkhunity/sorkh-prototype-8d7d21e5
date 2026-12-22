export type LeadStage = 'new' | 'negotiation' | 'contract' | 'closed';

export interface Lead {
  id?: string;
  company: string;
  contactName: string;
  stage: LeadStage;
  value: number; // in Toman
  phone: string;
  email: string;
  created_at?: string;
  updated_at?: string;
  actor_id?: string;
}

export type ActivityType = 'call' | 'meeting' | 'demo' | 'email' | 'followup';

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

export interface Course {
  id?: string;
  title: string;
  duration: string;
  instructor: string;
  category: 'مذاکره' | 'قیف فروش' | 'روانشناسی فروش' | 'مدیریت تیم';
  videoUrl: string;
  description: string;
  views: number;
  created_at?: string;
  updated_at?: string;
}

export interface Contract {
  id?: string;
  leadId: string;
  companyName: string;
  amount: number;
  date: string;
  commissionRate: number; // percentage e.g. 5%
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
