import { useState, useEffect } from 'react';
import api from '../../api/client';
import {
  Users, Search, Trash2, AlertCircle, Plus,
  Filter, Download, GraduationCap, Pencil,
  Mail, Hash, ChevronRight, X, Save
} from 'lucide-react';

const emptyForm = {
  fullName: '', email: '', password: 'student123',
  phone: '', studentCode: '', groupName: '', enrollmentYear: new Date().getFullYear()
};

export default function AdminStudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchStudents = () => {
    setLoading(true);
    api.get('/admin/students')
      .then(res => setStudents(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchStudents(); }, []);

  const openCreate = () => {
    setEditItem(null);
    setForm(emptyForm);
    setErrorMsg('');
    setShowModal(true);
  };

  const openEdit = (s) => {
    setEditItem(s);
    setForm({
      fullName: s.user?.fullName || '',
      email: s.user?.email || '',
      password: '',
      phone: s.user?.phone || '',
      studentCode: s.studentCode || '',
      groupName: s.groupName || '',
      enrollmentYear: s.enrollmentYear || new Date().getFullYear()
    });
    setErrorMsg('');
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');
    try {
      if (editItem) {
        await api.put(`/admin/students/${editItem.id}`, form);
      } else {
        await api.post('/admin/students', form);
      }
      setShowModal(false);
      fetchStudents();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Xatolik yuz berdi");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/students/${id}`);
      setDeleteConfirm(null);
      fetchStudents();
    } catch {
      alert("Talabani o'chirishda xatolik yuz berdi");
    }
  };

  const filtered = students.filter(s => {
    const q = search.toLowerCase();
    return !q
      || s.user?.fullName?.toLowerCase().includes(q)
      || s.groupName?.toLowerCase().includes(q)
      || s.studentCode?.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-primary-900 flex items-center gap-3">
            <Users size={32} className="text-accent" /> Talabalar Bazasi
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">
            Jami <span className="text-accent-dark font-bold">{students.length}</span> nafar talaba ro'yxatga olingan
          </p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-2xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all shadow-sm">
            <Download size={18} /> Eksport
          </button>
          <button
            onClick={openCreate}
            className="flex items-center gap-2 px-6 py-3 bg-primary-900 text-white rounded-2xl text-sm font-bold hover:bg-primary-800 transition-all shadow-xl shadow-primary-900/20 active:scale-95"
          >
            <Plus size={18} /> Yangi talaba
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-gray-100">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Ism, guruh yoki ID raqami orqali qidirish..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-accent outline-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* Table Content */}
      <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-left">Talaba</th>
                <th className="px-6 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-left">Identifikatsiya</th>
                <th className="px-6 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-left">Guruh</th>
                <th className="px-6 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-left">Email</th>
                <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                [1,2,3,4].map(n => (
                  <tr key={n} className="animate-pulse">
                    <td colSpan={5} className="px-8 py-8"><div className="h-4 bg-gray-100 rounded-full w-full"></div></td>
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Search size={32} className="text-gray-200" />
                    </div>
                    <p className="text-gray-500 font-bold">Talabalar topilmadi</p>
                    <p className="text-xs text-gray-400 mt-1">Qidiruv so'rovini o'zgartirib ko'ring</p>
                  </td>
                </tr>
              ) : (
                filtered.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-primary-900 text-white flex items-center justify-center font-black text-lg shadow-lg shadow-primary-900/10 group-hover:bg-accent transition-colors">
                          {s.user?.fullName?.charAt(0) || '?'}
                        </div>
                        <div>
                          <p className="font-bold text-primary-900 text-sm md:text-base">{s.user?.fullName || "Noma'lum"}</p>
                          <span className="text-[10px] font-black text-green-500 bg-green-50 px-2 py-0.5 rounded-md uppercase tracking-tighter">Aktiv talaba</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-black text-gray-700 flex items-center gap-1.5">
                          <Hash size={12} className="text-accent" /> {s.studentCode || '-'}
                        </span>
                        <span className="text-[10px] font-bold text-gray-400 uppercase">Kirish yili: {s.enrollmentYear || '-'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <span className="text-xs font-black text-primary-900 flex items-center gap-1.5">
                        <GraduationCap size={14} className="text-accent" /> {s.groupName || '-'}
                      </span>
                    </td>
                    <td className="px-6 py-6">
                      <span className="text-xs font-bold text-gray-600 flex items-center gap-1.5">
                        <Mail size={12} className="text-accent" /> {s.user?.email || '-'}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEdit(s)}
                          className="p-2.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all shadow-sm"
                          title="Tahrirlash"
                        >
                          <Pencil size={18} />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(s.id)}
                          className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all shadow-sm"
                          title="O'chirish"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="px-8 py-5 border-t border-gray-50 bg-gray-50/30 flex items-center justify-between">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            {filtered.length} ta natija
          </p>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-xl p-8 md:p-10 relative overflow-hidden max-h-[90vh] overflow-y-auto no-scrollbar">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16" />
            <div className="flex items-center justify-between mb-8 relative z-10">
              <div>
                <h2 className="text-2xl font-black text-primary-900">
                  {editItem ? "Talabani tahrirlash" : "Yangi talaba qo'shish"}
                </h2>
                <p className="text-gray-400 text-xs font-medium mt-1">Barcha maydonlarni to'ldiring</p>
              </div>
              <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-primary-900 bg-gray-50 rounded-xl transition-all">
                <X size={24} />
              </button>
            </div>

            {errorMsg && (
              <div className="mb-6 bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 relative z-10">
                <AlertCircle size={16} /> {errorMsg}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-5 relative z-10">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">To'liq ismi *</label>
                  <input type="text" required
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-sm"
                    value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Abdullayev Asilbek"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Email *</label>
                  <input type="email" required disabled={!!editItem}
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-sm disabled:opacity-60"
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="asilbek@texnikum.uz"
                  />
                </div>
              </div>
              {!editItem && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Parol (default: student123)</label>
                  <input type="text"
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-sm"
                    value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                    placeholder="student123"
                  />
                </div>
              )}
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Telefon</label>
                  <input type="text"
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-sm"
                    value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="+998901234567"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Talaba kodi</label>
                  <input type="text"
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-sm"
                    value={form.studentCode} onChange={e => setForm({ ...form, studentCode: e.target.value })}
                    placeholder="TX-2024-0001"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Guruh nomi</label>
                  <input type="text"
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-sm"
                    value={form.groupName} onChange={e => setForm({ ...form, groupName: e.target.value })}
                    placeholder="1/25"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Qabul yili</label>
                  <input type="number"
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-sm"
                    value={form.enrollmentYear} onChange={e => setForm({ ...form, enrollmentYear: parseInt(e.target.value) })}
                    min="2000" max="2099"
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setShowModal(false)}
                  className="flex-1 py-4 bg-gray-100 text-gray-500 rounded-2xl font-bold active:scale-95 transition-all">
                  Bekor qilish
                </button>
                <button type="submit" disabled={saving}
                  className="flex-1 py-4 bg-primary-900 text-white rounded-2xl font-bold shadow-xl shadow-primary-900/20 hover:bg-primary-800 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2">
                  {saving ? "Saqlanmoqda..." : <><Save size={18} /> Saqlash</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-primary-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-md p-10 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full -mr-16 -mt-16"></div>
            <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mx-auto mb-6 relative z-10">
              <AlertCircle size={40} />
            </div>
            <h3 className="text-2xl font-black text-primary-900 mb-2 relative z-10">O'chirishni tasdiqlang</h3>
            <p className="text-gray-500 text-sm mb-10 relative z-10">
              Ushbu talaba va unga tegishli barcha ma'lumotlar tizimdan butunlay o'chiriladi. Bu amalni qaytarib bo'lmaydi.
            </p>
            <div className="flex gap-4 relative z-10">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 py-4 rounded-2xl text-sm font-bold bg-gray-100 text-gray-500 hover:bg-gray-200 transition-all active:scale-95"
              >
                Bekor qilish
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 py-4 rounded-2xl text-sm font-bold bg-red-500 text-white shadow-lg shadow-red-500/20 hover:bg-red-600 transition-all active:scale-95"
              >
                O'chirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
