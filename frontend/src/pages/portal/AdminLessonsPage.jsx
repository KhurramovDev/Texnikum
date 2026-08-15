import { useState, useEffect } from 'react';
import { Calendar, Plus, Trash2, X, Clock, MapPin, BookOpenCheck } from 'lucide-react';
import api from '../../api/client';

const daysOfWeek = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];

export default function AdminLessonsPage() {
  const [lessons, setLessons]         = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading]         = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData]   = useState({
    teacherAssignmentId: '', dayOfWeek: 'Dushanba', startTime: '08:30', endTime: '09:50', room: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    setLoading(true);
    Promise.all([
      api.get('/admin/lessons'),
      api.get('/admin/teacher-assignments')
    ]).then(([lessonsRes, assignRes]) => {
      setLessons(lessonsRes.data);
      setAssignments(assignRes.data);
    }).catch(console.error)
      .finally(() => setLoading(false));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.teacherAssignmentId) {
      alert("Iltimos, o'qituvchi biriktirmasini tanlang");
      return;
    }

    api.post('/admin/lessons', formData)
      .then(() => { setShowModal(false); fetchData(); })
      .catch(err => alert(err.response?.data?.message || "Xatolik yuz berdi"));
  };

  const handleDelete = (id) => {
    if (!window.confirm("Haqiqatdan ham dars jadvali yozuvini o'chirmoqchimisiz?")) return;
    api.delete(`/admin/lessons/${id}`).then(fetchData).catch(console.error);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-primary-900 flex items-center gap-3">
            <Calendar className="text-accent" size={32} />
            Dars Jadvali Yozuvlari (Lessons)
          </h1>
          <p className="text-gray-500 text-sm font-medium mt-1">O'qituvchi biriktirmalari asosida haftalik dars vaqtlarini belgilash</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-accent hover:bg-amber-600 text-white font-extrabold px-6 py-3.5 rounded-2xl shadow-lg shadow-accent/20 transition-all text-sm w-fit"
        >
          <Plus size={20} /> Yangi Dars Yozuvi
        </button>
      </div>

      {/* Lessons Table */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
          <h3 className="font-extrabold text-primary-900">Jadval Yozuvlari</h3>
          <span className="text-xs font-bold text-gray-400">Jami: {lessons.length} ta</span>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 space-y-3">
              {[1, 2, 3].map(n => <div key={n} className="h-14 bg-gray-50 rounded-2xl animate-pulse" />)}
            </div>
          ) : lessons.length === 0 ? (
            <div className="text-center py-16 text-gray-400 font-medium text-sm">Dars yozuvlari topilmadi</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-[11px] font-black text-gray-400 uppercase tracking-wider">
                  <th className="p-4">Kun</th>
                  <th className="p-4">Vaqt</th>
                  <th className="p-4">Guruh</th>
                  <th className="p-4">Fan</th>
                  <th className="p-4">O'qituvchi</th>
                  <th className="p-4">Xona</th>
                  <th className="p-4 text-right">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm font-medium">
                {lessons.map(l => (
                  <tr key={l.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 font-extrabold text-primary-900">{l.dayOfWeek}</td>
                    <td className="p-4 font-bold text-gray-600 flex items-center gap-1">
                      <Clock size={14} className="text-accent" /> {l.startTime} - {l.endTime}
                    </td>
                    <td className="p-4 font-extrabold text-indigo-600">
                      <span className="bg-indigo-50 px-3 py-1 rounded-xl">{l.teacherAssignment?.group?.name}</span>
                    </td>
                    <td className="p-4 font-bold text-slate-800">{l.teacherAssignment?.subject?.name}</td>
                    <td className="p-4 font-semibold text-slate-900">{l.teacherAssignment?.teacher?.fullName}</td>
                    <td className="p-4 text-gray-500 font-semibold">{l.room || "—"}</td>
                    <td className="p-4 text-right">
                      <button onClick={() => handleDelete(l.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-xl">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-8 max-w-md w-full shadow-2xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-primary-900">Yangi Dars Yozuvi Qo'shish</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-1">O'qituvchi - Fan - Guruh Biriktirmasi</label>
                <select
                  required
                  value={formData.teacherAssignmentId}
                  onChange={e => setFormData({ ...formData, teacherAssignmentId: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-accent"
                >
                  <option value="">-- Biriktirishni tanlang --</option>
                  {assignments.map(a => (
                    <option key={a.id} value={a.id}>
                      {a.group?.name} — {a.subject?.name} ({a.teacher?.fullName})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Hafta Kuni</label>
                <select
                  value={formData.dayOfWeek}
                  onChange={e => setFormData({ ...formData, dayOfWeek: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-accent"
                >
                  {daysOfWeek.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Boshlanish Vaqti</label>
                  <input
                    type="time"
                    required
                    value={formData.startTime}
                    onChange={e => setFormData({ ...formData, startTime: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Tugash Vaqti</label>
                  <input
                    type="time"
                    required
                    value={formData.endTime}
                    onChange={e => setFormData({ ...formData, endTime: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Xona (Auditoriya)</label>
                <input
                  type="text"
                  placeholder="masalan: 302-xona"
                  value={formData.room}
                  onChange={e => setFormData({ ...formData, room: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-accent"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="px-6 py-3 rounded-2xl border border-gray-200 text-sm font-bold text-gray-600">Bekor qilish</button>
                <button type="submit" className="px-6 py-3 rounded-2xl bg-accent text-white text-sm font-extrabold shadow-lg shadow-accent/20">Saqlash</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
