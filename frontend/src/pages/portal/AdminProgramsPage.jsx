import { useState, useEffect } from 'react';
import api from '../../api/client';
import {
  BookOpen, Plus, Pencil, Trash2, Search,
  Clock, Users, Save, X, AlertCircle
} from 'lucide-react';

const ICONS = ['💻', '📊', '🏗️', '⚡', '🚗', '🏥', '🎓', '🔬', '🌐', '📐', '🏭', '🔧'];
const emptyForm = { name: '', duration: '', description: '', icon: '💻', studentCount: 0 };

export default function AdminProgramsPage() {
  const [programs,   setPrograms]   = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [showModal,  setShowModal]  = useState(false);
  const [editItem,   setEditItem]   = useState(null);
  const [form,       setForm]       = useState(emptyForm);
  const [saving,     setSaving]     = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [search,     setSearch]     = useState('');

  const fetchPrograms = () => {
    setLoading(true);
    api.get('/programs')
      .then(res => setPrograms(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchPrograms(); }, []);

  const openCreate = () => {
    setEditItem(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (p) => {
    setEditItem(p);
    setForm({
      name: p.name || '',
      duration: p.duration || '',
      description: p.description || '',
      icon: p.icon || '💻',
      studentCount: p.studentCount || 0
    });
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setSaving(true);
    try {
      const payload = {
        ...form,
        studentCount: parseInt(form.studentCount) || 0
      };
      if (editItem) {
        await api.put(`/programs/${editItem.id}`, payload);
      } else {
        await api.post('/programs', payload);
      }
      setShowModal(false);
      fetchPrograms();
    } catch (e) {
      alert("Xatolik yuz berdi: " + (e.response?.data?.message || e.message));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/programs/${id}`);
      setDeleteConfirm(null);
      fetchPrograms();
    } catch (e) {
      alert("O'chirishda xatolik yuz berdi");
    }
  };

  const filtered = programs.filter(p =>
    p.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-primary-900 flex items-center gap-3">
            <BookOpen size={32} className="text-accent" /> Ta'lim Yo'nalishlari
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">Texnikumda mavjud barcha kasbiy yo'nalishlarni boshqarish</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-6 py-3 bg-primary-900 text-white rounded-2xl text-sm font-bold hover:bg-primary-800 transition-all shadow-xl shadow-primary-900/20 active:scale-95"
        >
          <Plus size={18} /> Yangi Yo'nalish
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-5 rounded-[2.5rem] shadow-sm border border-gray-100">
        <div className="relative max-w-md">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Yo'nalish nomini qidirish..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-accent outline-none transition-all"
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid md:grid-cols-3 gap-6">
          {[1,2,3].map(n => <div key={n} className="h-64 bg-white rounded-[2.5rem] animate-pulse border border-gray-100" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-[3rem] p-20 text-center border border-dashed border-gray-200">
          <BookOpen size={40} className="text-gray-200 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800">Yo'nalishlar topilmadi</h3>
          <p className="text-gray-400 mt-2 text-sm">Hozircha hech qanday yo'nalish qo'shilmagan. "Yangi Yo'nalish" tugmasini bosing.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((p) => (
            <div key={p.id} className="group bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-[3rem] -z-0 group-hover:bg-accent/10 transition-colors" />
              <div className="text-5xl mb-6 relative z-10 group-hover:scale-110 transition-transform">{p.icon || '🎓'}</div>
              <h2 className="text-xl font-bold text-primary-900 group-hover:text-accent-dark transition-colors mb-2 relative z-10">{p.name}</h2>
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <span className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  <Clock size={12} className="text-accent" /> {p.duration}
                </span>
                <span className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  <Users size={12} className="text-accent" /> {p.students || 0} Talaba
                </span>
              </div>
              {p.description && (
                <p className="text-xs text-gray-500 line-clamp-2 mb-4 relative z-10">{p.description}</p>
              )}
              <div className="pt-6 border-t border-gray-50 flex items-center justify-between relative z-10">
                <button
                  onClick={() => openEdit(p)}
                  className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-xs font-bold hover:bg-blue-600 hover:text-white transition-all flex items-center gap-1"
                >
                  <Pencil size={13} /> Tahrirlash
                </button>
                <button
                  onClick={() => setDeleteConfirm(p.id)}
                  className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-xl p-8 md:p-10 relative overflow-hidden max-h-[90vh] overflow-y-auto no-scrollbar">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16" />
            <div className="flex items-center justify-between mb-8 relative z-10">
              <h2 className="text-2xl font-black text-primary-900">
                {editItem ? "Yo'nalishni tahrirlash" : "Yangi yo'nalish qo'shish"}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-primary-900 bg-gray-50 rounded-xl transition-all">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-6 relative z-10">
              {/* Icon selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Ikonka tanlang</label>
                <div className="flex flex-wrap gap-2">
                  {ICONS.map(ic => (
                    <button
                      key={ic}
                      type="button"
                      onClick={() => setForm({ ...form, icon: ic })}
                      className={`w-10 h-10 text-xl rounded-xl transition-all ${
                        form.icon === ic
                          ? 'bg-primary-900 shadow-lg scale-110'
                          : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      {ic}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1 uppercase">Nomi *</label>
                  <input
                    type="text"
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1 uppercase">Muddati (masalan: 3 yil) *</label>
                  <input
                    type="text"
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium"
                    value={form.duration}
                    onChange={e => setForm({ ...form, duration: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 ml-1 uppercase">Talabalar soni</label>
                <input
                  type="number"
                  min="0"
                  className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium"
                  value={form.studentCount}
                  onChange={e => setForm({ ...form, studentCount: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 ml-1 uppercase">Tavsifi</label>
                <textarea
                  rows={4}
                  className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium resize-none"
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 bg-gray-100 text-gray-500 rounded-2xl font-bold active:scale-95 transition-all">Bekor qilish</button>
                <button type="submit" disabled={saving} className="flex-1 py-4 bg-primary-900 text-white rounded-2xl font-bold shadow-xl shadow-primary-900/20 hover:bg-primary-800 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2">
                  {saving ? "Saqlanmoqda..." : <><Save size={18} /> Saqlash</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-primary-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-md p-10 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full -mr-16 -mt-16" />
            <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mx-auto mb-6 relative z-10">
              <AlertCircle size={40} />
            </div>
            <h3 className="text-2xl font-black text-primary-900 mb-2 relative z-10">Yo'nalishni o'chirish</h3>
            <p className="text-gray-500 text-sm mb-10 relative z-10">
              Ushbu yo'nalish va unga tegishli barcha ma'lumotlar o'chiriladi. Bu amalni qaytarib bo'lmaydi.
            </p>
            <div className="flex gap-4 relative z-10">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-4 bg-gray-100 text-gray-500 rounded-2xl font-bold transition-all">Bekor</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-4 bg-red-500 text-white rounded-2xl font-bold shadow-lg shadow-red-500/20 hover:bg-red-600 transition-all">O'chirish</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
