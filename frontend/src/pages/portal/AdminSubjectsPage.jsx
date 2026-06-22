import { useState, useEffect } from 'react';
import api from '../../api/client';
import {
  Plus, Pencil, Trash2, X, Save, BookOpenCheck,
  AlertCircle, Search, Filter, User, Hash,
  GraduationCap, ChevronRight, CheckCircle2
} from 'lucide-react';

const CATEGORIES = ["IT", "Iqtisodiyot", "Sanoat", "Tibbiyot", "Xizmat", "Umumiy"];
const emptyForm = { name: '', description: '', teacher: '', credits: 1, program: null, category: 'Umumiy' };

export default function AdminSubjectsPage() {
  const [subjects, setSubjects] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchData = () => {
    setLoading(true);
    Promise.all([
      api.get('/admin/subjects'),
      api.get('/programs')
    ]).then(([subRes, progRes]) => {
      setSubjects(subRes.data);
      setPrograms(progRes.data);
    }).catch(console.error).finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, []);

  const openCreate = () => {
    setEditItem(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (sub) => {
    setEditItem(sub);
    setForm({
      name: sub.name || '',
      description: sub.description || '',
      teacher: sub.teacher || '',
      credits: sub.credits || 1,
      program: sub.program ? { id: sub.program.id } : null,
      category: sub.category || 'Umumiy'
    });
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setSaving(true);
    try {
      if (editItem) {
        await api.put(`/admin/subjects/${editItem.id}`, form);
      } else {
        await api.post('/admin/subjects', form);
      }
      setShowModal(false);
      fetchData();
    } catch (e) {
      alert("Xatolik yuz berdi");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/subjects/${id}`);
      setDeleteConfirm(null);
      fetchData();
    } catch (e) {
      alert("O'chirishda xatolik");
    }
  };

  const filtered = subjects.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.teacher?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-primary-900 flex items-center gap-3">
            <BookOpenCheck size={32} className="text-accent" /> Fanlar Boshqaruvi
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">Tizimdagi barcha fanlarni va o'qituvchilarni nazorat qilish</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-6 py-3 bg-primary-900 text-white rounded-2xl text-sm font-bold hover:bg-primary-800 transition-all shadow-xl shadow-primary-900/20 active:scale-95"
        >
          <Plus size={18} /> Yangi Fan Qo'shish
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Fan nomi yoki o'qituvchini qidirish..."
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-accent outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto no-scrollbar">
          <button className="px-5 py-3 bg-gray-50 text-gray-500 rounded-2xl text-sm font-bold flex items-center gap-2 hover:bg-gray-100 transition-all whitespace-nowrap">
            <Filter size={16} /> Filterlar
          </button>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map(n => <div key={n} className="bg-white rounded-[2.5rem] h-48 animate-pulse border border-gray-100" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-[3rem] p-20 text-center border border-dashed border-gray-200">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-200">
            <BookOpenCheck size={40} />
          </div>
          <h3 className="text-xl font-bold text-gray-800">Fanlar topilmadi</h3>
          <p className="text-gray-400 mt-2 text-sm">Hozircha hech qanday fan ro'yxatga olinmagan.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(sub => (
            <div key={sub.id} className="group bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-50 hover:shadow-2xl transition-all duration-300 flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-[3rem] -z-0 group-hover:bg-accent/10 transition-colors"></div>

              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="w-14 h-14 bg-primary-900 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:bg-accent transition-colors">
                  <BookOpenCheck size={24} />
                </div>
                <span className="text-[10px] font-black text-accent-dark bg-accent/10 px-3 py-1 rounded-lg uppercase tracking-widest">
                  {sub.credits} Kredit
                </span>
              </div>

              <div className="mb-4 relative z-10">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  {sub.category || 'Umumiy'} Yo'nalishi
                </span>
                <h2 className="text-xl font-bold text-primary-900 mt-1 line-clamp-1 group-hover:text-accent-dark transition-colors">
                  {sub.name}
                </h2>
              </div>

              <div className="space-y-2 mb-8 relative z-10">
                <p className="text-xs text-gray-500 font-medium flex items-center gap-2">
                  <User size={14} className="text-accent" /> {sub.teacher || "Tayinlanmagan"}
                </p>
                {sub.program && (
                  <p className="text-[10px] text-primary-900 font-bold flex items-center gap-2">
                    <GraduationCap size={14} className="text-accent" /> {sub.program.name}
                  </p>
                )}
              </div>

              <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between relative z-10">
                <button
                  onClick={() => openEdit(sub)}
                  className="px-4 py-2 bg-gray-50 hover:bg-primary-900 hover:text-white rounded-xl text-xs font-bold text-primary-900 transition-all shadow-sm"
                >
                  Tahrirlash
                </button>
                <button
                  onClick={() => setDeleteConfirm(sub.id)}
                  className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-xl p-8 md:p-10 relative overflow-hidden max-h-[90vh] overflow-y-auto no-scrollbar">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16"></div>

            <div className="flex items-center justify-between mb-8 relative z-10">
              <h2 className="text-2xl font-black text-primary-900">
                {editItem ? "Fanni tahrirlash" : "Yangi fan qo'shish"}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-primary-900 bg-gray-50 rounded-xl transition-all">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-6 relative z-10">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Fan nomi <span className="text-accent">*</span></label>
                <input
                  type="text"
                  className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">O'qituvchi</label>
                  <input
                    type="text"
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all"
                    value={form.teacher}
                    onChange={e => setForm({ ...form, teacher: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Kreditlar</label>
                  <input
                    type="number"
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all"
                    value={form.credits}
                    onChange={e => setForm({ ...form, credits: parseInt(e.target.value) || 1 })}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Kategoriya</label>
                  <select
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all appearance-none cursor-pointer"
                    value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Tegishli yo'nalish</label>
                  <select
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all appearance-none cursor-pointer"
                    value={form.program?.id || ''}
                    onChange={e => setForm({ ...form, program: e.target.value ? { id: parseInt(e.target.value) } : null })}
                  >
                    <option value="">Barcha uchun (Umumiy)</option>
                    {programs.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Tavsif</label>
                <textarea
                  rows={3}
                  className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all resize-none"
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
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full -mr-16 -mt-16"></div>
            <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mx-auto mb-6 relative z-10">
              <AlertCircle size={40} />
            </div>
            <h3 className="text-2xl font-black text-primary-900 mb-2 relative z-10">Fanni o'chirish</h3>
            <p className="text-gray-500 text-sm mb-10 relative z-10">
              Ushbu fan va unga tegishli barcha akademik ma'lumotlar butunlay o'chiriladi.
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
