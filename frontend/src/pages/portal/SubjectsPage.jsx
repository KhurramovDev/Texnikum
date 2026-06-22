import { useState } from 'react';
import {
  BookOpen, FileText, ClipboardList, ChevronRight,
  ArrowLeft, Calendar, Download, PlayCircle,
  CheckCircle2, Clock, MoreVertical, Search
} from 'lucide-react';

const subjects = [
  { id: 1, name: 'Python dasturlash', teacher: "Toshqo'lov B.S.", credits: 4, category: "IT",
    materials: [
      { name: 'Python asoslari (PDF)', size: '2.4 MB', type: 'pdf' },
      { name: 'OOP bo\'yicha videodars', size: '45 min', type: 'video' },
      { name: 'Laboratoriya ishlari to\'plami', size: '1.1 MB', type: 'pdf' }
    ],
    assignments: [
      { title: 'Lab ishi #1: O\'zgaruvchilar', due: '2024-05-15', status: 'done', grade: '95' },
      { title: 'Lab ishi #2: Funksiyalar', due: '2024-06-01', status: 'done', grade: '88' },
      { title: 'Lab ishi #3: OOP asoslari', due: '2024-06-20', status: 'pending', grade: null },
    ]
  },
  { id: 2, name: 'Ma\'lumotlar bazasi', teacher: 'Ergashev S.T.', credits: 3, category: "Data",
    materials: [
      { name: 'SQL asoslari (PDF)', size: '3.1 MB', type: 'pdf' },
      { name: 'PostgreSQL qo\'llanmasi', size: '1.5 MB', type: 'pdf' }
    ],
    assignments: [
      { title: 'Mustaqil ish: ERD diagramma', due: '2024-05-20', status: 'done', grade: '90' },
      { title: 'Kurs ishi: Kutubxona MBT', due: '2024-06-25', status: 'pending', grade: null },
    ]
  },
  { id: 3, name: 'Web texnologiyalari', teacher: "Toshqo'lov B.S.", credits: 4, category: "Web",
    materials: [
      { name: 'HTML/CSS asoslari', size: '1.8 MB', type: 'pdf' },
      { name: 'React.js kirish', size: '5.2 MB', type: 'pdf' }
    ],
    assignments: [
      { title: 'Vazifa #1: HTML sahifa', due: '2024-05-10', status: 'done', grade: '100' },
      { title: 'Vazifa #2: CSS dizayn', due: '2024-05-25', status: 'pending', grade: null },
    ]
  },
];

export default function SubjectsPage() {
  const [selected, setSelected] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  if (selected) {
    const subject = subjects.find(s => s.id === selected);
    const doneCount = subject.assignments.filter(a => a.status === 'done').length;
    const progress = Math.round((doneCount / subject.assignments.length) * 100);

    return (
      <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
        {/* Detail Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <button
            onClick={() => setSelected(null)}
            className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-primary-900 transition-colors w-fit bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100"
          >
            <ArrowLeft size={16} /> Orqaga qaytish
          </button>
          <div className="flex gap-2">
            <span className="px-4 py-2 bg-accent/10 text-accent-dark rounded-xl text-xs font-bold uppercase tracking-widest">
              {subject.category} Yo'nalishi
            </span>
            <span className="px-4 py-2 bg-primary-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest">
              {subject.credits} Kredit
            </span>
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-primary-900 mb-2">{subject.name}</h1>
                <p className="text-gray-500 font-medium flex items-center gap-2">
                  <User size={18} className="text-accent" /> {subject.teacher} • Asosiy mutaxassis
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Umumiy o'zlashtirish</p>
                <div className="flex items-center gap-4">
                  <div className="w-48 h-3 bg-gray-100 rounded-full overflow-hidden hidden md:block">
                    <div className="h-full bg-accent rounded-full" style={{ width: `${progress}%` }}></div>
                  </div>
                  <span className="text-2xl font-black text-primary-900">{progress}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Materials Section */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-primary-900 flex items-center gap-3">
                <FileText className="text-accent" /> Resurslar
              </h2>
              <button className="text-accent font-bold text-xs hover:underline">Barchasini yuklash</button>
            </div>
            <div className="space-y-4">
              {subject.materials.map((m, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all group">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                    m.type === 'video' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'
                  }`}>
                    {m.type === 'video' ? <PlayCircle size={24} /> : <Download size={24} />}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-800 text-sm">{m.name}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">{m.size} • {m.type}</p>
                  </div>
                  <button className="p-2 text-gray-300 hover:text-primary-900 transition-colors">
                    <Download size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Assignments Section */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-primary-900 flex items-center gap-3">
                <ClipboardList className="text-accent" /> Vazifalar
              </h2>
              <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-bold uppercase">
                {doneCount} bajarildi
              </span>
            </div>
            <div className="space-y-4">
              {subject.assignments.map((a, i) => (
                <div key={i} className={`p-5 rounded-2xl border-2 transition-all ${
                  a.status === 'done' ? 'bg-white border-gray-50' : 'bg-accent/5 border-dashed border-accent/20'
                }`}>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <h3 className={`font-bold text-sm ${a.status === 'done' ? 'text-gray-800' : 'text-primary-900'}`}>
                        {a.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] text-gray-400 flex items-center gap-1 font-bold">
                          <Calendar size={12} /> {new Date(a.due).toLocaleDateString('uz-UZ')}
                        </span>
                        {a.grade && (
                          <span className="text-[10px] text-green-600 font-black uppercase">
                            Baholandi: {a.grade}
                          </span>
                        )}
                      </div>
                    </div>
                    {a.status === 'done' ? (
                      <CheckCircle2 className="text-green-500" size={20} />
                    ) : (
                      <div className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center shadow-lg shadow-accent/20">
                        <ArrowRight size={18} />
                      </div>
                    )}
                  </div>
                  {!a.done && (
                    <button className="w-full mt-2 py-2 bg-white border border-gray-200 rounded-xl text-[10px] font-bold text-gray-500 hover:bg-gray-50 transition-colors">
                      Fayl topshirish
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-primary-900 flex items-center gap-3">
            <BookOpen size={32} className="text-accent" /> Fanlar ro'yxati
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">Joriy semestr davomidagi barcha o'quv fanlaringiz</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Fan yoki o'qituvchini qidiring..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-accent outline-none text-sm transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {subjects.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())).map(s => {
          const done = s.assignments.filter(a => a.status === 'done').length;
          const progress = Math.round((done / s.assignments.length) * 100);

          return (
            <button
              key={s.id}
              onClick={() => setSelected(s.id)}
              className="bg-white rounded-[2.5rem] p-8 text-left group hover:shadow-2xl transition-all duration-300 border border-gray-50 flex flex-col relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-[3rem] -z-0 group-hover:bg-accent/10 transition-colors"></div>

              <div className="w-14 h-14 bg-primary-900 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary-900/20 group-hover:bg-accent transition-colors relative z-10">
                <BookOpen size={24} className="text-white" />
              </div>

              <div className="mb-4">
                <span className="text-[10px] uppercase tracking-widest font-bold text-accent-dark bg-accent/10 px-3 py-1 rounded-full">
                  {s.category}
                </span>
              </div>

              <h2 className="text-xl font-bold text-primary-900 group-hover:text-accent-dark transition-colors mb-2 line-clamp-1">
                {s.name}
              </h2>
              <p className="text-xs text-gray-400 font-medium mb-6 flex items-center gap-1.5">
                <User size={14} className="text-accent" /> {s.teacher}
              </p>

              <div className="mt-auto space-y-4">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                  <span className="text-gray-400">O'zlashtirish</span>
                  <span className="text-primary-900">{progress}%</span>
                </div>
                <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400">
                    <ClipboardList size={14} /> {done}/{s.assignments.length} vazifa
                  </div>
                  <span className="text-[10px] font-bold text-primary-900 group-hover:translate-x-1 transition-transform">
                    Batafsil
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function User({ size, className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  );
}
