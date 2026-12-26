import React, { useState } from "react";
import { Play, BookOpen, Clock, User, Eye, Search } from "lucide-react";
import { Course } from "../types";

interface Props {
  courses: Course[];
}

export function CoursesView({ courses = [] }: Props) {
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const filtered = courses.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.description.toLowerCase().includes(search.toLowerCase()) ||
    c.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12 animate-fadeIn" dir="rtl">
      <div className="bg-[#1E293B] p-6 rounded-2xl border border-slate-700/60 shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white">دانشگاه آموزشی فروش B2B</h2>
          <p className="text-xs text-slate-300 mt-1">تکنیک‌های پیشرفته مذاکره، روانشناسی خریدار و مدیریت قیف فروش برای تیم‌های تجاری.</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute start-3 top-3.5 size-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجوی دوره‌ها..."
            className="w-full h-11 rounded-xl border border-slate-600 bg-slate-800 px-3 ps-10 text-sm text-white placeholder-slate-400 focus:border-[#3B82F6] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {filtered.map(course => (
          <div key={course.id} className="rounded-2xl border border-slate-700/60 bg-[#1E293B] p-6 shadow-md flex flex-col justify-between space-y-4 hover:border-[#3B82F6]/60 transition-all">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-lg bg-[#3B82F6]/20 text-[#3B82F6] text-xs font-bold border border-[#3B82F6]/30">
                  {course.category}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="size-3.5" /> {course.duration}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white leading-snug">{course.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                {course.description}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-700">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 font-medium text-slate-300">
                  <User className="size-3.5 text-[#3B82F6]" /> {course.instructor}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="size-3.5" /> {(course.views ?? 0).toLocaleString('fa')} بازدید
                </span>
              </div>
              <button
                onClick={() => setSelectedCourse(course)}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#3B82F6] hover:bg-blue-600 py-3 text-xs font-bold text-white shadow-md transition-colors"
              >
                <Play className="size-4 fill-white" /> تماشای ویدیوی آموزشی
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full py-16 text-center text-slate-400 bg-[#1E293B] rounded-2xl border border-slate-700">
            هیچ دوره آموزشی با این کلیدواژه یافت نشد.
          </div>
        )}
      </div>

      {/* Video Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn" dir="rtl">
          <div className="w-full max-w-2xl rounded-2xl bg-[#1E293B] border border-slate-700 p-6 text-white shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-700 pb-4">
              <div>
                <span className="text-xs font-bold text-[#3B82F6]">{selectedCourse.category}</span>
                <h3 className="text-lg font-bold mt-1">{selectedCourse.title}</h3>
              </div>
              <button
                onClick={() => setSelectedCourse(null)}
                className="size-8 rounded-lg bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-700 flex items-center justify-center relative">
              <iframe
                src={selectedCourse.videoUrl}
                title={selectedCourse.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="space-y-2">
              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedCourse.description}
              </p>
              <div className="flex items-center justify-between pt-2 text-xs text-slate-400">
                <span>مدرس: <strong>{selectedCourse.instructor}</strong></span>
                <span>مدت زمان: <strong>{selectedCourse.duration}</strong></span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedCourse(null)}
                className="px-6 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-xs font-bold text-white"
              >
                بستن پنجره
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
