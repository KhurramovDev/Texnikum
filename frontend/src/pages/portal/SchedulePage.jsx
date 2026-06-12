import { Calendar } from 'lucide-react';

const days = ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma'];
const timeSlots = ['08:00 – 09:30', '09:45 – 11:15', '11:30 – 13:00', '13:45 – 15:15', '15:30 – 17:00'];

const schedule = {
  'Dushanba': {
    '08:00 – 09:30': { subject: 'Matematika', room: '205', teacher: 'Rahimov A.R.' },
    '09:45 – 11:15': { subject: 'Python dasturlash', room: '101-lab', teacher: 'Toshqo\'lov B.S.' },
    '13:45 – 15:15': { subject: 'Fizika', room: '204', teacher: 'Qodirov N.X.' },
  },
  'Seshanba': {
    '08:00 – 09:30': { subject: 'Ingliz tili', room: '310', teacher: 'Yusupova M.I.' },
    '09:45 – 11:15': { subject: 'Ma\'lumotlar bazasi', room: '102-lab', teacher: 'Ergashev S.T.' },
    '11:30 – 13:00': { subject: 'Algoritmlar', room: '205', teacher: 'Karimov J.B.' },
  },
  'Chorshanba': {
    '08:00 – 09:30': { subject: 'Matematika', room: '205', teacher: 'Rahimov A.R.' },
    '11:30 – 13:00': { subject: 'Web texnologiyalari', room: '101-lab', teacher: 'Toshqo\'lov B.S.' },
    '15:30 – 17:00': { subject: 'Jismoniy tarbiya', room: 'Sport zali', teacher: 'Mahmudov O.A.' },
  },
  'Payshanba': {
    '09:45 – 11:15': { subject: 'Ingliz tili', room: '310', teacher: 'Yusupova M.I.' },
    '11:30 – 13:00': { subject: 'Python dasturlash', room: '101-lab', teacher: 'Toshqo\'lov B.S.' },
    '13:45 – 15:15': { subject: 'Tarmoq asoslari', room: '103-lab', teacher: 'Xoliqov M.R.' },
  },
  'Juma': {
    '08:00 – 09:30': { subject: 'Ma\'lumotlar bazasi', room: '102-lab', teacher: 'Ergashev S.T.' },
    '09:45 – 11:15': { subject: 'Algoritmlar', room: '205', teacher: 'Karimov J.B.' },
  },
};

const subjectColors = {
  'Matematika': 'bg-blue-50 border-blue-200 text-blue-800',
  'Python dasturlash': 'bg-green-50 border-green-200 text-green-800',
  'Ingliz tili': 'bg-purple-50 border-purple-200 text-purple-800',
  'Fizika': 'bg-orange-50 border-orange-200 text-orange-800',
  "Ma'lumotlar bazasi": 'bg-red-50 border-red-200 text-red-800',
  'Algoritmlar': 'bg-yellow-50 border-yellow-200 text-yellow-800',
  'Web texnologiyalari': 'bg-teal-50 border-teal-200 text-teal-800',
  'Jismoniy tarbiya': 'bg-pink-50 border-pink-200 text-pink-800',
  'Tarmoq asoslari': 'bg-indigo-50 border-indigo-200 text-indigo-800',
};

const today = ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba', 'Yakshanba'][
  (new Date().getDay() + 6) % 7
];

export default function SchedulePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-1">
          <Calendar size={24} className="text-primary-900" /> Dars jadvali
        </h1>
        <p className="text-gray-500 text-sm">2023–2024 o'quv yili, 2-semestr</p>
      </div>

      {/* Desktop table */}
      <div className="card overflow-hidden hidden md:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider w-36">Vaqt</th>
                {days.map(day => (
                  <th key={day} className={`text-left p-4 text-xs font-semibold uppercase tracking-wider ${day === today ? 'text-primary-900 bg-primary-50' : 'text-gray-500'}`}>
                    {day} {day === today && <span className="ml-1 text-xs normal-case font-normal text-primary-500">(Bugun)</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timeSlots.map((slot, i) => (
                <tr key={slot} className={`border-b border-gray-50 ${i % 2 === 0 ? '' : 'bg-gray-50/30'}`}>
                  <td className="p-3 text-xs font-mono text-gray-400 align-top pt-4">{slot}</td>
                  {days.map(day => {
                    const lesson = schedule[day]?.[slot];
                    return (
                      <td key={day} className={`p-2 align-top ${day === today ? 'bg-primary-50/30' : ''}`}>
                        {lesson ? (
                          <div className={`rounded-lg border p-2.5 text-xs ${subjectColors[lesson.subject] || 'bg-gray-50 border-gray-200 text-gray-700'}`}>
                            <p className="font-semibold">{lesson.subject}</p>
                            <p className="opacity-70 mt-0.5">{lesson.teacher}</p>
                            <p className="opacity-60 mt-0.5">🚪 {lesson.room}-xona</p>
                          </div>
                        ) : (
                          <div className="h-8" />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile: per-day cards */}
      <div className="md:hidden space-y-4">
        {days.map(day => (
          <div key={day} className={`card overflow-hidden ${day === today ? 'ring-2 ring-primary-900' : ''}`}>
            <div className={`px-4 py-2.5 ${day === today ? 'bg-primary-900 text-white' : 'bg-gray-50 text-gray-700'}`}>
              <span className="font-semibold text-sm">{day}</span>
              {day === today && <span className="ml-2 text-xs text-blue-200">Bugun</span>}
            </div>
            <div className="p-3 space-y-2">
              {timeSlots.map(slot => {
                const lesson = schedule[day]?.[slot];
                if (!lesson) return null;
                return (
                  <div key={slot} className={`rounded-lg border p-3 text-xs ${subjectColors[lesson.subject] || 'bg-gray-50 border-gray-200'}`}>
                    <div className="font-mono text-gray-500 mb-1">{slot}</div>
                    <div className="font-semibold">{lesson.subject}</div>
                    <div className="opacity-70 mt-0.5">{lesson.teacher} · {lesson.room}-xona</div>
                  </div>
                );
              })}
              {!Object.values(schedule[day] || {}).length && (
                <p className="text-gray-400 text-xs py-2 text-center">Darslar yo'q</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
