import { useState, useEffect } from 'react';
import { Users, Plus, Edit2, Trash2, UserPlus, X, Check, Search, BookOpen } from 'lucide-react';
import api from '../../api/client';

export default function AdminGroupsPage() {
  const [groups, setGroups] = useState([]);
  const [students, setStudents] = useState([]); // All available students
  const [loading, setLoading] = useState(true);

  // Group Modal
  const [showModal, setShowModal] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);
  const [formData, setFormData] = useState({ name: '', specialty: '', course: 1, academicYear: '2024-2025' });

  // Manage Group Students Modal
  const [managingGroup, setManagingGroup] = useState(null);
  const [groupStudents, setGroupStudents] = useState([]);
  const [selectedStudentIdToAdd, setSelectedStudentIdToAdd] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    setLoading(true);
    Promise.all([
      api.get('/admin/groups'),
      api.get('/admin/students')
    ]).then(([groupsRes, studentsRes]) => {
      setGroups(groupsRes.data);
      setStudents(studentsRes.data);
    }).catch(console.error)
      .finally(() => setLoading(false));
  };

  const handleOpenCreateModal = () => {
    setEditingGroup(null);
    setFormData({ name: '', specialty: '', course: 1, academicYear: '2024-2025' });
    setShowModal(true);
  };

  const handleOpenEditModal = (g) => {
    setEditingGroup(g);
    setFormData({ name: g.name, specialty: g.specialty || '', course: g.course || 1, academicYear: g.academicYear || '2024-2025' });
    setShowModal(true);
  };

  const handleSaveGroup = (e) => {
    e.preventDefault();
    if (editingGroup) {
      api.put(`/admin/groups/${editingGroup.id}`, formData)
        .then(() => { setShowModal(false); fetchData(); })
        .catch(err => alert(err.response?.data?.message || "Xatolik yuz berdi"));
    } else {
      api.post('/admin/groups', formData)
        .then(() => { setShowModal(false); fetchData(); })
        .catch(err => alert(err.response?.data?.message || "Xatolik yuz berdi"));
    }
  };

  const handleDeleteGroup = (id) => {
    if (!window.confirm("Haqiqatdan ham ushbu guruhni o'chirmoqchimisiz?")) return;
    api.delete(`/admin/groups/${id}`).then(fetchData).catch(console.error);
  };

  // Manage Group Students
  const handleOpenManageStudents = (g) => {
    setManagingGroup(g);
    api.get(`/admin/groups/${g.id}/students`).then(res => {
      setGroupStudents(res.data);
    }).catch(console.error);
  };

  const handleAddStudentToGroup = (e) => {
    e.preventDefault();
    if (!selectedStudentIdToAdd || !managingGroup) return;

    api.post(`/admin/groups/${managingGroup.id}/students`, { studentId: Number(selectedStudentIdToAdd) })
      .then(() => {
        setSelectedStudentIdToAdd('');
        handleOpenManageStudents(managingGroup);
      })
      .catch(err => alert(err.response?.data?.message || "Talabani qo'shishda xatolik"));
  };

  const handleRemoveStudentFromGroup = (studentId) => {
    if (!managingGroup) return;
    api.delete(`/admin/groups/${managingGroup.id}/students/${studentId}`)
      .then(() => handleOpenManageStudents(managingGroup))
      .catch(console.error);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-primary-900 flex items-center gap-3">
            <Users className="text-accent" size={32} />
            Guruhlar Boshqaruvi
          </h1>
          <p className="text-gray-500 text-sm font-medium mt-1">O'quv guruhlarini yaratish va talabalarni biriktirish</p>
        </div>
        <button
          onClick={handleOpenCreateModal}
          className="flex items-center gap-2 bg-accent hover:bg-amber-600 text-white font-extrabold px-6 py-3.5 rounded-2xl shadow-lg shadow-accent/20 transition-all text-sm w-fit"
        >
          <Plus size={20} /> Yangi Guruh
        </button>
      </div>

      {/* Groups Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(n => <div key={n} className="h-44 bg-white rounded-[2.5rem] animate-pulse border border-gray-100" />)}
        </div>
      ) : groups.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] p-12 text-center text-gray-400 font-medium">Hozircha guruhlar mavjud emas</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.map(g => (
            <div key={g.id} className="bg-white rounded-[2.5rem] p-6 border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-xl uppercase">
                    {g.course}-kurs
                  </span>
                  <span className="text-xs font-bold text-gray-400">{g.academicYear}</span>
                </div>
                <h3 className="text-2xl font-black text-primary-900">{g.name}</h3>
                <p className="text-xs text-gray-500 font-semibold">{g.specialty || "Mutaxassislik kiritilmagan"}</p>
              </div>

              <div className="pt-6 border-t border-gray-50 flex items-center justify-between mt-4">
                <button
                  onClick={() => handleOpenManageStudents(g)}
                  className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-2 rounded-xl"
                >
                  <UserPlus size={16} /> Talabalar
                </button>

                <div className="flex items-center gap-1">
                  <button onClick={() => handleOpenEditModal(g)} className="p-2 text-gray-400 hover:text-primary-900 hover:bg-gray-100 rounded-xl">
                    <Edit2 size={16} />
                  </button>
                  <button onClick={() => handleDeleteGroup(g.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Group Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-8 max-w-md w-full shadow-2xl space-y-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-primary-900">
                {editingGroup ? "Guruhni Tahrirlash" : "Yangi Guruh Qo'shish"}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>

            <form onSubmit={handleSaveGroup} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Guruh Nomi (masalan: AT-101)</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:border-accent text-sm font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Mutaxassislik</label>
                <input
                  type="text"
                  value={formData.specialty}
                  onChange={e => setFormData({ ...formData, specialty: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:border-accent text-sm font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Kurs</label>
                  <select
                    value={formData.course}
                    onChange={e => setFormData({ ...formData, course: Number(e.target.value) })}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:border-accent text-sm font-bold"
                  >
                    <option value={1}>1-kurs</option>
                    <option value={2}>2-kurs</option>
                    <option value={3}>3-kurs</option>
                    <option value={4}>4-kurs</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-1">O'quv yili</label>
                  <input
                    type="text"
                    value={formData.academicYear}
                    onChange={e => setFormData({ ...formData, academicYear: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:border-accent text-sm font-bold"
                  />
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

      {/* Manage Students Modal */}
      {managingGroup && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-8 max-w-xl w-full shadow-2xl space-y-6 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div>
                <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-xl">
                  {managingGroup.name}
                </span>
                <h3 className="text-xl font-extrabold text-primary-900 mt-2">Guruh Talabalari</h3>
              </div>
              <button onClick={() => setManagingGroup(null)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>

            {/* Add Student Form */}
            <form onSubmit={handleAddStudentToGroup} className="flex gap-2">
              <select
                value={selectedStudentIdToAdd}
                onChange={e => setSelectedStudentIdToAdd(e.target.value)}
                className="flex-1 px-4 py-3 rounded-2xl border border-gray-200 text-sm font-bold focus:outline-none focus:border-accent"
              >
                <option value="">-- Talabani tanlang --</option>
                {students.map(st => (
                  <option key={st.id} value={st.id}>
                    {st.user?.fullName || `ID: ${st.id}`} ({st.studentCode || "Kod yo'q"})
                  </option>
                ))}
              </select>
              <button type="submit" className="bg-indigo-600 text-white font-extrabold px-6 py-3 rounded-2xl text-sm flex items-center gap-1 shadow-md">
                <Plus size={18} /> Qo'shish
              </button>
            </form>

            {/* Group Students List */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {groupStudents.length === 0 ? (
                <p className="text-center py-8 text-gray-400 text-xs font-medium">Ushbu guruhda talabalar yo'q</p>
              ) : (
                groupStudents.map(st => (
                  <div key={st.id} className="p-3 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                    <div>
                      <p className="font-extrabold text-sm text-primary-900">{st.user?.fullName}</p>
                      <p className="text-xs text-gray-400">ID: {st.studentCode || "—"}</p>
                    </div>
                    <button
                      onClick={() => handleRemoveStudentFromGroup(st.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-xl"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
