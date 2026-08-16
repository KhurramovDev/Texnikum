import { useState, useEffect } from 'react';
import { BookOpenCheck, Plus, Trash2, X, Check, Users, GraduationCap, BookOpen } from 'lucide-react';
import api from '../../api/client';

export default function AdminTeacherAssignmentsPage() {
  const [assignments, setAssignments] = useState([]);
  const [teachers, setTeachers]       = useState([]);
  const [subjects, setSubjects]       = useState([]);
  const [groups, setGroups]           = useState([]);
  const [loading, setLoading]         = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData]   = useState({
    teacherId: '', subjectId: '', groupId: '', academicYear: '2024-2025', semester: 1, hoursPerWeek: 2
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    setLoading(true);
    Promise.all([
      api.get('/admin/teacher-assignments'),
      api.get('/teachers'),
      api.get('/admin/subjects'),
      api.get('/admin/groups')
    ]).then(([assignRes, teachRes, subjRes, groupRes]) => {
      setAssignments(assignRes.data);
      setTeachers(teachRes.data);
      setSubjects(subjRes.data);
      setGroups(groupRes.data);
    }).catch(console.error)
      .finally(() => setLoading(false));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.teacherId || !formData.subjectId || !formData.groupId) {
      alert("Iltimos, o'qituvchi, fan va guruhni tanlang");
      return;
    }

    api.post('/admin/teacher-assignments', formData)
      .then(() => { setShowModal(false); fetchData(); })
      .catch(err => alert(err.response?.data?.message || "Xatolik yuz berdi"));
  };

  const handleDelete = (id) => {
    if (!window.confirm("Haqiqatdan ham ushbu biriktiruvni o'chirmoqchimisiz?")) return;
    api.delete(`/admin/teacher-assignments/${id}`).then(fetchData).catch(console.error);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-primary-900 flex items-center gap-3">
            <BookOpenCheck className="text-accent" size={32} />
            O'qituvchi - Fan - Guruh Biriktirmalari
          </h1>
          <p className="text-gray-500 text-sm font-medium mt-1">O'qituvchilarga fan va guruhlarni biriktirish (Assignments)</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-accent hover:bg-amber-600 text-white font-extrabold px-6 py-3.5 rounded-2xl shadow-lg shadow-accent/20 transition-all text-sm w-fit"
        >
          <Plus size={20} /> Yangi Biriktirish
        </button>
      </div>

      {/* Assignments Table */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
          <h3 className="font-extrabold text-primary-900">Biriktirmalar Ro'yxati</h3>
          <span className="text-xs font-bold text-gray-400">Jami: {assignments.length} ta</span>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 space-y-3">
              {[1, 2, 3].map(n => <div key={n} className="h-14 bg-gray-50 rounded-2xl animate-pulse" />)}
            </div>
          ) : assignments.length === 0 ? (
            <div className="text-center py-16 text-gray-400 font-medium text-sm">Hali biriktirmalar yaratilmagan</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-[11px] font-black text-gray-400 uppercase tracking-wider">
                  <th className="p-4">O'qituvchi</th>
                  <th className="p-4">Fan</th>
                  <th className="p-4">Guruh</th>
                  <th className="p-4">O'quv Yili / Semestr</th>
                  <th className="p-4">Haftalik Soat</th>
                  <th className="p-4 text-right">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm font-medium">
                {assignments.map(a => (
                  <tr key={a.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 font-extrabold text-primary-900 flex items-center gap-2">
                      <GraduationCap size={18} className="text-accent" /> {a.teacher?.fullName}
                    </td>
                    <td className="p-4 font-bold text-slate-800">
                      <BookOpen size={16} className="inline mr-1.5 text-indigo-500" /> {a.subject?.name}
                    </td>
                    <td className="p-4 font-extrabold text-indigo-600">
                      <span className="bg-indigo-50 px-3 py-1 rounded-xl">
                        {a.group?.name}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-gray-500">
                      {a.academicYear} ({a.semester}-semestr)
                    </td>
                    <td className="p-4 font-bold text-slate-900">{a.hoursPerWeek} soat</td>
                    <td className="p-4 text-right">
                      <button onClick={() => handleDelete(a.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-xl">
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
              <h3 className="text-xl font-extrabold text-primary-900">Yangi Biriktirish Yaratish</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-1">O'qituvchi</label>
                <select
                  required
                  value={formData.teacherId}
                  onChange={e => setFormData({ ...formData, teacherId: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-accent"
                >
                  <option value="">-- O'qituvchini tanlang --</option>
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>{t.fullName} ({t.subject || "Fan yo'q"})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Fan</label>
                <select
                  required
                  value={formData.subjectId}
                  onChange={e => setFormData({ ...formData, subjectId: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-accent"
                >
                  <option value="">-- Fanni tanlang --</option>
                  {subjects.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Guruh</label>
                <select
                  required
                  value={formData.groupId}
                  onChange={e => setFormData({ ...formData, groupId: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-accent"
                >
                  <option value="">-- Guruhni tanlang --</option>
                  {groups.map(g => (
                    <option key={g.id} value={g.id}>{g.name} ({g.course}-kurs)</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-1">O'quv yili</label>
                  <input
                    type="text"
                    value={formData.academicYear}
                    onChange={e => setFormData({ ...formData, academicYear: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Semestr</label>
                  <select
                    value={formData.semester}
                    onChange={e => setFormData({ ...formData, semester: Number(e.target.value) })}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-accent"
                  >
                    <option value={1}>1-semestr</option>
                    <option value={2}>2-semestr</option>
                  </select>
                </div>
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
