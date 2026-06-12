import { useState, useEffect } from 'react';
import api from '../../api/client';
import { Plus, Pencil, Trash2, X, Save, BookOpenCheck, AlertCircle } from 'lucide-react';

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

const emptyForm = { name: '', description: '', teacher: '', credits: 1, program: null };

export default function AdminSubjectsPage() {
  const [subjects, setSubjects] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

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
      program: sub.program ? { id: sub.program.id } : null
    });
    setShowModal(true);
  };

  const handleSave = async () => {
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

  return (
    <div style={{ maxWidth: 900 }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BookOpenCheck size={20} style={{ color: '#34d399' }} />
            <h1 className="text-xl font-bold text-white">Fanlar Boshqaruvi</h1>
          </div>
          <p style={{ color: '#94a3b8', fontSize: 13 }}>
            Tizimdagi barcha fanlarni va o'qituvchilarni boshqaring
          </p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #10b981, #047857)' }}
        >
          <Plus size={16} />
          Yangi Fan
        </button>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} style={{ ...cardStyle, height: 140 }} className="animate-pulse" />
          ))}
        </div>
      ) : subjects.length === 0 ? (
        <div style={{ ...cardStyle, padding: 48, textAlign: 'center' }}>
          <BookOpenCheck size={40} style={{ color: '#334155', margin: '0 auto 12px' }} />
          <p style={{ color: '#64748b' }}>Fanlar ro'yxati bo'sh</p>
          <button onClick={openCreate} className="mt-3 text-sm font-semibold" style={{ color: '#34d399' }}>
            + Birinchi fanni qo'shing
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map(sub => (
            <div key={sub.id} style={{ ...cardStyle, padding: '20px' }} className="flex flex-col">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-white text-[15px]">{sub.name}</h3>
                  <span className="text-xs px-2 py-0.5 rounded-md font-medium"
                    style={{ background: '#0f172a', color: '#a78bfa' }}>
                    {sub.credits} kr
                  </span>
                </div>
                {sub.program && (
                  <p className="text-xs mb-2" style={{ color: '#818cf8' }}>{sub.program.name}</p>
                )}
                <p className="text-[13px] mb-3" style={{ color: '#94a3b8' }}>
                  👨‍🏫 {sub.teacher || "O'qituvchi tayinlanmagan"}
                </p>
                {sub.description && (
                  <p className="text-xs line-clamp-2" style={{ color: '#64748b' }}>{sub.description}</p>
                )}
              </div>
              <div className="flex items-center gap-2 mt-4 pt-3" style={{ borderTop: '1px solid #334155' }}>
                <button onClick={() => openEdit(sub)} className="flex-1 flex justify-center py-1.5 rounded-lg transition-colors text-sm font-medium"
                  style={{ background: '#1e3a5f', color: '#60a5fa' }}>
                  <Pencil size={14} className="mr-1" /> Tahrirlash
                </button>
                <button onClick={() => setDeleteConfirm(sub.id)} className="w-10 flex justify-center py-1.5 rounded-lg transition-colors"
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
          <div style={{ ...cardStyle, width: '100%', maxWidth: 500, padding: 28 }}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-bold text-white">
                {editItem ? "Fanni Tahrirlash" : "Yangi Fan Qo'shish"}
              </h2>
              <button onClick={() => setShowModal(false)} style={{ color: '#64748b' }}><X size={20} /></button>
            </div>

            <div className="space-y-4">
              <div>
                <label style={labelStyle}>Fan nomi *</label>
                <input style={inputStyle} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label style={labelStyle}>O'qituvchi</label>
                  <input style={inputStyle} value={form.teacher} onChange={e => setForm({ ...form, teacher: e.target.value })} />
                </div>
                <div>
                  <label style={labelStyle}>Kreditlar</label>
                  <input type="number" style={inputStyle} value={form.credits} onChange={e => setForm({ ...form, credits: parseInt(e.target.value) || 1 })} />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Tegishli Yo'nalish</label>
                <select style={inputStyle} value={form.program?.id || ''} onChange={e => setForm({ ...form, program: e.target.value ? { id: parseInt(e.target.value) } : null })}>
                  <option value="">Umumiy fan (barchasi uchun)</option>
                  {programs.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Tavsif</label>
                <textarea style={{ ...inputStyle, minHeight: 80 }} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold"
                style={{ background: '#334155', color: '#94a3b8' }}>Bekor qilish</button>
              <button onClick={handleSave} disabled={saving || !form.name.trim()}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2"
                style={{ background: 'linear-gradient(135deg, #10b981, #047857)' }}>
                <Save size={15} /> {saving ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.7)' }}>
          <div style={{ ...cardStyle, width: '100%', maxWidth: 350, padding: 24, textAlign: 'center' }}>
            <AlertCircle size={36} style={{ color: '#f87171', margin: '0 auto 12px' }} />
            <h3 className="text-white font-bold mb-2">Fanni o'chirish</h3>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold" style={{ background: '#334155', color: '#94a3b8' }}>Bekor</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: '#dc2626' }}>O'chirish</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
