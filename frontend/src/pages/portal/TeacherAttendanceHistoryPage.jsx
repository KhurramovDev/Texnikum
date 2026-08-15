import { useState, useEffect } from 'react';
import {
  History, Filter, Calendar, Users, CheckCircle, XCircle, Clock, AlertCircle
} from 'lucide-react';
import api from '../../api/client';

export default function TeacherAttendanceHistoryPage() {
  const [groups, setGroups]     = useState([]);
  const [selectedGroup, setSelectedGroup] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate]     = useState('');
  const [records, setRecords]   = useState([]);
  const [loading, setLoading]   = useState(false);

  useEffect(() => {
    api.get('/teacher/my-groups').then(res => setGroups(res.data)).catch(console.error);
    fetchHistory();
  }, []);

  const fetchHistory = () => {
    setLoading(true);
    let url = '/teacher/attendance?';
    if (selectedGroup) url += `groupId=${selectedGroup}&`;
    if (fromDate)      url += `fromDate=${fromDate}&`;
    if (toDate)        url += `toDate=${toDate}&`;

    api.get(url)
      .then(res => setRecords(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  const handleFilter = (e) => {
    e.preventDefault();
    fetchHistory();
  };

  const statusMap = {
    PRESENT: { label: 'Kirdi', bg: 'bg-emerald-100 text-emerald-700' },
    ABSENT:  { label: 'Kirmadi', bg: 'bg-red-100 text-red-700' },
    LATE:    { label: 'Kechikdi', bg: 'bg-amber-100 text-amber-700' },
    EXCUSED: { label: 'Sababli', bg: 'bg-blue-100 text-blue-700' },
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
          <History className="text-amber-500" size={32} />
          Davomat Tarixi
        </h1>
        <p className="text-sm font-medium text-gray-500 mt-1">
          O'zingiz tomonidan belgilangan barcha davomat yozuvlari ro'yxati
        </p>
      </div>

      {/* Filter Form */}
      <form onSubmit={handleFilter} className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Guruh</label>
          <select
            value={selectedGroup}
            onChange={e => setSelectedGroup(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-amber-500"
          >
            <option value="">Barchasi</option>
            {groups.map(g => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Dan (Sana)</label>
          <input
            type="date"
            value={fromDate}
            onChange={e => setFromDate(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Gacha (Sana)</label>
          <input
            type="date"
            value={toDate}
            onChange={e => setToDate(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-amber-500"
          />
        </div>

        <button
          type="submit"
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-6 py-2.5 rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2"
        >
          <Filter size={18} /> Sara
        </button>
      </form>

      {/* History Table */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
          <h3 className="font-extrabold text-slate-900">Yozuvlar ro'yxati</h3>
          <span className="text-xs font-bold text-gray-400">Jami: {records.length} ta</span>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 space-y-3">
              {[1, 2, 3, 4].map(n => <div key={n} className="h-12 bg-gray-50 rounded-xl animate-pulse" />)}
            </div>
          ) : records.length === 0 ? (
            <div className="text-center py-16 text-gray-400 font-medium text-sm">
              Davomat yozuvlari topilmadi
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-[11px] font-black text-gray-400 uppercase tracking-wider">
                  <th className="p-4">Sana</th>
                  <th className="p-4">Guruh</th>
                  <th className="p-4">Fan</th>
                  <th className="p-4">Talaba</th>
                  <th className="p-4">Holat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm font-medium">
                {records.map((rec) => {
                  const st = statusMap[rec.status] || { label: rec.status, bg: 'bg-gray-100' };
                  return (
                    <tr key={rec.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="p-4 font-bold text-slate-900">{rec.date}</td>
                      <td className="p-4 font-extrabold text-indigo-600">
                        {rec.lesson?.teacherAssignment?.group?.name || "—"}
                      </td>
                      <td className="p-4 font-bold text-slate-800">
                        {rec.lesson?.teacherAssignment?.subject?.name || "—"}
                      </td>
                      <td className="p-4 font-bold text-slate-900">
                        {rec.student?.user?.fullName || `ID ${rec.student?.id}`}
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
