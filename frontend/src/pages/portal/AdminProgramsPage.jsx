import { useState, useEffect } from 'react';
import api from '../../api/client';
import { Plus, Pencil, Trash2, X, Save, BookOpen, AlertCircle, Users } from 'lucide-react';

const cardStyle = {
  background: '#1e293b',
  border: '1px solid #334155',
  borderRadius: '16px',
};

const inputStyle = {
  width: '100%',
  background: '#0f172a',
  border: '1px solid #334155',
  borderRadius: '10px',
  padding: '10px 14px',
  color: 'white',
  fontSize: 14,
  outline: 'none',
};

const labelStyle = { color: '#94a3b8', fontSize: 13, fontWeight: 600, marginBottom: 6, display: 'block' };

const emptyForm = {
  name: '', duration: '', icon: '📚', description: '', studentCount: 0,
  subjects: '', careerOpportunities: ''
};

const ICONS = ['💻', '📊', '🏗️', '⚡', '🚗', '🏥', '✈️', '🍽️', '📚', '🔬', '🎨', '⚙️'];

export default function AdminProgramsPage() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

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
      icon: p.icon || '📚',
      description: p.description || '',
      studentCount: p.studentCount || 0,
      subjects: p.subjects || '',
      careerOpportunities: p.careerOpportunities || '',
    });
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.name.trim()) return;
    setSaving(true);
    try {
      if (editItem) {
        await api.put(`/programs/${editItem.id}`, form);
      } else {
        await api.post('/programs', form);
      }
      setShowModal(false);
      fetchPrograms();
    } catch (e) {
      alert("Xatolik yuz berdi");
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
      alert("O'chirishda xatolik");
    }
  };

  return (
    <div style={{ maxWidth: 900 }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BookOpen size={20} style={{ color: '#f472b6' }} />
            <h1 className="text-xl font-bold text-white">Yo'nalishlarni Boshqarish</h1>
          </div>
          <p style={{ color: '#94a3b8', fontSize: 13 }}>
            Texnikum yo'nalishlari va dasturlarini qo'shing, o'zgartiring yoki o'chiring
          </p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #ec4899, #be185d)' }}
        >
          <Plus size={16} />
          Yangi Yo'nalish
        </button>
      </div>

      {/* Programs Grid */}
      {loading ? (
        <div className="grid md:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} style={{ ...cardStyle, height: 120 }} className="animate-pulse" />
          ))}
        </div>
      ) : programs.length === 0 ? (
        <div style={{ ...cardStyle, padding: 48, textAlign: 'center' }}>
          <BookOpen size={40} style={{ color: '#334155', margin: '0 auto 12px' }} />
          <p style={{ color: '#64748b' }}>Yo'nalishlar topilmadi</p>
          <button onClick={openCreate} className="mt-3 text-sm font-semibold"
            style={{ color: '#f472b6' }}>
            + Birinchi yo'nalishni qo'shing
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {programs.map(prog => (
            <div key={prog.id} style={{ ...cardStyle, padding: '20px' }}
              className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl"
                style={{ background: '#0f172a' }}>
                {prog.icon || '📚'}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-white mb-1">{prog.name}</h3>
                <div className="flex items-center gap-3 text-xs mb-2" style={{ color: '#64748b' }}>
                  <span>⏱ {prog.duration}</span>
                  {prog.studentCount > 0 && (
                    <span className="flex items-center gap-1">
                      <Users size={11} /> {prog.studentCount} ta o'rin
                    </span>
                  )}
                </div>
                {prog.description && (
                  <p className="text-xs" style={{ color: '#475569' }}>
                    {prog.description?.slice(0, 80)}{prog.description?.length > 80 ? '...' : ''}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-2 flex-shrink-0">
                <button onClick={() => openEdit(prog)}
                  className="p-2 rounded-lg"
                  style={{ background: '#1e3a5f', color: '#60a5fa' }}>
                  <Pencil size={14} />
                </button>
                <button onClick={() => setDeleteConfirm(prog.id)}
                  className="p-2 rounded-lg"
                  style={{ background: '#3b0a0a', color: '#f87171' }}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.7)' }}>
          <div style={{ ...cardStyle, width: '100%', maxWidth: 580, padding: 28, maxHeight: '90vh', overflowY: 'auto' }}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-bold text-white">
                {editItem ? "Yo'nalishni Tahrirlash" : "Yangi Yo'nalish Qo'shish"}
              </h2>
              <button onClick={() => setShowModal(false)} style={{ color: '#64748b' }}>
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label style={labelStyle}>Yo'nalish nomi *</label>
                <input style={inputStyle} placeholder="Masalan: Axborot Texnologiyalari" value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label style={labelStyle}>Muddat *</label>
                  <input style={inputStyle} placeholder="Masalan: 3 yil" value={form.duration}
                    onChange={e => setForm({ ...form, duration: e.target.value })} />
                </div>
                <div>
                  <label style={labelStyle}>O'rindiqlar soni</label>
                  <input style={inputStyle} type="number" placeholder="0" value={form.studentCount}
                    onChange={e => setForm({ ...form, studentCount: parseInt(e.target.value) || 0 })} />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Icon</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {ICONS.map(ic => (
                    <button key={ic} onClick={() => setForm({ ...form, icon: ic })}
                      className="w-10 h-10 rounded-lg text-xl flex items-center justify-center transition-all"
                      style={{
                        background: form.icon === ic ? '#312e81' : '#0f172a',
                        border: form.icon === ic ? '2px solid #818cf8' : '2px solid #334155',
                      }}>
                      {ic}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={labelStyle}>Tavsif</label>
                <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }}
                  placeholder="Yo'nalish haqida qisqacha..." value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>

              <div>
                <label style={labelStyle}>Fanlar (vergul bilan ajratilgan)</label>
                <input style={inputStyle} placeholder="Dasturlash, Matematik, Fizika..." value={form.subjects}
                  onChange={e => setForm({ ...form, subjects: e.target.value })} />
              </div>

              <div>
                <label style={labelStyle}>Kasb imkoniyatlari</label>
                <input style={inputStyle} placeholder="Dasturchi, Tizim ma'muri..." value={form.careerOpportunities}
                  onChange={e => setForm({ ...form, careerOpportunities: e.target.value })} />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold"
                style={{ background: '#334155', color: '#94a3b8' }}>
                Bekor qilish
              </button>
              <button onClick={handleSave} disabled={saving || !form.name.trim()}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg, #ec4899, #be185d)' }}>
                <Save size={15} />
                {saving ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.7)' }}>
          <div style={{ ...cardStyle, width: '100%', maxWidth: 380, padding: 28, textAlign: 'center' }}>
            <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: '#3b0a0a' }}>
              <AlertCircle size={28} style={{ color: '#f87171' }} />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Yo'nalishni o'chirish</h3>
            <p style={{ color: '#94a3b8', fontSize: 13 }} className="mb-5">
              Bu yo'nalish o'chiriladi. Davom etishni xohlaysizmi?
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold"
                style={{ background: '#334155', color: '#94a3b8' }}>
                Bekor
              </button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ background: '#dc2626' }}>
                O'chirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
