import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, FileText, ClipboardList, ChevronRight, ArrowLeft, Calendar } from 'lucide-react';

const subjects = [
  { id: 1, name: 'Python dasturlash', teacher: "Toshqo'lov B.S.", credits: 4,
    materials: ['Python asoslari (PDF)', 'OOP bo\'yicha qo\'llanma', 'Laboratoriya ishlari to\'plami'],
    assignments: [
      { title: 'Lab ishi #1: O\'zgaruvchilar va operatorlar', due: '2024-05-15', done: true },
      { title: 'Lab ishi #2: Funksiyalar va modullar', due: '2024-06-01', done: true },
      { title: 'Lab ishi #3: OOP asoslari', due: '2024-06-20', done: false },
    ]
  },
  { id: 2, name: 'Ma\'lumotlar bazasi', teacher: 'Ergashev S.T.', credits: 3,
    materials: ['SQL asoslari (PDF)', 'PostgreSQL qo\'llanmasi', 'ERD diagrammalar'],
    assignments: [
      { title: 'MustaqilIsh: ERD diagramma tuzish', due: '2024-05-20', done: true },
      { title: 'Kurs ishi: Kutubxona MBT', due: '2024-06-25', done: false },
    ]
  },
  { id: 3, name: 'Web texnologiyalari', teacher: "Toshqo'lov B.S.", credits: 4,
    materials: ['HTML/CSS asoslari', 'JavaScript kirish', 'React.js qo\'llanmasi'],
    assignments: [
      { title: 'Vazifa #1: HTML sahifa yaratish', due: '2024-05-10', done: true },
      { title: 'Vazifa #2: CSS bilan dizayn', due: '2024-05-25', done: false },
    ]
  },
  { id: 4, name: 'Matematika', teacher: 'Rahimov A.R.', credits: 3,
    materials: ['Algebra va tahlil (PDF)', 'Masalalar to\'plami', 'Imtihon savollari'],
    assignments: [
      { title: 'Uy vazifasi #5: Integral hisoblash', due: '2024-05-22', done: true },
    ]
  },
  { id: 5, name: 'Ingliz tili', teacher: 'Yusupova M.I.', credits: 2,
    materials: ['New Headway Intermediate', 'IT atamalar lug\'ati', 'Grammar exercises'],
    assignments: [
      { title: 'Essay: My future career', due: '2024-06-05', done: false },
    ]
  },
  { id: 6, name: 'Tarmoq asoslari', teacher: 'Xoliqov M.R.', credits: 3,
    materials: ['Cisco CCNA materiallar', 'Tarmoq protokollari', 'Wireshark qo\'llanmasi'],
    assignments: [
      { title: 'Lab: Cisco Packet Tracer', due: '2024-06-10', done: false },
    ]
  },
];

export default function SubjectsPage() {
  const [selected, setSelected] = useState(null);

  if (selected) {
    const subject = subjects.find(s => s.id === selected);
    const done = subject.assignments.filter(a => a.done).length;
    return (
      <div className="space-y-6">
        <button onClick={() => setSelected(null)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary-900 transition-colors">
          <ArrowLeft size={16} /> Orqaga
        </button>
        <div className="card p-6">
          <div className="flex items-start gap-4 mb-5">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <BookOpen size={22} className="text-primary-900" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">{subject.name}</h1>
              <p className="text-gray-500 text-sm">{subject.teacher} · {subject.credits} kredit</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Materials */}
          <div className="card p-6">
            <h2 className="font-bold text-gray-800 flex items-center gap-2 mb-4">
              <FileText size={18} className="text-primary-900" /> O'quv materiallari
            </h2>
            <ul className="space-y-2.5">
              {subject.materials.map((m, i) => (
                <li key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-primary-50 transition-colors cursor-pointer group">
                  <FileText size={16} className="text-primary-900 flex-shrink-0" />
                  <span className="text-sm text-gray-700 group-hover:text-primary-900 transition-colors">{m}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Assignments */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-800 flex items-center gap-2">
                <ClipboardList size={18} className="text-primary-900" /> Vazifalar
              </h2>
              <span className="badge bg-green-50 text-green-700">{done}/{subject.assignments.length} bajarildi</span>
            </div>
            <ul className="space-y-3">
              {subject.assignments.map((a, i) => (
                <li key={i} className={`flex items-start gap-3 p-3 rounded-lg border ${a.done ? 'bg-green-50 border-green-100' : 'bg-yellow-50 border-yellow-100'}`}>
                  <div className={`w-5 h-5 rounded-full flex-shrink-0 mt-0.5 flex items-center justify-center ${a.done ? 'bg-green-500' : 'bg-yellow-400'}`}>
                    {a.done ? <span className="text-white text-xs">✓</span> : <span className="text-white text-xs">!</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${a.done ? 'text-green-800' : 'text-yellow-800'}`}>{a.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1"><Calendar size={11} /> Muddat: {new Date(a.due).toLocaleDateString('uz-UZ')}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-1">
          <BookOpen size={24} className="text-primary-900" /> Fanlar
        </h1>
        <p className="text-gray-500 text-sm">2023–2024 o'quv yili, 2-semestr</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map(s => {
          const done = s.assignments.filter(a => a.done).length;
          return (
            <button key={s.id} onClick={() => setSelected(s.id)} className="card p-6 text-left group hover:scale-[1.01] transition-transform">
              <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                <BookOpen size={20} className="text-primary-900" />
              </div>
              <h2 className="font-bold text-gray-800 group-hover:text-primary-900 transition-colors mb-1">{s.name}</h2>
              <p className="text-gray-500 text-xs mb-3">{s.teacher}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="badge bg-blue-50 text-blue-700">{s.credits} kredit</span>
                <span className="text-gray-500">{done}/{s.assignments.length} vazifa</span>
              </div>
              <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary-900 rounded-full transition-all" style={{ width: `${(done / s.assignments.length) * 100}%` }} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
