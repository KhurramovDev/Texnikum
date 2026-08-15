import { useState, useEffect } from 'react';
import api, { uploadFile } from '../../api/client';
import {
  Plus, Pencil, Trash2, Eye, EyeOff, X,
  Save, Megaphone, AlertCircle, Search,
  Filter, Image as ImageIcon, Calendar, CheckCircle2, Link as LinkIcon, Upload
} from 'lucide-react';

const CATEGORIES = ["Qabul", "Muhim", "Ta'lim", "Sport", "Madaniyat", "Boshqa"];
const emptyForm = { title: '', body: '', category: '', imageUrl: '', isPublic: true };

export default function AdminAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [uploadingIdx, setUploadingIdx] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [imageUrls, setImageUrls] = useState(['', '', '']);
  const [imagePreview, setImagePreview] = useState(false);

  const fetchAnnouncements = () => {
    setLoading(true);
    api.get('/admin/announcements')
      .then(res => setAnnouncements(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchAnnouncements(); }, []);

  const openCreate = () => {
    setEditItem(null);
    setForm(emptyForm);
    setImageUrls(['', '', '']);
    setImagePreview(false);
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
    const urls = ann.imageUrl ? ann.imageUrl.split(',').map(url => url.trim()).filter(Boolean) : [];
    const padded = [...urls, '', '', ''].slice(0, 3);
    setImageUrls(padded);
    setImagePreview(false);
    setShowModal(true);
  };

  const handleFileUpload = async (e, idx) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingIdx(idx);
    try {
      const uploadedUrl = await uploadFile(file);
      const newUrls = [...imageUrls];
      newUrls[idx] = uploadedUrl;
      setImageUrls(newUrls);
    } catch (err) {
      console.error(err);
      alert("Rasm yuklashda xatolik yuz berdi! Qayta urinib ko'ring.");
    } finally {
      setUploadingIdx(null);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) {
      alert("Sarlavha va matn kiritilishi shart!");
      return;
    }
    setSaving(true);
    try {
      const filteredUrls = imageUrls.map(url => url.trim()).filter(Boolean);
      const payload = { ...form, imageUrl: filteredUrls.join(',') };
      if (editItem) {
        await api.put(`/admin/announcements/${editItem.id}`, payload);
      } else {
        await api.post('/admin/announcements', payload);
      }
      setShowModal(false);
      fetchAnnouncements();
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || err.message || "Xatolik yuz berdi";
      alert("Xatolik: " + msg);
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

  const filtered = announcements.filter(a =>
    a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.body.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-primary-900 flex items-center gap-3">
            <Megaphone size={32} className="text-accent" /> E'lonlar Boshqaruvi
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">
            Yangiliklar va muhim xabarlarni nashr qilish markazi
          </p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-6 py-3 bg-primary-900 text-white rounded-2xl text-sm font-bold hover:bg-primary-800 transition-all shadow-xl shadow-primary-900/20 active:scale-95"
        >
          <Plus size={18} /> Yangi E'lon Qo'shish
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Sarlavha bo'yicha qidirish..."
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

      {/* List */}
      {loading ? (
        <div className="grid md:grid-cols-2 gap-6">
          {[1,2,3,4].map(n => <div key={n} className="bg-white rounded-[2.5rem] h-40 animate-pulse border border-gray-100" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-[3rem] p-20 text-center border border-dashed border-gray-200">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Megaphone size={40} className="text-gray-200" />
          </div>
          <h3 className="text-xl font-bold text-gray-800">E'lonlar topilmadi</h3>
          <p className="text-gray-400 mt-2 text-sm">Hozircha hech qanday e'lon e'lon qilinmagan.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(ann => (
            <div key={ann.id} className="group bg-white rounded-[2.5rem] p-6 shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-300 flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-[3rem] -z-0 group-hover:bg-accent/5 transition-colors"></div>

              <div className="flex justify-between items-start mb-4 relative z-10">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-black text-accent-dark bg-accent/10 px-3 py-1 rounded-lg uppercase tracking-widest w-fit">
                    {ann.category || 'Boshqa'}
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    {ann.isPublic ? (
                      <span className="text-[9px] font-bold text-green-600 flex items-center gap-1 uppercase">
                        <Eye size={10} /> Ommaviy
                      </span>
                    ) : (
                      <span className="text-[9px] font-bold text-blue-600 flex items-center gap-1 uppercase">
                        <EyeOff size={10} /> Faqat talabalar
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => openEdit(ann)}
                    className="p-2 text-gray-400 hover:text-primary-900 hover:bg-gray-50 rounded-xl transition-all"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(ann.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <h2 className="text-lg font-bold text-primary-900 mb-2 line-clamp-1 group-hover:text-accent-dark transition-colors relative z-10">
                {ann.title}
              </h2>
              <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 mb-4 relative z-10">
                {ann.body}
              </p>

              <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400">
                  <Calendar size={12} className="text-accent" />
                  {ann.publishedAt ? new Date(ann.publishedAt).toLocaleDateString('uz-UZ') : 'Bugun'}
                </div>
                {ann.imageUrl && (
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400">
                    <ImageIcon size={14} />
                  </div>
                )}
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
              <div>
                <h2 className="text-2xl font-black text-primary-900">
                  {editItem ? "E'lonni tahrirlash" : "Yangi e'lon qo'shish"}
                </h2>
                <p className="text-gray-400 text-xs font-medium mt-1">Barcha kerakli ma'lumotlarni kiriting</p>
              </div>
              <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-primary-900 bg-gray-50 rounded-xl transition-all">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-6 relative z-10">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Sarlavha <span className="text-accent">*</span></label>
                <input
                  type="text"
                  placeholder="E'lon sarlavhasini kiriting..."
                  className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all"
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Matn <span className="text-accent">*</span></label>
                <textarea
                  rows={5}
                  placeholder="E'lon matnini batafsil yozing..."
                  className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all resize-none"
                  value={form.body}
                  onChange={e => setForm({ ...form, body: e.target.value })}
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Kategoriya</label>
                  <select
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all appearance-none cursor-pointer"
                    value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}
                  >
                    <option value="">Tanlang...</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Kimlar ko'rsin?</label>
                  <select
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all appearance-none cursor-pointer"
                    value={form.isPublic ? 'true' : 'false'}
                    onChange={e => setForm({ ...form, isPublic: e.target.value === 'true' })}
                  >
                    <option value="true">Ommaviy (Hamma uchun)</option>
                    <option value="false">Faqat talabalar uchun</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Rasmlar (Fayl yuklash yoki URL link, max 3 ta)</label>
                {imageUrls.map((url, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="relative flex gap-2 items-center">
                      <div className="relative flex-1">
                        <LinkIcon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder={`Rasm ${idx + 1} URL yoki fayl yuklang...`}
                          className="w-full pl-10 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all text-sm"
                          value={url}
                          onChange={e => {
                            const newUrls = [...imageUrls];
                            newUrls[idx] = e.target.value;
                            setImageUrls(newUrls);
                          }}
                        />
                      </div>

                      {/* File upload button */}
                      <label className="cursor-pointer px-4 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-2xl transition-all flex items-center gap-2 text-xs whitespace-nowrap">
                        <Upload size={16} />
                        <span>{uploadingIdx === idx ? 'Yuklanmoqda...' : 'Fayl tanlash'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={e => handleFileUpload(e, idx)}
                          disabled={uploadingIdx === idx}
                        />
                      </label>

                      {url && (
                        <button
                          type="button"
                          onClick={() => {
                            const newUrls = [...imageUrls];
                            newUrls[idx] = '';
                            setImageUrls(newUrls);
                          }}
                          className="p-4 bg-red-50 hover:bg-red-100 text-red-500 rounded-2xl transition-all"
                        >
                          <X size={18} />
                        </button>
                      )}
                    </div>
                    {url && (
                      <div className="mt-2 rounded-2xl overflow-hidden border border-gray-100 h-40 relative bg-gray-50">
                        <img
                          src={url}
                          alt={`Preview ${idx + 1}`}
                          className="w-full h-full object-cover"
                          onError={e => { e.target.style.display='none'; }}
                          onLoad={e => { e.target.style.display='block'; }}
                        />
                      </div>
                    )}
                  </div>
                ))}
                <p className="text-[10px] text-gray-400 ml-1">
                  Kompyuteringizdan rasm faylini yuklashingiz yoki rasm linkini joylashingiz mumkin.
                </p>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-4 rounded-2xl text-sm font-bold bg-gray-100 text-gray-500 hover:bg-gray-200 transition-all active:scale-95"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-4 rounded-2xl text-sm font-bold bg-primary-900 text-white shadow-xl shadow-primary-900/20 hover:bg-primary-800 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {saving ? "Saqlanmoqda..." : <><CheckCircle2 size={18} /> Nashr qilish</>}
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
            <h3 className="text-2xl font-black text-primary-900 mb-2 relative z-10">E'lonni o'chirish</h3>
            <p className="text-gray-500 text-sm mb-10 relative z-10">
              Ushbu e'lon butunlay o'chiriladi. Bu amalni qaytarib bo'lmaydi.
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
