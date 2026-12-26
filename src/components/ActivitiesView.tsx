import React, { useState } from "react";
import { Plus, Phone, Calendar, CheckCircle2, Clock, Trash2, Building2 } from "lucide-react";
import { Activity } from "../types";

interface Props {
  activities: Activity[];
  onAddActivity: (act: Omit<Activity, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
  onDeleteActivity: (id: string) => Promise<void>;
}

export function ActivitiesView({ activities = [], onAddActivity, onDeleteActivity }: Props) {
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [leadName, setLeadName] = useState("");
  const [type, setType] = useState<'call' | 'meeting' | 'followup'>('call');
  const [notes, setNotes] = useState("");
  const [date, setDate] = useState("۱۴۰۳/۰۸/۲۶ - ۱۰:۳۰");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !leadName.trim()) {
      setErrorMsg("عنوان فعالیت و نام شرکت/لید الزامی است.");
      return;
    }
    try {
      setSubmitting(true);
      setErrorMsg("");
      await onAddActivity?.({
        title: title.trim(),
        leadName: leadName.trim(),
        type,
        status: 'pending',
        notes: notes.trim() || 'یادآور جدید ثبت‌شده در سیستم.',
        date
      });
      setTitle("");
      setLeadName("");
      setNotes("");
      setShowModal(false);
    } catch (err: any) {
      setErrorMsg(err?.message || "خطا در ثبت فعالیت.");
    } finally {
      setSubmitting(false);
    }
  }

  const typeLabels: Record<string, { label: string; bg: string }> = {
    call: { label: 'تماس تلفنی', bg: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
    meeting: { label: 'جلسه حضوری/آنلاین', bg: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
    followup: { label: 'پیگیری پیش‌فاکتور', bg: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn" dir="rtl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[#1E293B] p-6 rounded-2xl border border-slate-700/60 shadow-md">
        <div>
          <h2 className="text-xl font-extrabold text-white">فعالیت‌ها و یادآورهای بازاریابی</h2>
          <p className="text-xs text-slate-300 mt-1">مدیریت تماس‌های فروش، جلسات مذاکره و پیگیری‌های زمان‌بندی‌شده تیم.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3B82F6] hover:bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition-all"
        >
          <Plus className="size-4" /> ثبت فعالیت جدید
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {activities.map(act => {
          const t = typeLabels[act.type] || typeLabels.call;
          return (
            <div key={act.id} className="rounded-2xl border border-slate-700/60 bg-[#1E293B] p-5 shadow-md flex flex-col justify-between space-y-4 hover:border-[#3B82F6]/50 transition-colors">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${t.bg}`}>
                    {t.label}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar className="size-3.5" /> {act.date}
                  </span>
                </div>
                <h3 className="font-bold text-white text-base leading-snug">{act.title}</h3>
                <div className="text-xs font-medium text-[#3B82F6] flex items-center gap-1.5">
                  <Building2 className="size-3.5" /> {act.leadName}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-800/60 p-3 rounded-xl border border-slate-700/50">
                  {act.notes}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-700 text-xs">
                <span className={`inline-flex items-center gap-1 font-semibold ${act.status === 'completed' ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {act.status === 'completed' ? <CheckCircle2 className="size-4" /> : <Clock className="size-4" />}
                  {act.status === 'completed' ? 'تکمیل‌شده' : 'در انتظار پیگیری'}
                </span>
                <button
                  onClick={() => onDeleteActivity?.(act.id)}
                  title="حذف فعالیت"
                  className="inline-flex size-8 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </div>
          );
        })}

        {activities.length === 0 && (
          <div className="col-span-full py-16 text-center text-slate-400 bg-[#1E293B] rounded-2xl border border-slate-700/60">
            هیچ فعالیتی ثبت نشده است. از دکمه «ثبت فعالیت جدید» استفاده کنید.
          </div>
        )}
      </div>

      {/* Add Activity Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn" dir="rtl">
          <div className="w-full max-w-md rounded-2xl bg-[#1E293B] border border-slate-700 p-6 text-white shadow-2xl">
            <h3 className="text-lg font-bold">ثبت فعالیت یا یادآور جدید</h3>
            <p className="text-xs text-slate-300 mt-1">جزئیات تماس، جلسه یا پیگیری بازاریابی را وارد کنید.</p>

            {errorMsg && (
              <div className="mt-4 p-3 rounded-lg bg-rose-500/20 text-rose-300 text-xs border border-rose-500/30">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleCreate} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">نوع فعالیت</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full h-11 rounded-lg border border-slate-600 bg-slate-800 px-3 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
                >
                  <option value="call">تماس تلفنی</option>
                  <option value="meeting">جلسه حضوری/آنلاین</option>
                  <option value="followup">پیگیری پیش‌فاکتور</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">عنوان فعالیت *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="مثال: پیگیری پیش‌فاکتور شماره ۱۰۴"
                  className="w-full h-11 rounded-lg border border-slate-600 bg-slate-800 px-3 text-sm text-white placeholder-slate-400 focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">نام شرکت یا لید مرتبط *</label>
                <input
                  type="text"
                  required
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="مثال: شرکت بازرگانی پارس"
                  className="w-full h-11 rounded-lg border border-slate-600 bg-slate-800 px-3 text-sm text-white placeholder-slate-400 focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">تاریخ و ساعت یادآور</label>
                <input
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-11 rounded-lg border border-slate-600 bg-slate-800 px-3 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">توضیحات و نتیجه مذاکره</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="نکات مهم جلسه یا تماس..."
                  className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-sm text-white placeholder-slate-400 focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2.5 rounded-lg border border-slate-600 text-xs font-semibold text-slate-300 hover:bg-slate-800"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-lg bg-[#3B82F6] hover:bg-blue-600 text-xs font-bold text-white shadow-md disabled:opacity-50"
                >
                  {submitting ? 'در حال ثبت...' : 'ذخیره فعالیت'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
