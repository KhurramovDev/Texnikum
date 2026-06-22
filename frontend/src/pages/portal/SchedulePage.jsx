import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, User, Download, Printer, ChevronLeft, Info, FileText, School } from 'lucide-react';
import api from '../../api/client';
import { mediaUrl } from '../../lib/url';

const days = ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];

const subjectColors = [
  'border-l-blue-500 bg-blue-50/60 dark:bg-blue-950/20 text-blue-900 dark:text-blue-100',
  'border-l-green-500 bg-green-50/60 dark:bg-green-950/20 text-green-900 dark:text-green-100',
  'border-l-purple-500 bg-purple-50/60 dark:bg-purple-950/20 text-purple-900 dark:text-purple-100',
  'border-l-orange-500 bg-orange-50/60 dark:bg-orange-950/20 text-orange-900 dark:text-orange-100',
  'border-l-red-500 bg-red-50/60 dark:bg-red-950/20 text-red-900 dark:text-red-100',
  'border-l-yellow-500 bg-yellow-50/60 dark:bg-yellow-950/20 text-yellow-900 dark:text-yellow-100',
  'border-l-teal-500 bg-teal-50/60 dark:bg-teal-950/20 text-teal-900 dark:text-teal-100',
  'border-l-indigo-500 bg-indigo-50/60 dark:bg-indigo-950/20 text-indigo-900 dark:text-indigo-100',
];

const todayIndex = (new Date().getDay() + 6) % 7;
const todayName = ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba', 'Yakshanba'][todayIndex];

export default function SchedulePage() {
  const [schedules, setSchedules] = useState([]);
  const [scheduleFile, setScheduleFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(todayName === 'Yakshanba' ? 'Dushanba' : todayName);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      api.get('/portal/schedule'),
      api.get('/portal/schedule-file')
    ]).then(([schRes, fileRes]) => {
      setSchedules(schRes.data);
      setScheduleFile(fileRes.data);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Group schedules by dayOfWeek
  const scheduleByDay = schedules.reduce((acc, s) => {
    const day = s.dayOfWeek || 'Dushanba';
    if (!acc[day]) acc[day] = [];
    acc[day].push(s);
    return acc;
  }, {});

  // Sort lessons within each day by start time
  days.forEach(d => {
    if (scheduleByDay[d]) {
      scheduleByDay[d].sort((a, b) => a.timeStart.localeCompare(b.timeStart));
    }
  });

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadFile = () => {
    if (!scheduleFile?.fileUrl) return alert("Jadval fayli yuklanmagan");
    const fullUrl = mediaUrl(scheduleFile.fileUrl);
    window.open(fullUrl, '_blank');
  };


  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-primary-900 dark:text-white flex items-center gap-3">
            <Calendar size={32} className="text-accent" /> Dars jadvali
          </h1>
          <p className="text-gray-500 dark:text-slate-400 text-sm mt-1 font-medium">
            2025–2026 o'quv yili • <span className="text-accent-dark">Kuzgi semestr</span>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold text-gray-600 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700 transition-all shadow-sm"
          >
            <Printer size={16} /> Chop etish
          </button>
          {scheduleFile && (
            <button
              onClick={handleDownloadFile}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary-900 dark:bg-amber-400 dark:text-slate-900 text-white rounded-xl text-xs font-bold hover:bg-primary-800 dark:hover:bg-amber-300 transition-all shadow-lg"
            >
              <Download size={16} /> Jadval faylini yuklash
            </button>
          )}
        </div>
      </div>

      {/* Weekday Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-gray-200 dark:border-slate-800">
        {days.map(day => {
          const count = scheduleByDay[day]?.length || 0;
          return (
            <button
              key={day}
              onClick={() => setActiveTab(day)}
              className={`px-6 py-3 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                activeTab === day
                  ? 'bg-accent text-white shadow-lg shadow-accent/20'
                  : 'bg-white dark:bg-slate-800 text-gray-500 dark:text-slate-400 border border-gray-100 dark:border-slate-700'
              }`}
            >
              {day}
              {count > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] ${activeTab === day ? 'bg-white text-accent-dark' : 'bg-gray-100 dark:bg-slate-700 text-gray-600'}`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Timetable Content */}
      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="animate-pulse bg-white dark:bg-slate-800 h-44 rounded-3xl" />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Active day's schedule list */}
          {(!scheduleByDay[activeTab] || scheduleByDay[activeTab].length === 0) ? (
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-16 text-center border-2 border-dashed border-gray-200 dark:border-slate-800">
              <div className="w-16 h-16 bg-gray-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar size={32} className="text-gray-300 dark:text-slate-600" />
              </div>
              <p className="text-gray-500 dark:text-slate-400 font-bold">{activeTab} kuni darslar mavjud emas</p>
              <p className="text-xs text-gray-400 dark:text-slate-500 mt-1">Dam oling yoki mustaqil tayyorlaning</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {scheduleByDay[activeTab].map((lesson, idx) => {
                const colorClass = subjectColors[idx % subjectColors.length];
                return (
                  <div
                    key={lesson.id}
                    className={`rounded-3xl border-l-8 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between ${colorClass}`}
                  >
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="flex items-center gap-1.5 text-xs font-bold">
                          <Clock size={14} className="opacity-70" /> {lesson.timeStart} – {lesson.timeEnd}
                        </span>
                        <span className="text-[10px] font-black uppercase tracking-wider opacity-60">
                          {lesson.classroom ? `${lesson.classroom}-xona` : "Xona aniqlanmagan"}
                        </span>
                      </div>
                      
                      <h4 className="font-extrabold text-lg leading-tight mb-2">
                        {lesson.subject?.name || "Noma'lum fan"}
                      </h4>
                    </div>

                    <div className="mt-4 pt-4 border-t border-black/5 dark:border-white/5 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-white/50 dark:bg-black/20 flex items-center justify-center">
                        <User size={14} className="opacity-70" />
                      </div>
                      <div>
                        <p className="text-[9px] font-bold opacity-60 uppercase">O'qituvchi</p>
                        <p className="text-xs font-bold leading-tight">
                          {lesson.teacher || lesson.subject?.teacher || "Tayinlanmagan"}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Info Card */}
      <div className="bg-blue-50 dark:bg-slate-900/60 rounded-[2rem] p-8 border border-blue-100 dark:border-slate-800 flex flex-col md:flex-row items-center gap-6">
        <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center text-primary-900 dark:text-amber-400 flex-shrink-0">
          <Info size={28} />
        </div>
        <div>
          <h4 className="font-bold text-primary-900 dark:text-white text-base">Diqqat, darslar o'zgarishi mumkin!</h4>
          <p className="text-sm text-primary-700/80 dark:text-slate-400 leading-relaxed mt-1">
            Dars jadvalidagi o'zgarishlar va yakuniy semestr e'lonlari haqida dekanat yoki guruh sardori orqali qo'shimcha ma'lumot olishingiz mumkin.
          </p>
        </div>
      </div>
    </div>
  );
}
