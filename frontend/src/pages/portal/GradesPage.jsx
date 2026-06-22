import {
  BarChart2, TrendingUp, Award, BookOpen,
  Calendar, ChevronRight, Star, AlertCircle, Info
} from 'lucide-react';

const grades = [
  { subject: 'Python dasturlash', current: 88, midterm: 85, final: null, credits: 4 },
  { subject: "Ma'lumotlar bazasi", current: 76, midterm: 80, final: null, credits: 3 },
  { subject: 'Web texnologiyalari', current: 92, midterm: 90, final: null, credits: 4 },
  { subject: 'Matematika', current: 70, midterm: 68, final: null, credits: 3 },
  { subject: 'Ingliz tili', current: 95, midterm: 88, final: null, credits: 2 },
  { subject: 'Tarmoq asoslari', current: 82, midterm: 79, final: null, credits: 3 },
];

const getLetterGrade = (score) => {
  if (score >= 91) return { letter: 'A', color: 'text-green-600 bg-green-50 border-green-100', label: 'A' };
  if (score >= 76) return { letter: 'B', color: 'text-blue-600 bg-blue-50 border-blue-100', label: 'B' };
  if (score >= 61) return { letter: 'C', color: 'text-yellow-600 bg-yellow-50 border-yellow-100', label: 'C' };
  if (score >= 55) return { letter: 'D', color: 'text-orange-600 bg-orange-50 border-orange-100', label: 'D' };
  return { letter: 'F', color: 'text-red-600 bg-red-50 border-red-100', label: 'F' };
};

const getBarColor = (score) => {
  if (score >= 91) return 'bg-green-500';
  if (score >= 76) return 'bg-blue-500';
  if (score >= 61) return 'bg-yellow-500';
  return 'bg-red-500';
};

export default function GradesPage() {
  const totalCredits = grades.reduce((s, g) => s + g.credits, 0);
  const gpa = grades.reduce((s, g) => s + g.current * g.credits, 0) / totalCredits;
  const { letter, color } = getLetterGrade(gpa);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-primary-900 flex items-center gap-3">
            <BarChart2 size={32} className="text-accent" /> Akademik natijalar
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">Sizning o'zlashtirish ko'rsatkichlaringiz va reytingingiz</p>
        </div>
        <div className="flex gap-2">
          <span className="px-4 py-2 bg-white border border-gray-100 rounded-xl text-xs font-bold text-gray-500 shadow-sm">
            2024 Kuzgi Semestr
          </span>
        </div>
      </div>

      {/* GPA Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-primary-900 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden flex flex-col items-center justify-center">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <p className="text-[10px] font-bold text-blue-200 uppercase tracking-[0.2em] mb-4 relative z-10">O'rtacha ball (GPA)</p>
          <div className="text-6xl font-black mb-4 relative z-10">{gpa.toFixed(1)}</div>
          <div className={`px-6 py-1.5 rounded-full font-black text-sm relative z-10 bg-white text-primary-900 shadow-lg`}>
            REYTING: {letter}
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 flex flex-col items-center justify-center group hover:shadow-xl transition-shadow">
          <div className="w-14 h-14 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Award size={28} />
          </div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Jami kreditlar</p>
          <div className="text-3xl font-black text-primary-900">{totalCredits}</div>
          <p className="text-xs text-gray-400 font-medium mt-1">Yig'ilgan summalar</p>
        </div>

        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 flex flex-col items-center justify-center group hover:shadow-xl transition-shadow">
          <div className="w-14 h-14 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <BookOpen size={28} />
          </div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">O'zlashtirilgan fanlar</p>
          <div className="text-3xl font-black text-primary-900">{grades.length} ta</div>
          <p className="text-xs text-gray-400 font-medium mt-1">Joriy semestrda</p>
        </div>
      </div>

      {/* Grades Detail Table */}
      <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
        <div className="px-8 py-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
          <h2 className="text-xl font-bold text-primary-900 flex items-center gap-2">
            <TrendingUp size={20} className="text-accent" /> Fanlar bo'yicha batafsil
          </h2>
          <div className="flex gap-2">
             <div className="flex items-center gap-1.5">
               <div className="w-2 h-2 rounded-full bg-green-500"></div>
               <span className="text-[10px] font-bold text-gray-400 uppercase">A'lo</span>
             </div>
             <div className="flex items-center gap-1.5 ml-3">
               <div className="w-2 h-2 rounded-full bg-blue-500"></div>
               <span className="text-[10px] font-bold text-gray-400 uppercase">Yaxshi</span>
             </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left bg-white">
                <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em]">Fan nomi va Kredit</th>
                <th className="px-6 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em] text-center">Joriy</th>
                <th className="px-6 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em] text-center">Oraliq</th>
                <th className="px-6 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em] text-center">Yakuniy</th>
                <th className="px-6 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em] text-center">Reyting</th>
                <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em]">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {grades.map((g, i) => {
                const { letter, color, label } = getLetterGrade(g.current);
                return (
                  <tr key={i} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-8 py-6">
                      <p className="font-bold text-primary-900 text-sm md:text-base group-hover:text-accent-dark transition-colors">{g.subject}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-bold text-gray-400 uppercase">{g.credits} KREDIT</span>
                        <div className="w-1 h-1 rounded-full bg-gray-300"></div>
                        <span className="text-[10px] font-bold text-accent-dark">Kuz 2024</span>
                      </div>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <span className="text-lg font-black text-gray-800">{g.current}</span>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <span className="text-sm font-bold text-gray-400">{g.midterm}</span>
                    </td>
                    <td className="px-6 py-6 text-center">
                      {g.final ? (
                        <span className="text-sm font-bold text-gray-800">{g.final}</span>
                      ) : (
                        <span className="text-[10px] font-black text-gray-300 uppercase tracking-tighter italic">Kutilmoqda</span>
                      )}
                    </td>
                    <td className="px-6 py-6 text-center">
                      <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl font-black text-sm border-2 ${color}`}>
                        {label}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden min-w-[100px]">
                          <div
                            className={`h-full rounded-full transition-all duration-1000 ${getBarColor(g.current)}`}
                            style={{ width: `${g.current}%` }}
                          />
                        </div>
                        <span className="text-xs font-black text-gray-400 w-8">{g.current}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info & Scholarship Banner */}
      <div className="bg-accent/5 rounded-[2.5rem] p-8 border-2 border-dashed border-accent/20 flex flex-col md:flex-row items-center gap-8">
        <div className="w-16 h-16 rounded-2xl bg-accent text-white flex items-center justify-center shadow-lg shadow-accent/20 flex-shrink-0">
          <Star size={32} />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-xl font-bold text-primary-900 mb-2">Stipendiya imkoniyati!</h3>
          <p className="text-sm text-gray-600 leading-relaxed max-w-2xl">
            Sizning o'rtacha ko'rsatkachingiz <span className="font-bold text-accent-dark">85% dan yuqori</span> bo'lgani uchun siz rag'batlantiruvchi stipendiya olish huquqiga egasiz.
            Yakuniy imtihonlarni ham muvaffaqiyatli topshirishga harakat qiling!
          </p>
        </div>
        <button className="bg-primary-900 text-white px-8 py-3 rounded-2xl font-bold text-sm shadow-xl active:scale-95 transition-all">
          Ma'lumotnoma yuklash
        </button>
      </div>

      {/* Academic Support Section */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-start gap-5">
           <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
             <Info size={24} />
           </div>
           <div>
             <h4 className="font-bold text-gray-800 mb-1">Apellyatsiya berish</h4>
             <p className="text-xs text-gray-500 leading-relaxed">Agar baholaringizdan norozi bo'lsangiz, imtihon natijalari e'lon qilingandan so'ng 3 kun ichida ariza berishingiz mumkin.</p>
           </div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-start gap-5">
           <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
             <AlertCircle size={24} />
           </div>
           <div>
             <h4 className="font-bold text-gray-800 mb-1">Qayta topshirish</h4>
             <p className="text-xs text-gray-500 leading-relaxed">60 balldan past natija ko'rsatgan fanlar bo'yicha qayta topshirish jadvali dekanat tomonidan e'lon qilinadi.</p>
           </div>
        </div>
      </div>
    </div>
  );
}
