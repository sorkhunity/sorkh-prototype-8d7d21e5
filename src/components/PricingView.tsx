import React, { useState } from "react";
import { CheckCircle2, Shield, Zap, Building, Sparkles } from "lucide-react";
import { Plan } from "../types";

interface Props {
  plans: Plan[];
  onPurchaseRequest: (plan: Plan) => void;
}

export function PricingView({ plans = [], onPurchaseRequest }: Props) {
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleBuy = (plan: Plan) => {
    setLoadingId(plan.id);
    setTimeout(() => {
      onPurchaseRequest?.(plan);
      setLoadingId(null);
    }, 600);
  };

  return (
    <div className="space-y-8 pb-12 animate-fadeIn" dir="rtl">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3B82F6]/20 text-[#3B82F6] text-xs font-bold border border-[#3B82F6]/30">
          <Sparkles className="size-3.5" /> تعرفه‌های شفاف و هوشمند
        </span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white">پلن مناسب کسب‌وکار خود را انتخاب کنید</h2>
        <p className="text-sm text-slate-300">
          تمام پلن‌ها شامل دسترسی امن، به‌روزرسانی مداوم و پشتیبانی اختصاصی برای سیستم‌سازی فروش هستند.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`rounded-2xl bg-[#1E293B] p-6 md:p-8 flex flex-col justify-between border transition-all duration-300 relative ${
              plan.recommended
                ? "border-[#3B82F6] shadow-xl shadow-blue-500/10 ring-2 ring-[#3B82F6]/40"
                : "border-slate-700/60 hover:border-slate-600"
            }`}
          >
            {plan.recommended && (
              <span className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-[#3B82F6] text-white text-xs font-bold shadow-md">
                پیشنهاد محبوب تیم‌ها
              </span>
            )}

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl md:text-4xl font-black text-white">
                    {(plan.price ?? 0).toLocaleString("fa")}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">تومان / {plan.period}</span>
                </div>
              </div>

              <hr className="border-slate-700" />

              <ul className="space-y-3 text-xs text-slate-300">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="size-4 text-[#3B82F6] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 mt-6 border-t border-slate-700">
              <button
                type="button"
                disabled={loadingId === plan.id}
                onClick={() => handleBuy(plan)}
                className={`w-full flex items-center justify-center gap-2 rounded-xl py-3.5 text-xs font-bold shadow-md transition-all ${
                  plan.recommended
                    ? "bg-[#3B82F6] hover:bg-blue-600 text-white"
                    : "bg-slate-800 hover:bg-slate-700 text-white border border-slate-600"
                }`}
              >
                {loadingId === plan.id ? (
                  <span className="size-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>ثبت درخواست خرید {plan.name}</>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-[#1E293B] border border-slate-700 p-6 md:p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-right">
          <h4 className="text-base font-bold text-white">نیاز به راهکارهای سفارشی و اتصال اختصاصی (Enterprise) دارید؟</h4>
          <p className="text-xs text-slate-300">
            برای شرکت‌های بزرگ با بیش از ۵۰ کاربر فعال، ما زیرساخت اختصاصی و آموزش حضوری فراهم می‌کنیم.
          </p>
        </div>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            alert("برای مشاوره سازمانی، لطفا از طریق پنل مدیریت یا پشتیبانی آنلاین با ما در ارتباط باشید.");
          }}
          className="shrink-0 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white border border-slate-600 transition-colors"
        >
          تماس با واحد فروش سازمانی
        </a>
      </div>
    </div>
  );
}
