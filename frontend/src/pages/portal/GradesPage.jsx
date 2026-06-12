import { BarChart2, TrendingUp } from 'lucide-react';

const grades = [
  { subject: 'Python dasturlash', current: 88, midterm: 85, final: null, credits: 4 },
  { subject: "Ma'lumotlar bazasi", current: 76, midterm: 80, final: null, credits: 3 },
  { subject: 'Web texnologiyalari', current: 92, midterm: 90, final: null, credits: 4 },
  { subject: 'Matematika', current: 70, midterm: 68, final: null, credits: 3 },
  { subject: 'Ingliz tili', current: 95, midterm: 88, final: null, credits: 2 },
  { subject: 'Tarmoq asoslari', current: 82, midterm: 79, final: null, credits: 3 },
];

const getLetterGrade = (score) => {
  if (score >= 91) return { letter: 'A', color: 'text-green-600 bg-green-50' };
  if (score >= 76) return { letter: 'B', color: 'text-blue-600 bg-blue-50' };
  if (score >= 61) return { letter: 'C', color: 'text-yellow-600 bg-yellow-50' };
  if (score >= 55) return { letter: 'D', color: 'text-orange-600 bg-orange-50' };
  return { letter: 'F', color: 'text-red-600 bg-red-50' };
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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-1">
          <BarChart2 size={24} className="text-primary-900" /> Baholar
        </h1>
        <p className="text-gray-500 text-sm">2023–2024 o'quv yili, 2-semestr</p>
      </div>

      {/* GPA Summary */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="card p-6 text-center sm:col-span-1">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">O'rtacha ball (GPA)</p>
          <div className="text-5xl font-bold text-primary-900 mb-1">{gpa.toFixed(1)}</div>
          <span className={`badge ${color} text-sm px-3 py-1`}>{letter}</span>
        </div>
        <div className="card p-6 text-center">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Jami kreditlar</p>
          <div className="text-4xl font-bold text-gray-800 mb-1">{totalCredits}</div>
          <p className="text-gray-400 text-sm">kredit</p>
        </div>
        <div className="card p-6 text-center">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Fanlar soni</p>
          <div className="text-4xl font-bold text-gray-800 mb-1">{grades.length}</div>
          <p className="text-gray-400 text-sm">fan</p>
        </div>
      </div>

      {/* Grades Table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
          <TrendingUp size={18} className="text-primary-900" />
          <h2 className="font-bold text-gray-800">Fan bo'yicha baholar</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Fan</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Joriy</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Oraliq</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Yakuniy</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Baho</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Ko'rsatkich</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {grades.map((g) => {
                const { letter, color } = getLetterGrade(g.current);
                return (
                  <tr key={g.subject} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-800 text-sm">{g.subject}</p>
                      <p className="text-gray-400 text-xs">{g.credits} kredit</p>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className="font-bold text-gray-800">{g.current}</span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className="text-gray-600">{g.midterm}</span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className="text-gray-400 italic text-sm">{g.final ?? 'Kutilmoqda'}</span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className={`badge font-bold ${color}`}>{letter}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden min-w-16">
                          <div
                            className={`h-full rounded-full transition-all ${getBarColor(g.current)}`}
                            style={{ width: `${g.current}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-400 w-8">{g.current}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
