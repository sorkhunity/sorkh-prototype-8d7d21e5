import React, { useState, useEffect } from 'react';
import SorkhAccountCenter from "./components/SorkhAccountCenter";
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { INITIAL_LEADS, INITIAL_ACTIVITIES, INITIAL_COURSES, INITIAL_CONTRACTS, INITIAL_PLANS } from './data/mockData';
import { Lead, Activity, Course, Contract, Plan } from './types';
import { 
  TrendingUp, Users, PhoneCall, Award, DollarSign, ArrowUpRight, 
  CheckCircle2, Clock, AlertCircle, Plus, Search, Filter, Play, 
  BookOpen, ChevronLeft, Shield, Building, UserCheck, X, Check,
  BarChart3, Target, Briefcase, Sparkles, MessageSquare, ExternalLink
} from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Data states
  const [leads, setLeads] = useState<Lead[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [plans, setPlans] = useState<Plan[]>(INITIAL_PLANS);

  // Modals & UI states
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form states
  const [newLead, setNewLead] = useState({
    company: '',
    contactName: '',
    stage: 'new' as const,
    value: 50000000,
    phone: '',
    email: ''
  });

  const [newActivity, setNewActivity] = useState({
    type: 'call' as const,
    title: '',
    leadName: '',
    notes: '',
    date: '۱۴۰۳/۰۸/۲۸ - ۱۱:۰۰'
  });

  // Load auth and seed/fetch data
  useEffect(() => {
    checkAuth();
    loadData();
  }, []);

  async function checkAuth() {
    try {
      const me = await (window as any).auth?.me?.();
      setCurrentUser(me || null);
    } catch {
      setCurrentUser(null);
    } finally {
      setAuthLoading(false);
    }
  }

  async function loadData() {
    try {
      // Seed if empty
      const existingLeads = await (window as any).db?.query('amirx_leads', { limit: 10 }) || { rows: [] };
      if (existingLeads.rows.length === 0 && (window as any).db) {
        for (const l of INITIAL_LEADS) {
          await (window as any).db.insert('amirx_leads', l);
        }
      }
      const leadsRes = await (window as any).db?.query('amirx_leads', { limit: 50 }) || { rows: INITIAL_LEADS };
      setLeads(leadsRes.rows.length ? leadsRes.rows : INITIAL_LEADS);

      const existingActs = await (window as any).db?.query('amirx_activities', { limit: 10 }) || { rows: [] };
      if (existingActs.rows.length === 0 && (window as any).db) {
        for (const a of INITIAL_ACTIVITIES) {
          await (window as any).db.insert('amirx_activities', a);
        }
      }
      const actsRes = await (window as any).db?.query('amirx_activities', { limit: 50 }) || { rows: INITIAL_ACTIVITIES };
      setActivities(actsRes.rows.length ? actsRes.rows : INITIAL_ACTIVITIES);

      const coursesRes = await (window as any).db?.query('amirx_courses', { limit: 20 }) || { rows: [] };
      if (coursesRes.rows.length === 0 && (window as any).db) {
        for (const c of INITIAL_COURSES) {
          await (window as any).db.insert('amirx_courses', c);
        }
      }
      const cRes = await (window as any).db?.query('amirx_courses', { limit: 20 }) || { rows: INITIAL_COURSES };
      setCourses(cRes.rows.length ? cRes.rows : INITIAL_COURSES);

      const contractsRes = await (window as any).db?.query('amirx_contracts', { limit: 20 }) || { rows: [] };
      if (contractsRes.rows.length === 0 && (window as any).db) {
        for (const ct of INITIAL_CONTRACTS) {
          await (window as any).db.insert('amirx_contracts', ct);
        }
      }
      const ctRes = await (window as any).db?.query('amirx_contracts', { limit: 20 }) || { rows: INITIAL_CONTRACTS };
      setContracts(ctRes.rows.length ? ctRes.rows : INITIAL_CONTRACTS);

    } catch (e) {
      console.error(e);
      setLeads(INITIAL_LEADS as any);
      setActivities(INITIAL_ACTIVITIES as any);
      setCourses(INITIAL_COURSES as any);
      setContracts(INITIAL_CONTRACTS as any);
    }
  }

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  }

  async function handleAddLead(e: React.FormEvent) {
    e.preventDefault();
    if (!newLead.company || !newLead.contactName) {
      showToast('لطفاً نام شرکت و شخص رابط را وارد کنید.');
      return;
    }
    try {
      if ((window as any).db) {
        await (window as any).db.insert('amirx_leads', newLead);
      }
      showToast('لید جدید با موفقیت ثبت شد.');
      setShowLeadModal(false);
      setNewLead({ company: '', contactName: '', stage: 'new', value: 50000000, phone: '', email: '' });
      loadData();
    } catch {
      showToast('خطا در ثبت لید جدید');
    }
  }

  async function handleAddActivity(e: React.FormEvent) {
    e.preventDefault();
    if (!newActivity.title || !newActivity.leadName) {
      showToast('لطفاً عنوان فعالیت و نام شرکت را وارد کنید.');
      return;
    }
    try {
      if ((window as any).db) {
        await (window as any).db.insert('amirx_activities', { ...newActivity, status: 'pending' });
      }
      showToast('فعالیت و یادآور هوشمند ثبت شد.');
      setShowActivityModal(false);
      setNewActivity({ type: 'call', title: '', leadName: '', notes: '', date: '۱۴۰۳/۰۸/۲۸ - ۱۱:۰۰' });
      loadData();
    } catch {
      showToast('خطا در ثبت فعالیت');
    }
  }

  async function handleUpdateLeadStage(leadId: string, newStage: any) {
    try {
      if ((window as any).db) {
        await (window as any).db.update('amirx_leads', leadId, { stage: newStage });
      }
      // If stage is contract or closed, add contract record
      if (newStage === 'contract') {
        const lead = leads.find((l: any) => l.id === leadId);
        if (lead) {
          await (window as any).db?.insert('amirx_contracts', {
            leadId,
            companyName: lead.company,
            amount: lead.value,
            date: '۱۴۰۳/۰۸/۲۸',
            commissionRate: 5,
            status: 'active'
          });
        }
      }
      showToast('مرحله قیف فروش لید به‌روزرسانی شد.');
      loadData();
    } catch {
      showToast('خطا در تغییر مرحله');
    }
  }

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#5C3A19] font-sans selection:bg-[#D99B26] selection:text-[#5C3A19]" dir="rtl">
      
      {/* Navbar */}
      <Navbar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        currentUser={currentUser} 
        onAuthChange={checkAuth}
        onOpenAdmin={() => {
          if (currentUser && currentUser.role === 'owner') {
            setCurrentTab('admin');
          } else {
            // open owner login or show modal
            const adminEmail = prompt('لطفا ایمیل مدیریت کل (مالک سیستم amirx) را وارد کنید:', 'owner@amirx.ir');
            if (adminEmail) {
              auth.login({ email: adminEmail, password: '' }).then((res) => {
                setCurrentUser(res.user);
                if (res.user.role === 'owner') {
                  setCurrentTab('admin');
                  showToast('با موفقیت به پنل مدیریت کل وارد شدید.');
                } else {
                  showToast('این حساب دسترسی مدیریت کل ندارد.');
                }
              }).catch(() => {
                showToast('خطا در ورود مدیریت. لطفا از بخش ورود اصلی اقدام کنید.');
              });
            }
          }
        }}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 bg-[#D99B26] text-[#5C3A19] px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-[#D99B26] animate-bounce">
          <Sparkles className="w-5 h-5 text-[#5C3A19]" />
          <span className="font-medium text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Main Content Areas */}
      <main className="pb-24">
        
        {/* 1. DASHBOARD VIEW */}
        {currentTab === 'dashboard' && (
          <div className="space-y-12">
            
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-12 pb-20 bg-gradient-to-b from-[#FFFDF9] via-[#FFFDF9] to-[#FFFDF9] border-b border-[#5C3A19]/20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D99B26]/10 border border-[#D99B26]/20 text-[#5C3A19] text-xs font-semibold">
                      <Sparkles className="w-4 h-4" />
                      <span>سامانه جامع مدیریت بازرگانی B2B و قیف فروش</span>
                    </div>
                    
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#5C3A19] leading-tight font-sans">
                      سیستم‌سازی هوشمند قیف فروش با <span className="text-[#5C3A19]">amirx</span>
                    </h1>
                    
                    <p className="text-lg text-[#5C3A19]/70 leading-relaxed">
                      مدیریت یکپارچه لیدها، پیگیری خودکار بازاریابی، محاسبه پورسانت قراردادها و آموزش تخصصی تیم فروش در یک بستر مدرن و بدون پیچیدگی.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-2">
                      <button 
                        onClick={() => setCurrentTab('pipeline')}
                        className="px-8 py-4 bg-[#D99B26] hover:bg-[#F5C518] text-[#5C3A19] font-bold rounded-2xl shadow-xl shadow-[#D99B26]/20 flex items-center gap-3 transition transform hover:-translate-y-0.5"
                      >
                        <Target className="w-5 h-5" />
                        <span>ورود به قیف فروش و لیدها</span>
                      </button>

                      <button 
                        onClick={() => setShowLeadModal(true)}
                        className="px-6 py-4 bg-[#FFFDF9] hover:bg-[#5C3A19]/10 text-[#5C3A19] border border-[#5C3A19]/20 font-bold rounded-2xl flex items-center gap-2.5 transition"
                      >
                        <Plus className="w-5 h-5 text-[#5C3A19]" />
                        <span>افزودن لید جدید</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#5C3A19]/20">
                      <div>
                        <div className="text-2xl lg:text-3xl font-black text-[#5C3A19]">۴۵٪</div>
                        <div className="text-xs text-[#5C3A19]/70 mt-1">افزایش نرخ تبدیل لید</div>
                      </div>
                      <div>
                        <div className="text-2xl lg:text-3xl font-black text-[#5C3A19]">۳.۸x</div>
                        <div className="text-xs text-[#5C3A19]/70 mt-1">سرعت پیگیری تیم فروش</div>
                      </div>
                      <div>
                        <div className="text-2xl lg:text-3xl font-black text-[#5C3A19]">۱۰۰٪</div>
                        <div className="text-xs text-[#5C3A19]/70 mt-1">شفافیت قرارداد و پورسانت</div>
                      </div>
                    </div>
                  </div>

                  {/* Hero Image / Card */}
                  <div className="lg:col-span-5">
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#5C3A19]/60 bg-[#FFFDF9] group">
                      <img 
                        src="/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg" 
                        alt="تیم بازرگانی amirx" 
                        className="w-full h-[400px] object-cover opacity-90 group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#FFFDF9] via-[#FFFDF9]/40 to-transparent flex flex-col justify-end p-8">
                        <div className="bg-[#FFFDF9]/90 backdrop-blur-md p-5 rounded-2xl border border-[#5C3A19]/20 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#5C3A19]">نمونه قرارداد فعال</span>
                            <span className="px-2 py-0.5 rounded bg-[#D99B26]/20 text-[#5C3A19] text-xs font-bold">قرارداد فروش شماره ۱۰۱</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-[#5C3A19]/70">شرکت بازرگانی پارس</span>
                            <span className="font-bold text-[#5C3A19]">۴۵,۰۰۰,۰۰۰ تومان</span>
                          </div>
                          <div className="w-full bg-[#FFFDF9] h-2 rounded-full overflow-hidden">
                            <div className="bg-[#D99B26] h-full w-3/4"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* KPI Cards */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                <div className="bg-[#FFFDF9] p-6 rounded-3xl border border-[#5C3A19]/20 shadow-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#5C3A19]/70">کل لیدهای فعال</span>
                    <div className="w-10 h-10 rounded-xl bg-[#D99B26]/10 flex items-center justify-center text-[#5C3A19]">
                      <Users className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-3xl font-black text-[#5C3A19]">۵ شرکت</div>
                  <div className="flex items-center gap-1.5 text-xs text-[#5C3A19] font-semibold">
                    <ArrowUpRight className="w-4 h-4" />
                    <span>+۲۲٪ رشد در این ماه</span>
                  </div>
                </div>

                <div className="bg-[#FFFDF9] p-6 rounded-3xl border border-[#5C3A19]/20 shadow-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#5C3A19]/70">قراردادهای بسته شده</span>
                    <div className="w-10 h-10 rounded-xl bg-[#D99B26]/10 flex items-center justify-center text-[#5C3A19]">
                      <Award className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-3xl font-black text-[#5C3A19]">۲۸۵ میلیون</div>
                  <div className="flex items-center gap-1.5 text-xs text-[#5C3A19] font-semibold">
                    <ArrowUpRight className="w-4 h-4" />
                    <span>ارزش کل قرارداد فروش شماره ۱۰۱ و ۲ دیگر</span>
                  </div>
                </div>

                <div className="bg-[#FFFDF9] p-6 rounded-3xl border border-[#5C3A19]/20 shadow-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#5C3A19]/70">فعالیت‌ها و پیگیری‌ها</span>
                    <div className="w-10 h-10 rounded-xl bg-[#D99B26]/10 flex items-center justify-center text-[#5C3A19]">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-3xl font-black text-[#5C3A19]">۱۲ مورد</div>
                  <div className="flex items-center gap-1.5 text-xs text-[#5C3A19] font-semibold">
                    <Clock className="w-4 h-4" />
                    <span>۳ یادآور هوشمند امروز</span>
                  </div>
                </div>

                <div className="bg-[#FFFDF9] p-6 rounded-3xl border border-[#5C3A19]/20 shadow-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#5C3A19]/70">نرخ تبدیل قیف</span>
                    <div className="w-10 h-10 rounded-xl bg-[#D99B26]/10 flex items-center justify-center text-[#5C3A19]">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-3xl font-black text-[#5C3A19]">۳۴.۲٪</div>
                  <div className="flex items-center gap-1.5 text-xs text-[#5C3A19] font-semibold">
                    <Sparkles className="w-4 h-4" />
                    <span>بهینه‌شده با هوش تجاری amirx</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Highlights / Featured Lead */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                <div className="lg:col-span-2 bg-[#FFFDF9] p-8 rounded-3xl border border-[#5C3A19]/20 shadow-xl space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-[#5C3A19]">لید ویژه در حال مذاکره</h3>
                      <p className="text-sm text-[#5C3A19]/70 mt-1">آخرین وضعیت شرکت بازرگانی پارس</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#D99B26]/20 text-[#5C3A19] text-xs font-bold">
                      مرحله مذاکره تجاری
                    </span>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#FFFDF9]/80 border border-[#5C3A19]/70 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#D99B26] flex items-center justify-center text-[#5C3A19] font-bold text-lg">
                          پ
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-[#5C3A19]">شرکت بازرگانی پارس</h4>
                          <p className="text-xs text-[#5C3A19]/70">رابط: مهندس رضایی (rezaei@parstrade.co)</p>
                        </div>
                      </div>
                      <div className="text-end">
                        <div className="text-lg font-black text-[#5C3A19]">۴۵,۰۰۰,۰۰۰ تومان</div>
                        <div className="text-xs text-[#5C3A19] font-semibold">تلفن: ۰۲۱-۸۸۵۵۴۴۳۳</div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#5C3A19]/20 flex items-center justify-between text-xs text-[#5C3A19]/70">
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#5C3A19]" />
                        آخرین پیگیری: تماس تلفنی با موفقیت انجام شد
                      </span>
                      <button 
                        onClick={() => setCurrentTab('pipeline')}
                        className="text-[#5C3A19] font-bold hover:underline flex items-center gap-1"
                      >
                        <span>مدیریت در قیف فروش</span>
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div 
                      onClick={() => setCurrentTab('training')}
                      className="p-5 rounded-2xl bg-gradient-to-br from-[#FFFDF9]/30 to-[#FFFDF9] border border-[#D99B26]/30 cursor-pointer hover:border-[#D99B26]/60 transition group"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <BookOpen className="w-6 h-6 text-[#5C3A19]" />
                        <span className="text-xs text-[#5C3A19] bg-[#D99B26]/20 px-2.5 py-1 rounded-full font-bold">پیشنهاد دانشگاه amirx</span>
                      </div>
                      <h5 className="font-bold text-[#5C3A19] group-hover:text-[#D99B26] transition">تکنیک مذاکره پیشرفته در فروش B2B</h5>
                      <p className="text-xs text-[#5C3A19]/70 mt-1">مشاهده ویدیو آموزشی ۴۵ دقیقه‌ای دکتر کامران راد</p>
                    </div>

                    <div 
                      onClick={() => setCurrentTab('activities')}
                      className="p-5 rounded-2xl bg-gradient-to-br from-[#FFFDF9]/30 to-[#FFFDF9] border border-[#D99B26]/30 cursor-pointer hover:border-[#D99B26]/60 transition group"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <PhoneCall className="w-6 h-6 text-[#5C3A19]" />
                        <span className="text-xs text-[#5C3A19] bg-[#D99B26]/20 px-2.5 py-1 rounded-full font-bold">یادآور هوشمند</span>
                      </div>
                      <h5 className="font-bold text-[#5C3A19] group-hover:text-[#D99B26] transition">ثبت گزارش تماس و پیگیری جدید</h5>
                      <p className="text-xs text-[#5C3A19]/70 mt-1">ثبت وضعیت و تعیین تاریخ یادآور تماس بعدی با لیدها</p>
                    </div>
                  </div>

                </div>

                {/* FAQ & System Features */}
                <div className="bg-[#FFFDF9] p-8 rounded-3xl border border-[#5C3A19]/20 shadow-xl space-y-6">
                  <h3 className="text-xl font-bold text-[#5C3A19]">سوالات متداول مدیران</h3>
                  
                  <div className="space-y-4 text-sm">
                    <div className="p-4 rounded-2xl bg-[#FFFDF9]/60 border border-[#5C3A19]/60 space-y-2">
                      <h5 className="font-bold text-[#5C3A19]">چگونه لیدها را از فایل اکسل وارد کنیم؟</h5>
                      <p className="text-xs text-[#5C3A19]/70 leading-relaxed">سامانه amirx امکان ایمپورت سریع اطلاعات مشتریان عمده و سازمان‌ها را از طریق فایل CSV و اکسل فراهم کرده است.</p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FFFDF9]/60 border border-[#5C3A19]/60 space-y-2">
                      <h5 className="font-bold text-[#5C3A19]">محاسبه پورسانت تیم فروش چگونه انجام می‌شود؟</h5>
                      <p className="text-xs text-[#5C3A19]/70 leading-relaxed">با تبدیل مرحله لید به قرارداد فروش (مثل قرارداد فروش شماره ۱۰۱)، پورسانت بازاریاب به صورت خودکار محاسبه و ثبت می‌گردد.</p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FFFDF9]/60 border border-[#5C3A19]/60 space-y-2">
                      <h5 className="font-bold text-[#5C3A19]">تفاوت پلن پایه با سازمانی چیست؟</h5>
                      <p className="text-xs text-[#5C3A19]/70 leading-relaxed">پلن سازمانی دسترسی کامل به مدیریت چندسطحی تیم، اتصال به API و مشاور اختصاصی فروش را به همراه دارد.</p>
                    </div>
                  </div>

                  <button 
                    onClick={() => setCurrentTab('pricing')}
                    className="w-full py-3.5 bg-[#FFFDF9] hover:bg-[#5C3A19]/10 text-[#5C3A19] font-bold rounded-xl border border-[#5C3A19]/20 text-center transition block"
                  >
                    مشاهده تمام تعرفه‌ها و خرید پلن
                  </button>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* 2. SALES FUNNEL (PIPELINE) VIEW */}
        {currentTab === 'pipeline' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-black text-[#5C3A19]">قیف فروش و مدیریت لیدها</h2>
                <p className="text-sm text-[#5C3A19]/70 mt-1">مدیریت مراحل جذب تا بسته‌شدن قراردادهای تجاری B2B</p>
              </div>

              <button 
                onClick={() => setShowLeadModal(true)}
                className="px-6 py-3 bg-[#D99B26] hover:bg-[#F5C518] text-[#5C3A19] font-bold rounded-2xl shadow-lg shadow-[#D99B26]/25 flex items-center gap-2 transition"
              >
                <Plus className="w-5 h-5" />
                <span>افزودن لید جدید</span>
              </button>
            </div>

            {/* Pipeline Columns / Table */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              
              {/* Stage 1: New */}
              <div className="bg-[#FFFDF9] rounded-3xl border border-[#5C3A19]/20 p-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#5C3A19]/20">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#D99B26]"></div>
                    <span className="font-bold text-[#5C3A19] text-sm">لیدهای جدید (New)</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#D99B26]/20 text-[#5C3A19] text-xs font-bold">
                    {leads.filter((l: any) => l.stage === 'new').length}
                  </span>
                </div>

                <div className="space-y-3">
                  {leads.filter((l: any) => l.stage === 'new').map((lead: any, idx: number) => (
                    <div key={idx} className="bg-[#FFFDF9]/90 p-4 rounded-2xl border border-[#5C3A19]/80 space-y-3 shadow-md">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#5C3A19] text-sm">{lead.company}</span>
                        <span className="text-xs font-black text-[#5C3A19]">{(lead.value / 1000000).toLocaleString('fa-IR')} م</span>
                      </div>
                      <p className="text-xs text-[#5C3A19]/70">رابط: {lead.contactName}</p>
                      <p className="text-xs text-[#5C3A19]/70">{lead.phone}</p>
                      
                      <div className="pt-2 border-t border-[#5C3A19]/20 flex items-center justify-between text-xs">
                        <span className="text-[#5C3A19]">مرحله اولیه</span>
                        <button 
                          onClick={() => handleUpdateLeadStage(lead.id || lead._id, 'negotiation')}
                          className="text-[#5C3A19] font-bold hover:underline"
                        >
                          انتقال به مذاکره &larr;
                        </button>
                      </div>
                    </div>
                  ))}
                  {leads.filter((l: any) => l.stage === 'new').length === 0 && (
                    <p className="text-xs text-[#5C3A19] text-center py-6">لیدی در این مرحله نیست.</p>
                  )}
                </div>
              </div>

              {/* Stage 2: Negotiation */}
              <div className="bg-[#FFFDF9] rounded-3xl border border-[#5C3A19]/20 p-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#5C3A19]/20">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#D99B26]"></div>
                    <span className="font-bold text-[#5C3A19] text-sm">در حال مذاکره (Negotiation)</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#D99B26]/20 text-[#5C3A19] text-xs font-bold">
                    {leads.filter((l: any) => l.stage === 'negotiation').length}
                  </span>
                </div>

                <div className="space-y-3">
                  {leads.filter((l: any) => l.stage === 'negotiation').map((lead: any, idx: number) => (
                    <div key={idx} className="bg-[#FFFDF9]/90 p-4 rounded-2xl border border-[#5C3A19]/80 space-y-3 shadow-md">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#5C3A19] text-sm">{lead.company}</span>
                        <span className="text-xs font-black text-[#5C3A19]">{(lead.value / 1000000).toLocaleString('fa-IR')} م</span>
                      </div>
                      <p className="text-xs text-[#5C3A19]/70">رابط: {lead.contactName}</p>
                      <p className="text-xs text-[#5C3A19]/70">{lead.phone}</p>
                      
                      <div className="pt-2 border-t border-[#5C3A19]/20 flex items-center justify-between text-xs">
                        <button 
                          onClick={() => handleUpdateLeadStage(lead.id || lead._id, 'new')}
                          className="text-[#5C3A19]/70 hover:text-white"
                        >
                          &rarr; برگشت
                        </button>
                        <button 
                          onClick={() => handleUpdateLeadStage(lead.id || lead._id, 'contract')}
                          className="text-[#5C3A19] font-bold hover:underline"
                        >
                          صدور قرارداد &larr;
                        </button>
                      </div>
                    </div>
                  ))}
                  {leads.filter((l: any) => l.stage === 'negotiation').length === 0 && (
                    <p className="text-xs text-[#5C3A19] text-center py-6">لیدی در این مرحله نیست.</p>
                  )}
                </div>
              </div>

              {/* Stage 3: Contract */}
              <div className="bg-[#FFFDF9] rounded-3xl border border-[#5C3A19]/20 p-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#5C3A19]/20">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#D99B26]"></div>
                    <span className="font-bold text-[#5C3A19] text-sm">ثبت قرارداد (Contract)</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#D99B26]/20 text-[#5C3A19] text-xs font-bold">
                    {leads.filter((l: any) => l.stage === 'contract').length}
                  </span>
                </div>

                <div className="space-y-3">
                  {leads.filter((l: any) => l.stage === 'contract').map((lead: any, idx: number) => (
                    <div key={idx} className="bg-[#FFFDF9]/90 p-4 rounded-2xl border border-[#5C3A19]/80 space-y-3 shadow-md">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#5C3A19] text-sm">{lead.company}</span>
                        <span className="text-xs font-black text-[#5C3A19]">{(lead.value / 1000000).toLocaleString('fa-IR')} م</span>
                      </div>
                      <p className="text-xs text-[#5C3A19]/70">رابط: {lead.contactName}</p>
                      <div className="p-2 rounded bg-[#FFFDF9]/40 border border-[#D99B26]/30 text-xs text-[#5C3A19] flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-[#5C3A19]" />
                        <span>قرارداد فروش شماره ۱۰۱ فعال شد</span>
                      </div>
                      
                      <div className="pt-2 border-t border-[#5C3A19]/20 flex items-center justify-between text-xs">
                        <span className="text-[#5C3A19]/70">پورسانت محاسبه شد</span>
                        <button 
                          onClick={() => handleUpdateLeadStage(lead.id || lead._id, 'closed')}
                          className="text-[#5C3A19] font-bold hover:underline"
                        >
                          تکمیل و بستن &larr;
                        </button>
                      </div>
                    </div>
                  ))}
                  {leads.filter((l: any) => l.stage === 'contract').length === 0 && (
                    <p className="text-xs text-[#5C3A19] text-center py-6">لیدی در این مرحله نیست.</p>
                  )}
                </div>
              </div>

              {/* Stage 4: Closed */}
              <div className="bg-[#FFFDF9] rounded-3xl border border-[#5C3A19]/20 p-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#5C3A19]/20">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#D99B26]"></div>
                    <span className="font-bold text-[#5C3A19] text-sm">بسته‌شده (Closed)</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#D99B26]/20 text-[#5C3A19] text-xs font-bold">
                    {leads.filter((l: any) => l.stage === 'closed').length}
                  </span>
                </div>

                <div className="space-y-3">
                  {leads.filter((l: any) => l.stage === 'closed').map((lead: any, idx: number) => (
                    <div key={idx} className="bg-[#FFFDF9]/90 p-4 rounded-2xl border border-[#5C3A19]/80 space-y-3 shadow-md">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#5C3A19] text-sm">{lead.company}</span>
                        <span className="text-xs font-black text-[#5C3A19]">{(lead.value / 1000000).toLocaleString('fa-IR')} م</span>
                      </div>
                      <p className="text-xs text-[#5C3A19]/70">رابط: {lead.contactName}</p>
                      <div className="text-xs text-[#5C3A19] font-bold flex items-center gap-1">
                        <Award className="w-4 h-4" />
                        <span>موفقیت‌آمیز و تسویه شده</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* 3. ACTIVITIES VIEW */}
        {currentTab === 'activities' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-black text-[#5C3A19]">ثبت فعالیت‌ها و یادآور هوشمند</h2>
                <p className="text-sm text-[#5C3A19]/70 mt-1">گزارش تماس‌های بازاریابی، جلسات دمو و برنامه‌ریزی پیگیری‌ها</p>
              </div>

              <button 
                onClick={() => setShowActivityModal(true)}
                className="px-6 py-3 bg-[#D99B26] hover:bg-[#F5C518] text-[#5C3A19] font-bold rounded-2xl shadow-lg shadow-[#D99B26]/25 flex items-center gap-2 transition"
              >
                <Plus className="w-5 h-5" />
                <span>ثبت فعالیت جدید</span>
              </button>
            </div>

            {/* Activities List */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="md:col-span-2 space-y-4">
                {activities.map((act: any, idx: number) => (
                  <div key={idx} className="bg-[#FFFDF9] p-6 rounded-3xl border border-[#5C3A19]/20 shadow-xl flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#D99B26]/10 flex items-center justify-center text-[#5C3A19] shrink-0 mt-1">
                        <PhoneCall className="w-6 h-6" />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-3">
                          <h4 className="font-bold text-[#5C3A19] text-base">{act.title}</h4>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#D99B26]/20 text-[#5C3A19] text-xs font-bold">
                            {act.leadName || 'شرکت بازرگانی پارس'}
                          </span>
                        </div>
                        <p className="text-xs text-[#5C3A19]/70">{act.notes || 'گزارش تماس تلفنی و مذاکره برای تمدید قرارداد سالانه.'}</p>
                        <div className="flex items-center gap-4 pt-2 text-xs text-[#5C3A19]">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#5C3A19]" />
                            {act.date}
                          </span>
                          <span className="flex items-center gap-1 text-[#5C3A19] font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            انجام شده
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Sidebar Reminder Box */}
              <div className="bg-[#FFFDF9] p-6 rounded-3xl border border-[#5C3A19]/20 shadow-xl space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#D99B26]/10 flex items-center justify-center text-[#5C3A19]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#5C3A19]">یادآورهای امروز</h3>
                    <p className="text-xs text-[#5C3A19]/70">۳ پیگیری مهم در صف انتظار</p>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="p-4 rounded-2xl bg-[#FFFDF9]/80 border border-[#5C3A19]/70 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-[#5C3A19]">
                      <span>ساعت ۱۱:۳۰</span>
                      <span>تماس تلفنی</span>
                    </div>
                    <p className="font-bold text-[#5C3A19] text-xs">پیگیری پیش‌فاکتور شرکت بازرگانی پارس</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FFFDF9]/80 border border-[#5C3A19]/70 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-[#5C3A19]">
                      <span>ساعت ۱۶:۰۰</span>
                      <span>جلسه آنلاین</span>
                    </div>
                    <p className="font-bold text-[#5C3A19] text-xs">دمو نرم‌افزار برای فن‌آوران نوین آرمان</p>
                  </div>
                </div>

                <button 
                  onClick={() => setShowActivityModal(true)}
                  className="w-full py-3 bg-[#D99B26] hover:bg-[#F5C518] text-[#5C3A19] font-bold rounded-xl text-center text-sm transition shadow-lg shadow-[#D99B26]/20"
                >
                  تعیین یادآور جدید
                </button>
              </div>

            </div>

          </div>
        )}

        {/* 4. TRAINING ACADEMY VIEW */}
        {currentTab === 'training' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-black text-[#5C3A19]">دانشگاه آموزشی فروش و مذاکره</h2>
                <p className="text-sm text-[#5C3A19]/70 mt-1">ویدیوها و پادکست‌های تخصصی ارتقای نرخ تبدیل و متقاعدسازی مشتریان B2B</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
              {courses.map((course: any, idx: number) => (
                <div key={idx} className="bg-[#FFFDF9] rounded-3xl border border-[#5C3A19]/20 shadow-xl overflow-hidden flex flex-col justify-between group">
                  <div className="p-8 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-[#D99B26]/20 text-[#5C3A19] text-xs font-bold">
                        {course.category}
                      </span>
                      <span className="text-xs text-[#5C3A19]/70 flex items-center gap-1">
                        <Clock className="w-4 h-4 text-[#5C3A19]" />
                        {course.duration}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#5C3A19] group-hover:text-[#D99B26] transition">
                      {course.title}
                    </h3>

                    <p className="text-sm text-[#5C3A19]/70 leading-relaxed">
                      {course.description}
                    </p>

                    <div className="text-xs text-[#5C3A19]/70 pt-2">
                      مدرس: <span className="text-[#5C3A19] font-bold">{course.instructor}</span>
                    </div>
                  </div>

                  <div className="p-6 bg-[#FFFDF9]/80 border-t border-[#5C3A19]/20 flex items-center justify-between">
                    <span className="text-xs text-[#5C3A19]/70 flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#5C3A19]" />
                      {course.views} بازدید مدیران فروش
                    </span>

                    <button 
                      onClick={() => showToast(`درحال پخش ویدیو: ${course.title}`)}
                      className="px-5 py-2.5 bg-[#D99B26] hover:bg-[#F5C518] text-[#5C3A19] font-bold rounded-xl text-xs flex items-center gap-2 shadow-md transition"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>تماشای آموزش</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* 5. PRICING & PLANS VIEW */}
        {currentTab === 'pricing' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
            
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <h2 className="text-4xl font-black text-[#5C3A19]">تعرفه‌ها و پلن‌های اشتراک amirx</h2>
              <p className="text-[#5C3A19]/70 text-base">
                با انتخاب پلن مناسب، سیستم‌سازی قیف فروش و مدیریت لیدهای سازمان خود را با بالاترین بهره‌وری آغاز کنید.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {plans.map((plan: Plan) => (
                <div 
                  key={plan.id}
                  className={`bg-[#FFFDF9] rounded-3xl p-8 border shadow-xl flex flex-col justify-between relative ${
                    plan.recommended ? 'border-[#D99B26] ring-2 ring-[#D99B26]/20' : 'border-[#5C3A19]/20'
                  }`}
                >
                  {plan.recommended && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D99B26] text-[#5C3A19] px-4 py-1 rounded-full text-xs font-bold shadow-lg">
                      پیشنهاد ویژه مدیران فروش
                    </div>
                  )}

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-black text-[#5C3A19]">{plan.name}</h3>
                      <div className="mt-4 flex items-baseline gap-2">
                        <span className="text-4xl font-black text-[#5C3A19]">{(plan.price / 1000).toLocaleString('fa-IR')}</span>
                        <span className="text-xs text-[#5C3A19]/70">هزار تومان / {plan.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-3.5 text-sm text-[#5C3A19]/70 border-t border-[#5C3A19]/20 pt-6">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <Check className="w-5 h-5 text-[#5C3A19] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8 mt-8 border-t border-[#5C3A19]/20">
                    <button 
                      onClick={() => {
                        if (!currentUser) {
                          showToast('لطفاً ابتدا از طریق دکمه «ورود با گوگل» در هدر وارد حساب کاربری خود شوید.');
                          return;
                        }
                        showToast(`درخواست خرید ${plan.name} با موفقیت ثبت شد و در انتظار تأیید مدیر قرار گرفت.`);
                      }}
                      className={`w-full py-4 rounded-2xl font-bold text-center transition shadow-lg ${
                        plan.recommended 
                          ? 'bg-[#D99B26] hover:bg-[#F5C518] text-[#5C3A19] shadow-[#D99B26]/30' 
                          : 'bg-[#FFFDF9] hover:bg-[#5C3A19]/10 text-[#5C3A19] border border-[#5C3A19]/20'
                      }`}
                    >
                      ثبت درخواست خرید
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

      </main>

      {/* Footer */}
      <Footer setCurrentTab={setCurrentTab} />

      {/* Modals */}
      {showLeadModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-3xl max-w-lg w-full p-8 shadow-2xl space-y-6" dir="rtl">
            <div className="flex items-center justify-between pb-4 border-b border-[#5C3A19]/20">
              <h3 className="text-xl font-bold text-[#5C3A19]">افزودن لید تجاری جدید</h3>
              <button onClick={() => setShowLeadModal(false)} className="text-[#5C3A19]/70 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleAddLead} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#5C3A19]/70 mb-1.5">نام شرکت بازرگانی</label>
                <input 
                  type="text" 
                  value={newLead.company} 
                  onChange={(e) => setNewLead({...newLead, company: e.target.value})}
                  placeholder="مثال: شرکت بازرگانی پارس"
                  className="w-full bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-xl px-4 py-3 text-[#5C3A19] text-sm focus:outline-none focus:border-[#D99B26]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#5C3A19]/70 mb-1.5">شخص رابط / مدیر</label>
                  <input 
                    type="text" 
                    value={newLead.contactName} 
                    onChange={(e) => setNewLead({...newLead, contactName: e.target.value})}
                    placeholder="مثال: مهندس رضایی"
                    className="w-full bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-xl px-4 py-3 text-[#5C3A19] text-sm focus:outline-none focus:border-[#D99B26]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#5C3A19]/70 mb-1.5">ارزش تخمینی (تومان)</label>
                  <input 
                    type="number" 
                    value={newLead.value} 
                    onChange={(e) => setNewLead({...newLead, value: Number(e.target.value)})}
                    className="w-full bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-xl px-4 py-3 text-[#5C3A19] text-sm focus:outline-none focus:border-[#D99B26]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#5C3A19]/70 mb-1.5">شماره تماس</label>
                  <input 
                    type="text" 
                    value={newLead.phone} 
                    onChange={(e) => setNewLead({...newLead, phone: e.target.value})}
                    placeholder="۰۲۱-۸۸۵۵۴۴۳۳"
                    className="w-full bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-xl px-4 py-3 text-[#5C3A19] text-sm focus:outline-none focus:border-[#D99B26]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#5C3A19]/70 mb-1.5">ایمیل سازمانی</label>
                  <input 
                    type="email" 
                    value={newLead.email} 
                    onChange={(e) => setNewLead({...newLead, email: e.target.value})}
                    placeholder="info@company.ir"
                    className="w-full bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-xl px-4 py-3 text-[#5C3A19] text-sm focus:outline-none focus:border-[#D99B26]"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowLeadModal(false)}
                  className="px-5 py-3 rounded-xl bg-[#FFFDF9] text-[#5C3A19]/70 text-sm font-bold hover:bg-[#5C3A19]/10 transition"
                >
                  انصراف
                </button>
                <button 
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#D99B26] hover:bg-[#F5C518] text-[#5C3A19] text-sm font-bold shadow-lg shadow-[#D99B26]/25 transition"
                >
                  ثبت در قیف فروش
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Activity Modal */}
      {showActivityModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-3xl max-w-lg w-full p-8 shadow-2xl space-y-6" dir="rtl">
            <div className="flex items-center justify-between pb-4 border-b border-[#5C3A19]/20">
              <h3 className="text-xl font-bold text-[#5C3A19]">ثبت فعالیت و یادآور هوشمند</h3>
              <button onClick={() => setShowActivityModal(false)} className="text-[#5C3A19]/70 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleAddActivity} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#5C3A19]/70 mb-1.5">عنوان فعالیت / گزارش</label>
                <input 
                  type="text" 
                  value={newActivity.title} 
                  onChange={(e) => setNewActivity({...newActivity, title: e.target.value})}
                  placeholder="مثال: تماس پیگیری پیش‌فاکتور"
                  className="w-full bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-xl px-4 py-3 text-[#5C3A19] text-sm focus:outline-none focus:border-[#D99B26]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#5C3A19]/70 mb-1.5">نام شرکت مرتبط</label>
                <input 
                  type="text" 
                  value={newActivity.leadName} 
                  onChange={(e) => setNewActivity({...newActivity, leadName: e.target.value})}
                  placeholder="مثال: شرکت بازرگانی پارس"
                  className="w-full bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-xl px-4 py-3 text-[#5C3A19] text-sm focus:outline-none focus:border-[#D99B26]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#5C3A19]/70 mb-1.5">یادداشت مذاکره</label>
                <textarea 
                  value={newActivity.notes} 
                  onChange={(e) => setNewActivity({...newActivity, notes: e.target.value})}
                  placeholder="نتیجه گفتگو و نکات کلیدی..."
                  className="w-full bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-xl px-4 py-3 text-[#5C3A19] text-sm focus:outline-none focus:border-[#D99B26] h-24 resize-none"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowActivityModal(false)}
                  className="px-5 py-3 rounded-xl bg-[#FFFDF9] text-[#5C3A19]/70 text-sm font-bold hover:bg-[#5C3A19]/10 transition"
                >
                  انصراف
                </button>
                <button 
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#D99B26] hover:bg-[#F5C518] text-[#5C3A19] text-sm font-bold shadow-lg shadow-[#D99B26]/25 transition"
                >
                  ثبت و تنظیم یادآور
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    <SorkhAccountCenter login={true} admin={true} />
</div>
  );
}
