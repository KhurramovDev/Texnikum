import { useState, useEffect } from 'react';
import api from '../../api/client';
import {
  Plus, Pencil, Trash2, X, Save, BookOpenCheck,
  AlertCircle, Search, User, GraduationCap,
} from 'lucide-react';

const CATEGORIES = ['IT', 'Iqtisodiyot', 'Sanoat', 'Tibbiyot', 'Xizmat', 'Umumiy'];

const emptyForm = {
  name: '', description: '', teacherName: '',
  credits: 3, programId: '', category: 'Umumiy',
};

export default function AdminSubjectsPage() {
  const [subjects,  setSubjects]  = useState([]);
  const [programs,  setPrograms]  = useState([]);
  const [teachers,  setTeachers]  = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem,  setEditItem]  = useState(null);
  const [form,      setForm]      = useState(emptyForm);
  const [saving,    setSaving]    = useState(false);
  const [delId,     setDelId]     = useState(null);
  const [search,    setSearch]    = useState('');
  const [error,     setError]     = useState('');

  const fetchData = () => {
    setLoading(true);
    Promise.all([
      api.get('/admin/subjects'),
      api.get('/programs'),
      api.get('/teachers'),
    ])
      .then(([sRes, pRes, tRes]) => {
        setSubjects(sRes.data);
        setPrograms(pRes.data);
        setTeachers(tRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, []);

  const openCreate = () => {
    setEditItem(null);
    setForm(emptyForm);
    setError('');
    setShowModal(true);
  };

  const openEdit = (sub) => {
    setEditItem(sub);
    setForm({
      name:        sub.name        || '',
      description: sub.description || '',
      teacherName: sub.teacher     || '',
      credits:     sub.credits     || 3,
      programId:   sub.program?.id || '',
      category:    sub.category    || 'Umumiy',
    });
    setError('');
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) { setError("Fan nomi majburiy"); return; }
    setSaving(true); setError('');
    try {
      // Build payload matching Subject entity
      const payload = {
        name:        form.name.trim(),
        description: form.description.trim(),
        teacher:     form.teacherName,
        credits:     Number(form.credits) || 3,
        category:    form.category,
        program:     form.programId ? { id: Number(form.programId) } : null,
      };
      if (editItem) {
        await api.put(`/admin/subjects/${editItem.id}`, payload);
      } else {
        await api.post('/admin/subjects', payload);
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Saqlashda xatolik yuz berdi");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/subjects/${id}`);
      setDelId(null);
      fetchData();
    } catch {
      alert("O'chirishda xatolik");
    }
  };

  const filtered = subjects.filter(s =>
    s.name?.toLowerCase().includes(search.toLowerCase()) ||
    s.teacher?.toLowerCase().includes(search.toLowerCase())
  );

  const programName = (id) => programs.find(p => p.id === id)?.name || '';

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-primary-900 flex items-center gap-3">
            <BookOpenCheck size={32} className="text-accent" /> Fanlar Boshqaruvi
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">
            Tizimdagi barcha fanlarni va o'qituvchilarni nazorat qilish
          </p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-6 py-3 bg-primary-900 text-white rounded-2xl text-sm font-bold hover:bg-primary-800 transition-all shadow-xl shadow-primary-900/20 active:scale-95"
        >
          <Plus size={18} /> Yangi Fan Qo'shish
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-gray-100 flex gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Fan nomi yoki o'qituvchini qidirish..."
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-accent outline-none"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <span className="text-xs font-bold text-gray-400 whitespace-nowrap">
          {filtered.length} ta fan
        </span>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map(n => (
            <div key={n} className="bg-white rounded-[2.5rem] h-48 animate-pulse border border-gray-100" />
          ))}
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
            <div
              key={sub.id}
              className="group bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-50 hover:shadow-2xl transition-all duration-300 flex flex-col relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-[3rem] group-hover:bg-accent/10 transition-colors" />
              <div className="flex justify-between items-start mb-5 relative z-10">
                <div className="w-14 h-14 bg-primary-900 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:bg-accent transition-colors">
                  <BookOpenCheck size={24} />
                </div>
                <span className="text-[10px] font-black text-accent-dark bg-accent/10 px-3 py-1 rounded-lg uppercase tracking-widest">
                  {sub.credits || 3} Kredit
                </span>
              </div>

              <div className="mb-3 relative z-10">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  {sub.category || 'Umumiy'}
                  {sub.program ? ` · ${sub.program.name}` : ''}
                </span>
                <h2 className="text-xl font-bold text-primary-900 mt-1 line-clamp-2 group-hover:text-accent-dark transition-colors">
                  {sub.name}
                </h2>
              </div>

              {sub.description && (
                <p className="text-xs text-gray-400 line-clamp-2 mb-3 relative z-10">{sub.description}</p>
              )}

              <div className="relative z-10 mb-6">
                <p className="text-xs text-gray-500 font-medium flex items-center gap-2">
                  <User size={14} className="text-accent" />
                  {sub.teacher || 'O\'qituvchi tayinlanmagan'}
                </p>
              </div>

              <div className="mt-auto pt-5 border-t border-gray-50 flex items-center justify-between relative z-10">
                <button
                  onClick={() => openEdit(sub)}
                  className="px-4 py-2 bg-gray-50 hover:bg-primary-900 hover:text-white rounded-xl text-xs font-bold text-primary-900 transition-all flex items-center gap-1.5"
                >
                  <Pencil size={14} /> Tahrirlash
                </button>
                <button
                  onClick={() => setDelId(sub.id)}
                  className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Create / Edit Modal ─────────────────────────────── */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-xl p-8 md:p-10 relative max-h-[90vh] overflow-y-auto no-scrollbar">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16" />

            <div className="flex items-center justify-between mb-8 relative z-10">
              <h2 className="text-2xl font-black text-primary-900">
                {editItem ? 'Fanni tahrirlash' : "Yangi fan qo'shish"}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-primary-900 bg-gray-50 rounded-xl">
                <X size={24} />
              </button>
            </div>

            {error && (
              <div className="mb-6 bg-red-50 text-red-600 rounded-2xl px-5 py-3 text-sm font-semibold flex items-center gap-2 relative z-10">
                <AlertCircle size={18} /> {error}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-5 relative z-10">
              {/* Fan nomi */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-widest">
                  Fan nomi <span className="text-accent">*</span>
                </label>
                <input
                  type="text"
                  className="w-full px-5 py-3.5 bg-gray-50 border border-transparent rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Masalan: Matematik tahlil"
                  required
                />
              </div>

              {/* O'qituvchi — dropdown */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-widest flex items-center gap-1">
                  <GraduationCap size={14} /> O'qituvchi
                </label>
                <select
                  className="w-full px-5 py-3.5 bg-gray-50 border border-transparent rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 cursor-pointer"
                  value={form.teacherName}
                  onChange={e => setForm({ ...form, teacherName: e.target.value })}
                >
                  <option value="">— O'qituvchi tanlang —</option>
                  {teachers.map(t => (
                    <option key={t.id} value={t.fullName}>
                      {t.fullName}{t.subject ? ` (${t.subject})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Kreditlar */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-widest">Kreditlar</label>
                  <input
                    type="number"
                    min={1} max={10}
                    className="w-full px-5 py-3.5 bg-gray-50 border border-transparent rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800"
                    value={form.credits}
                    onChange={e => setForm({ ...form, credits: parseInt(e.target.value) || 3 })}
                  />
                </div>

                {/* Kategoriya */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-widest">Kategoriya</label>
                  <select
                    className="w-full px-5 py-3.5 bg-gray-50 border border-transparent rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 cursor-pointer"
                    value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              {/* Yo'nalish */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-widest">Tegishli yo'nalish</label>
                <select
                  className="w-full px-5 py-3.5 bg-gray-50 border border-transparent rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 cursor-pointer"
                  value={form.programId}
                  onChange={e => setForm({ ...form, programId: e.target.value })}
                >
                  <option value="">— Barcha uchun (Umumiy) —</option>
                  {programs.length === 0
                    ? <option disabled>Yo'nalishlar yuklanmadi</option>
                    : programs.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                </select>
                {programs.length === 0 && (
                  <p className="text-xs text-amber-600 mt-1">
                    ⚠️ Avval "Yo'nalishlar" bo'limida yo'nalish yarating
                  </p>
                )}
              </div>

              {/* Tavsif */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-widest">Tavsif</label>
                <textarea
                  rows={3}
                  className="w-full px-5 py-3.5 bg-gray-50 border border-transparent rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 resize-none"
                  value={form.description}
                  placeholder="Fan haqida qisqacha ma'lumot..."
                  onChange={e => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-4 bg-gray-100 text-gray-500 rounded-2xl font-bold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-4 bg-primary-900 text-white rounded-2xl font-bold shadow-xl shadow-primary-900/20 hover:bg-primary-800 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {saving ? 'Saqlanmoqda...' : <><Save size={18} /> Saqlash</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Delete Confirm ──────────────────────────────────── */}
      {delId && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-primary-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-md p-10 text-center">
            <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <AlertCircle size={40} />
            </div>
            <h3 className="text-2xl font-black text-primary-900 mb-2">Fanni o'chirish</h3>
            <p className="text-gray-500 text-sm mb-10">
              Ushbu fan va unga tegishli barcha ma'lumotlar butunlay o'chiriladi.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setDelId(null)}
                className="flex-1 py-4 bg-gray-100 text-gray-500 rounded-2xl font-bold"
              >
                Bekor
              </button>
              <button
                onClick={() => handleDelete(delId)}
                className="flex-1 py-4 bg-red-500 text-white rounded-2xl font-bold shadow-lg shadow-red-500/20 hover:bg-red-600"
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
