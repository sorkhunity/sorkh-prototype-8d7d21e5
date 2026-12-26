import React from 'react';
import { Building2, Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export function Footer({ setCurrentTab }: FooterProps) {
  return (
    <footer className="bg-[#5C3A19] text-[#FFFFFF] border-t border-[#D99B26] pt-16 pb-12" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D99B26] to-[#D99B26] flex items-center justify-center text-[#FFFFFF] font-black shadow-md">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black text-[#F5C518] font-sans">amirx</span>
            </div>
            <p className="text-sm text-[#FFFFFF]/80 leading-relaxed">
              پلتفرم جامع مدیریت فروش و بازرگانی B2B برای سیستم‌سازی قیف فروش، رهگیری لیدها و افزایش نرخ تبدیل تیم‌های تجاری.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#F5C518] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>مورد اعتماد صدها شرکت بازرگانی پیشرو</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-[#F5C518] font-bold text-base">دسترسی سریع</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => setCurrentTab?.('dashboard')} className="hover:text-[#F5C518] transition">
                  داشبورد اصلی
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab?.('pipeline')} className="hover:text-[#F5C518] transition">
                  قیف فروش و لیدها
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab?.('activities')} className="hover:text-[#F5C518] transition">
                  ثبت فعالیت‌های بازاریابی
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab?.('training')} className="hover:text-[#F5C518] transition">
                  دانشگاه آموزشی فروش
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab?.('pricing')} className="hover:text-[#F5C518] transition">
                  تعرفه‌ها و خرید پلن
                </button>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="space-y-4">
            <h4 className="text-[#F5C518] font-bold text-base">راهکارهای تجاری</h4>
            <ul className="space-y-2.5 text-sm text-[#FFFFFF]/80">
              <li className="hover:text-[#FFFFFF] transition">اتوماسیون قیف فروش B2B</li>
              <li className="hover:text-[#FFFFFF] transition">مدیریت هوشمند لیدها و مخاطب</li>
              <li className="hover:text-[#FFFFFF] transition">محاسبه خودکار پورسانت تیم</li>
              <li className="hover:text-[#FFFFFF] transition">گزارش‌گیری زنده و پیش‌بینی فروش</li>
              <li className="hover:text-[#FFFFFF] transition">آموزش متقاعدسازی مشتریان عمده</li>
            </ul>
          </div>

          {/* Support / Contact */}
          <div className="space-y-4">
            <h4 className="text-[#F5C518] font-bold text-base">ارتباط با پشتیبانی</h4>
            <ul className="space-y-3 text-sm text-[#FFFFFF]/80">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D99B26] shrink-0" />
                <span>support@amirx-crm.ir</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D99B26] shrink-0" />
                <span>۰۲۱-۸۸۷۷۶۶۵۵ (واحد فروش سازمانی)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D99B26] shrink-0 mt-0.5" />
                <span>تهران، خیابان ولیعصر، برج فناوری amirx</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-[#D99B26] flex flex-col sm:flex-row items-center justify-between text-xs text-[#FFFFFF]/60 gap-4">
          <p>© ۱۴۰۳ amirx. تمامی حقوق محفوظ است.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-[#FFFFFF] cursor-pointer">حریم خصوصی</span>
            <span className="hover:text-[#FFFFFF] cursor-pointer">قوانین استفاده</span>
            <span className="hover:text-[#FFFFFF] cursor-pointer">امنیت داده‌ها</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
