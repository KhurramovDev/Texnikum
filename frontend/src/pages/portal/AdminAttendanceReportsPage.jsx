import { useState, useEffect } from 'react';
import { CheckSquare, Filter, Calendar, Users, PieChart, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';
import api from '../../api/client';

export default function AdminAttendanceReportsPage() {
  const [groups, setGroups]     = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedGroup, setSelectedGroup]     = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate]     = useState('');
  const [reports, setReports]   = useState([]);
  const [loading, setLoading]   = useState(false);

  useEffect(() => {
    Promise.all([
      api.get('/admin/groups'),
      api.get('/admin/subjects')
    ]).then(([groupsRes, subjectsRes]) => {
      setGroups(groupsRes.data);
      setSubjects(subjectsRes.data);
    }).catch(console.error);
    fetchReports();
  }, []);

  const fetchReports = () => {
    setLoading(true);
    let url = '/admin/attendance/reports?';
    if (selectedGroup)   url += `groupId=${selectedGroup}&`;
    if (selectedSubject) url += `subjectId=${selectedSubject}&`;
    if (fromDate)        url += `from=${fromDate}&`;
    if (toDate)          url += `to=${toDate}&`;

    api.get(url)
      .then(res => setReports(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  const handleFilter = (e) => {
    e.preventDefault();
    fetchReports();
  };

  const total = reports.length;
  const presentCount = reports.filter(r => r.status === 'PRESENT').length;
  const absentCount  = reports.filter(r => r.status === 'ABSENT').length;
  const lateCount    = reports.filter(r => r.status === 'LATE').length;
  const excusedCount = reports.filter(r => r.status === 'EXCUSED').length;

  const presentPercentage = total > 0 ? Math.round((presentCount / total) * 100) : 0;

  const statusMap = {
    PRESENT: { label: 'Kirdi', bg: 'bg-emerald-100 text-emerald-700' },
    ABSENT:  { label: 'Kirmadi', bg: 'bg-red-100 text-red-700' },
    LATE:    { label: 'Kechikdi', bg: 'bg-amber-100 text-amber-700' },
    EXCUSED: { label: 'Sababli', bg: 'bg-blue-100 text-blue-700' },
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-extrabold text-primary-900 flex items-center gap-3">
          <CheckSquare className="text-accent" size={32} />
          Davomat Hisobotlari
        </h1>
        <p className="text-gray-500 text-sm font-medium mt-1">Barcha guruhlar va o'qituvchilar bo'yicha davomat statistikasi</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase">Jami Belgilanganlar</p>
          <h3 className="text-3xl font-black text-primary-900 mt-1">{total} ta</h3>
        </div>
        <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <p className="text-xs font-bold text-emerald-600 uppercase">Darsga Kelganlar</p>
          <h3 className="text-3xl font-black text-emerald-600 mt-1">{presentCount} ta ({presentPercentage}%)</h3>
        </div>
        <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <p className="text-xs font-bold text-red-500 uppercase">Darsga Kelmaganlar</p>
          <h3 className="text-3xl font-black text-red-500 mt-1">{absentCount} ta</h3>
        </div>
        <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <p className="text-xs font-bold text-amber-500 uppercase">Kechikkan / Sababli</p>
          <h3 className="text-3xl font-black text-amber-500 mt-1">{lateCount + excusedCount} ta</h3>
        </div>
      </div>

      {/* Filter Form */}
      <form onSubmit={handleFilter} className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 items-end">
        <div>
          <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Guruh</label>
          <select
            value={selectedGroup}
            onChange={e => setSelectedGroup(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-accent"
          >
            <option value="">Barcha guruhlar</option>
            {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Fan</label>
          <select
            value={selectedSubject}
            onChange={e => setSelectedSubject(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-accent"
          >
            <option value="">Barcha fanlar</option>
            {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Dan (Sana)</label>
          <input
            type="date"
            value={fromDate}
            onChange={e => setFromDate(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-accent"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Gacha (Sana)</label>
          <input
            type="date"
            value={toDate}
            onChange={e => setToDate(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-accent"
          />
        </div>

        <button
          type="submit"
          className="bg-accent hover:bg-amber-600 text-white font-extrabold px-6 py-2.5 rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2"
        >
          <Filter size={18} /> Filtrlash
        </button>
      </form>

      {/* Reports Table */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
          <h3 className="font-extrabold text-primary-900">Davomat Jadvali</h3>
          <span className="text-xs font-bold text-gray-400">Jami Yozuvlar: {reports.length}</span>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 space-y-3">
              {[1, 2, 3].map(n => <div key={n} className="h-12 bg-gray-50 rounded-xl animate-pulse" />)}
            </div>
          ) : reports.length === 0 ? (
            <div className="text-center py-16 text-gray-400 font-medium text-sm">Natijalar topilmadi</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-[11px] font-black text-gray-400 uppercase tracking-wider">
                  <th className="p-4">Sana</th>
                  <th className="p-4">Guruh</th>
                  <th className="p-4">Fan</th>
                  <th className="p-4">O'qituvchi</th>
                  <th className="p-4">Talaba</th>
                  <th className="p-4">Holat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm font-medium">
                {reports.map((r) => {
                  const st = statusMap[r.status] || { label: r.status, bg: 'bg-gray-100' };
                  return (
                    <tr key={r.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="p-4 font-bold text-primary-900">{r.date}</td>
                      <td className="p-4 font-extrabold text-indigo-600">
                        {r.lesson?.teacherAssignment?.group?.name || "—"}
                      </td>
                      <td className="p-4 font-bold text-slate-800">
                        {r.lesson?.teacherAssignment?.subject?.name || "—"}
                      </td>
                      <td className="p-4 text-gray-600 font-semibold">
                        {r.lesson?.teacherAssignment?.teacher?.fullName || "—"}
                      </td>
                      <td className="p-4 font-extrabold text-slate-900">
                        {r.student?.user?.fullName || `ID ${r.student?.id}`}
                      </td>
                      <td className="p-4">
                        <span className={`text-xs font-black px-3 py-1 rounded-lg uppercase ${st.bg}`}>
                          {st.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
