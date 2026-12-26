import OrganizationServices from "./OrganizationServices";
import React, { useState, useEffect } from 'react';
import { 
  Building2, ArrowRight, Shield, User, LogOut, Lock, CheckCircle, 
  TrendingUp, Users, Target, PhoneCall, Sparkles, ChevronDown, Check, AlertCircle, Play, Star
} from 'lucide-react';
import { INITIAL_LEADS, INITIAL_ACTIVITIES, INITIAL_COURSES } from '../data/mockData';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenAdmin: () => void;
}

export function Navbar({ currentTab, setCurrentTab, onOpenAdmin }: NavbarProps) {
  const [user, setUser] = useState<any>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [companySize, setCompanySize] = useState('10-50 نفر');
  const [salesGoal, setSalesGoal] = useState('افزایش نرخ تبدیل لیدها');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    checkAuth();
    const interval = setInterval(checkAuth, 4000);
    return () => clearInterval(interval);
  }, []);

  async function checkAuth() {
    try {
      const me = await (window as any).auth?.me();
      setUser(me?.user || null);
    } catch {
      setUser(null);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await (window as any).auth?.login({ email, password });
      if (res?.user) {
        setUser(res.user);
        setAuthModalOpen(false);
        setSuccessMsg('با موفقیت وارد شدید.');
        setTimeout(() => setSuccessMsg(''), 3000);
        if (res.user.role === 'owner') {
          onOpenAdmin?.();
        }
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'خطا در ورود. اطلاعات را بررسی کنید.');
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await (window as any).auth?.register({
        name,
        email,
        password,
        profile: { companySize, salesGoal }
      });
      if (res?.user) {
        setUser(res.user);
        setAuthModalOpen(false);
        setSuccessMsg('حساب کاربری شما با موفقیت ساخته شد.');
        setTimeout(() => setSuccessMsg(''), 3000);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'خطا در ثبت‌نام.');
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleLogin() {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await (window as any).auth?.loginWithGoogle();
      if (res?.user) {
        setUser(res.user);
        setAuthModalOpen(false);
        setSuccessMsg('ورود با گوگل با موفقیت انجام شد.');
        setTimeout(() => setSuccessMsg(''), 3000);
        if (res.user.role === 'owner') {
          onOpenAdmin?.();
        }
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'خطا در ورود با گوگل');
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await (window as any).auth?.logout();
      setUser(null);
      setProfileModalOpen(false);
      setSuccessMsg('از حساب کاربری خارج شدید.');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch {
      // ignore
    }
  }

  const navItems = [
    { id: 'dashboard', label: 'داشبورد اصلی' },
    { id: 'pipeline', label: 'قیف فروش' },
    { id: 'activities', label: 'فعالیت‌ها' },
    { id: 'training', label: 'دانشگاه آموزشی' },
    { id: 'pricing', label: 'قیمت‌ها' },
  ];

  return (
    <>
      {successMsg && (
        <div className="fixed top-4 left-4 z-50 bg-[#D99B26] text-[#5C3A19] px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 text-sm animate-bounce" dir="rtl">
          <CheckCircle className="w-5 h-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-[#5C3A19]/95 backdrop-blur-md border-b border-[#FFFDF9]/60 shadow-md text-[#FFFDF9]" dir="rtl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentTab?.('dashboard')}>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#D99B26] to-[#5C3A19] flex items-center justify-center text-[#5C3A19] shadow-lg shadow-[#D99B26]/20">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-white font-sans">amirx</span>
              <span className="block text-[10px] text-[#D99B26] font-medium">راهکار جامع بازرگانی B2B</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const active = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab?.(item.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    active 
                      ? 'bg-[#D99B26] text-[#FFFFFF] shadow-md shadow-[#D99B26]/25' 
                      : 'text-slate-300 hover:text-white hover:bg-[#5C3A19]/80'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-3">
            
            {/* Admin Panel trigger - visible only when user role is owner */}
            {user && user.role === 'owner' && (
              <button
                onClick={onOpenAdmin}
                aria-label="پنل مدیریت"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#5C3A19] hover:bg-[#FFFDF9]/10 border border-[#FFFDF9]/20 text-slate-200 text-xs font-semibold transition"
              >
                <Shield className="w-4 h-4 text-[#D99B26]" />
                <span className="hidden sm:inline">پنل مدیریت</span>
              </button>
            )}

            {/* Auth / Profile State */}
            {user ? (
              <button
                onClick={() => setProfileModalOpen(true)}
                aria-label="پروفایل کاربر"
                className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#D99B26]/20 hover:bg-[#F5C518]/30 border border-[#D99B26]/30 text-[#111111] text-xs font-semibold transition"
              >
                <div className="w-7 h-7 rounded-full bg-[#D99B26] flex items-center justify-center text-[#5C3A19] font-bold text-xs">
                  {user.name ? user.name.charAt(0) : 'ک'}
                </div>
                <span className="hidden sm:inline max-w-[100px] truncate">{user.name || 'کاربر amirx'}</span>
              </button>
            ) : (
              <button
                onClick={() => { setAuthMode('login'); setAuthModalOpen(true); }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D99B26] hover:bg-[#F5C518] text-[#5C3A19] text-sm font-bold shadow-lg shadow-[#D99B26]/25 transition active:scale-95"
              >
                <User className="w-4 h-4" />
                <span>ورود / ثبت‌نام</span>
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="منو"
              className="md:hidden p-2.5 rounded-lg bg-[#5C3A19] text-slate-300 hover:text-white"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#5C3A19] border-b border-[#FFFDF9]/20 px-4 py-4 space-y-2 animate-fadeIn" dir="rtl">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setCurrentTab?.(item.id); setMobileMenuOpen(false); }}
                className={`w-full text-right px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                  currentTab === item.id ? 'bg-[#D99B26] text-[#FFFFFF]' : 'text-slate-300 hover:bg-[#5C3A19]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      <OrganizationServices business={"سامانه مدیریت فروش و بازرگانی افتخاریان"} />
</header>

      {/* AUTH MODAL */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#FFFDF9]/80 backdrop-blur-sm p-4" dir="rtl">
          <div className="bg-[#FFFDF9] border border-[#5C3A19]/80 rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-[#5C3A19]">
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-4 left-4 text-[#5C3A19]/70 hover:text-white p-2 rounded-lg"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#D99B26] flex items-center justify-center text-[#5C3A19] shadow-md">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#5C3A19]">ورود به پلتفرم amirx</h3>
                <p className="text-xs text-[#5C3A19]/70">سامانه جامع مدیریت فروش و بازرگانی B2B</p>
              </div>
            </div>

            {/* Google Sign-in */}
            <div className="mb-6">
              <button
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white hover:bg-[#5C3A19] text-[#5C3A19] font-semibold text-sm border border-[#D99B26] transition shadow-sm"
              >
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
                  <path fill="#F8FAFC" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
                  <path fill="#1E293B" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
                  <path fill="#3B82F6" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
                  <path fill="#F8FAFC" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
                </svg>
                <span>ورود با حساب گوگل</span>
              </button>
            </div>

            <div className="flex items-center my-5 text-[#5C3A19] text-xs">
              <div className="flex-grow border-t border-[#5C3A19]/20"></div>
              <span className="px-3">یا با ایمیل و رمز عبور</span>
              <div className="flex-grow border-t border-[#5C3A19]/20"></div>
            </div>

            {/* Tab switch */}
            <div className="grid grid-cols-2 bg-[#FFFDF9] p-1 rounded-xl mb-6 text-sm font-semibold">
              <button
                onClick={() => setAuthMode('login')}
                className={`py-2 rounded-lg transition ${authMode === 'login' ? 'bg-[#D99B26] text-[#5C3A19] shadow' : 'text-[#5C3A19]/70 hover:text-white'}`}
              >
                ورود
              </button>
              <button
                onClick={() => setAuthMode('register')}
                className={`py-2 rounded-lg transition ${authMode === 'register' ? 'bg-[#D99B26] text-[#5C3A19] shadow' : 'text-[#5C3A19]/70 hover:text-white'}`}
              >
                ثبت‌نام جدید
              </button>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 bg-[#FFFDF9]/60 border border-[#5C3A19]/20 text-[#5C3A19] rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {authMode === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5C3A19]/70 mb-1.5">ایمیل سازمانی</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.ir"
                    className="w-full bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-xl px-4 py-2.5 text-sm text-[#5C3A19] focus:outline-none focus:border-[#D99B26]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C3A19]/70 mb-1.5">رمز عبور</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-xl px-4 py-2.5 text-sm text-[#5C3A19] focus:outline-none focus:border-[#D99B26]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 py-3 rounded-xl bg-[#D99B26] hover:bg-[#F5C518] text-[#5C3A19] font-bold text-sm shadow-lg shadow-[#D99B26]/25 transition disabled:opacity-50"
                >
                  {loading ? 'در حال بررسی...' : 'ورود به سامانه amirx'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#5C3A19]/70 mb-1">نام و نام خانوادگی</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="امیر رضایی"
                    className="w-full bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-xl px-4 py-2 text-sm text-[#5C3A19] focus:outline-none focus:border-[#D99B26]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C3A19]/70 mb-1">ایمیل سازمانی</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="manager@company.ir"
                    className="w-full bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-xl px-4 py-2 text-sm text-[#5C3A19] focus:outline-none focus:border-[#D99B26]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C3A19]/70 mb-1">رمز عبور</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="حداقل ۶ کاراکتر"
                    className="w-full bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-xl px-4 py-2 text-sm text-[#5C3A19] focus:outline-none focus:border-[#D99B26]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C3A19]/70 mb-1">تعداد پرسنل فروش</label>
                    <select
                      value={companySize}
                      onChange={(e) => setCompanySize(e.target.value)}
                      className="w-full bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-xl px-3 py-2 text-xs text-[#5C3A19] focus:outline-none focus:border-[#D99B26]"
                    >
                      <option value="1-10 نفر">۱ تا ۱۰ نفر</option>
                      <option value="10-50 نفر">۱۰ تا ۵۰ نفر</option>
                      <option value="50+ نفر">بیش از ۵۰ نفر</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C3A19]/70 mb-1">هدف اصلی فروش</label>
                    <select
                      value={salesGoal}
                      onChange={(e) => setSalesGoal(e.target.value)}
                      className="w-full bg-[#FFFDF9] border border-[#5C3A19]/20 rounded-xl px-3 py-2 text-xs text-[#5C3A19] focus:outline-none focus:border-[#D99B26]"
                    >
                      <option value="افزایش نرخ تبدیل">افزایش نرخ تبدیل لید</option>
                      <option value="سیستم‌سازی قیف">سیستم‌سازی کامل قیف</option>
                      <option value="آموزش تیم فروش">آموزش و ارتقای تیم</option>
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-3 py-3 rounded-xl bg-[#D99B26] hover:bg-[#F5C518] text-[#5C3A19] font-bold text-sm shadow-lg shadow-[#D99B26]/25 transition disabled:opacity-50"
                >
                  {loading ? 'در حال ثبت‌نام...' : 'تکمیل ثبت‌نام و ورود'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* PROFILE MODAL */}
      {profileModalOpen && user && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#FFFDF9]/80 backdrop-blur-sm p-4" dir="rtl">
          <div className="bg-[#FFFDF9] border border-[#5C3A19]/80 rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-[#5C3A19]">
            <button
              onClick={() => setProfileModalOpen(false)}
              className="absolute top-4 left-4 text-[#5C3A19]/70 hover:text-white p-2 rounded-lg"
            >
              ✕
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-[#D99B26] flex items-center justify-center text-[#5C3A19] font-black text-2xl shadow-lg shadow-[#D99B26]/30">
                {user.name ? user.name.charAt(0) : 'ک'}
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#5C3A19]">{user.name}</h3>
                <p className="text-xs text-[#5C3A19]">{user.email}</p>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#D99B26]/20 text-[#5C3A19] text-[11px] font-semibold">
                  {user.role === 'owner' ? 'مدیر ارشد سیستم' : 'عضو تیم بازرگانی'}
                </span>
              </div>
            </div>

            <div className="space-y-3 bg-[#FFFDF9]/60 p-4 rounded-xl border border-[#5C3A19]/20 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-[#5C3A19]/70">وضعیت حساب:</span>
                <span className="text-[#5C3A19] font-semibold">فعال و تایید شده</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5C3A19]/70">سایز سازمان:</span>
                <span className="text-[#5C3A19] font-medium">{user.profile?.companySize || 'تعیین نشده'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5C3A19]/70">هدف بازرگانی:</span>
                <span className="text-[#5C3A19] font-medium">{user.profile?.salesGoal || 'افزایش نرخ تبدیل'}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleLogout}
                className="flex-1 py-3 rounded-xl bg-[#D99B26]/20 hover:bg-[#F5C518]/30 border border-[#D99B26]/30 text-[#5C3A19] font-bold text-sm flex items-center justify-center gap-2 transition"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج از حساب</span>
              </button>
              <button
                onClick={() => setProfileModalOpen(false)}
                className="flex-1 py-3 rounded-xl bg-[#FFFDF9] hover:bg-[#5C3A19]/10 text-[#5C3A19] font-bold text-sm transition"
              >
                بستن پنجره
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
