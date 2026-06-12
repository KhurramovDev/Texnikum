import { useState, useEffect } from 'react';
import api, { uploadFile } from '../../api/client';
import { Plus, Pencil, Trash2, Eye, EyeOff, X, Save, Megaphone, AlertCircle } from 'lucide-react';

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

const CATEGORIES = ["Qabul", "Muhim", "Ta'lim", "Sport", "Madaniyat", "Boshqa"];

const emptyForm = { title: '', body: '', category: '', imageUrl: '', isPublic: true };

export default function AdminAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const fetchAnnouncements = () => {
    setLoading(true);
    api.get('/portal/announcements')
      .then(res => setAnnouncements(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchAnnouncements(); }, []);

  const openCreate = () => {
    setEditItem(null);
    setForm(emptyForm);
    setImageFile(null);
    setShowModal(true);
  };

  const openEdit = (ann) => {
    setEditItem(ann);
    setForm({
      title: ann.title,
      body: ann.body,
      category: ann.category || '',
      imageUrl: ann.imageUrl || '',
      isPublic: ann.isPublic ?? true,
    });
    setImageFile(null);
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.title.trim() || !form.body.trim()) return;
    setSaving(true);
    try {
      let finalImageUrl = form.imageUrl;
      if (imageFile) {
        finalImageUrl = await uploadFile(imageFile);
      }
      
      const payload = { ...form, imageUrl: finalImageUrl };

      if (editItem) {
        await api.put(`/admin/announcements/${editItem.id}`, payload);
      } else {
        await api.post('/admin/announcements', payload);
      }
      setShowModal(false);
      fetchAnnouncements();
    } catch (e) {
      alert("Xatolik yuz berdi");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/announcements/${id}`);
      setDeleteConfirm(null);
      fetchAnnouncements();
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
            <Megaphone size={20} style={{ color: '#a78bfa' }} />
            <h1 className="text-xl font-bold text-white">E'lonlarni Boshqarish</h1>
          </div>
          <p style={{ color: '#94a3b8', fontSize: 13 }}>
            Barcha e'lonlarni shu yerdan qo'shing, tahrirlang yoki o'chiring
          </p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
        >
          <Plus size={16} />
          Yangi E'lon
        </button>
      </div>

      {/* List */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} style={{ ...cardStyle, height: 80 }} className="animate-pulse" />
          ))}
        </div>
      ) : announcements.length === 0 ? (
        <div style={{ ...cardStyle, padding: 48, textAlign: 'center' }}>
          <Megaphone size={40} style={{ color: '#334155', margin: '0 auto 12px' }} />
          <p style={{ color: '#64748b' }} className="font-medium">Hech qanday e'lon yo'q</p>
          <button onClick={openCreate} className="mt-3 text-sm font-semibold"
            style={{ color: '#818cf8' }}>
            + Birinchi e'lonni qo'shing
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {announcements.map(ann => (
            <div key={ann.id} style={{ ...cardStyle, padding: '16px 20px' }}
              className="flex items-center gap-4">
              {/* Left */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                  <span className="text-sm font-semibold text-white truncate">{ann.title}</span>
                  {ann.category && (
                    <span className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: '#312e81', color: '#a5b4fc' }}>
                      {ann.category}
                    </span>
                  )}
                  {ann.isPublic
                    ? <span className="text-xs px-2 py-0.5 rounded-full flex items-center gap-1"
                        style={{ background: '#052e16', color: '#4ade80' }}>
                        <Eye size={11} /> Ommaviy
                      </span>
                    : <span className="text-xs px-2 py-0.5 rounded-full flex items-center gap-1"
                        style={{ background: '#1e1b4b', color: '#94a3b8' }}>
                        <EyeOff size={11} /> Maxfiy
                      </span>
                  }
                </div>
                <p className="text-xs truncate" style={{ color: '#64748b' }}>
                  {ann.body?.slice(0, 100)}{ann.body?.length > 100 ? '...' : ''}
                </p>
                <p className="text-xs mt-1" style={{ color: '#475569' }}>
                  {ann.publishedAt ? new Date(ann.publishedAt).toLocaleDateString('uz-UZ', {
                    day: 'numeric', month: 'long', year: 'numeric'
                  }) : ''}
                </p>
              </div>
              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={() => openEdit(ann)}
                  className="p-2 rounded-lg transition-colors"
                  style={{ background: '#1e3a5f', color: '#60a5fa' }}
                  title="Tahrirlash">
                  <Pencil size={15} />
                </button>
                <button onClick={() => setDeleteConfirm(ann.id)}
                  className="p-2 rounded-lg transition-colors"
                  style={{ background: '#3b0a0a', color: '#f87171' }}
                  title="O'chirish">
                  <Trash2 size={15} />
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
          <div style={{ ...cardStyle, width: '100%', maxWidth: 560, padding: 28 }}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-bold text-white">
                {editItem ? "E'lonni Tahrirlash" : "Yangi E'lon Qo'shish"}
              </h2>
              <button onClick={() => setShowModal(false)} style={{ color: '#64748b' }}>
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label style={labelStyle}>Sarlavha *</label>
                <input style={inputStyle} placeholder="E'lon sarlavhasi..." value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div>
                <label style={labelStyle}>Matn *</label>
                <textarea style={{ ...inputStyle, minHeight: 100, resize: 'vertical' }}
                  placeholder="E'lon matni..." value={form.body}
                  onChange={e => setForm({ ...form, body: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label style={labelStyle}>Kategoriya</label>
                  <select style={inputStyle} value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}>
                    <option value="">Tanlang...</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Holat</label>
                  <select style={inputStyle} value={form.isPublic ? 'true' : 'false'}
                    onChange={e => setForm({ ...form, isPublic: e.target.value === 'true' })}>
                    <option value="true">Ommaviy (hamma ko'radi)</option>
                    <option value="false">Maxfiy (faqat talabalar)</option>
                  </select>
                </div>
              </div>
              <div>
                <label style={labelStyle}>Rasm (ixtiyoriy)</label>
                <div className="flex items-center gap-3">
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={e => setImageFile(e.target.files[0])}
                    className="flex-1 text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-[#1e293b] file:text-[#94a3b8] hover:file:bg-[#334155] cursor-pointer"
                  />
                  {(imageFile || form.imageUrl) && (
                    <span className="text-xs text-green-400">Rasm biriktirilgan</span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                style={{ background: '#334155', color: '#94a3b8' }}>
                Bekor qilish
              </button>
              <button onClick={handleSave} disabled={saving || !form.title.trim() || !form.body.trim()}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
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
            <h3 className="text-base font-bold text-white mb-2">E'lonni o'chirish</h3>
            <p style={{ color: '#94a3b8', fontSize: 13 }} className="mb-5">
              Ushbu e'lon butunlay o'chiriladi. Bu amalni qaytarib bo'lmaydi.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold"
                style={{ background: '#334155', color: '#94a3b8' }}>
                Bekor
              </button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ background: '#dc2626' }}>
                Ha, o'chirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
