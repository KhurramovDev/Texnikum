import { useState, useEffect, useRef, useCallback } from 'react';
import api, { uploadFile } from '../../api/client';
import { mediaUrl } from '../../lib/url';
import {
  Plus, Pencil, Trash2, X, Search, Save, Upload,
  User, Phone, Mail, Award, ArrowUpDown, Shield, BookOpen
} from 'lucide-react';

// ─── Circular Image Cropper ────────────────────────────────────
function CircleCropper({ file, onDone, onCancel }) {
  const canvasRef = useRef(null);
  const imgRef = useRef(new Image());
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const SIZE = 320;

  useEffect(() => {
    const url = URL.createObjectURL(file);
    imgRef.current.onload = () => {
      setScale(1); setOffset({ x: 0, y: 0 }); draw(1, { x: 0, y: 0 });
    };
    imgRef.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const draw = useCallback((sc, off) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const img = imgRef.current;
    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.save();
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const base = Math.min(SIZE / iw, SIZE / ih) * sc;
    const dw = iw * base, dh = ih * base;
    const dx = (SIZE - dw) / 2 + off.x;
    const dy = (SIZE - dh) / 2 + off.y;
    ctx.drawImage(img, dx, dy, dw, dh);
    // Darken outside circle
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(0, 0, SIZE, SIZE);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    // Circle border
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }, []);

  useEffect(() => { draw(scale, offset); }, [scale, offset, draw]);

  const onMouseDown = (e) => { dragging.current = true; last.current = { x: e.clientX, y: e.clientY }; };
  const onMouseMove = (e) => {
    if (!dragging.current) return;
    const dx = e.clientX - last.current.x, dy = e.clientY - last.current.y;
    last.current = { x: e.clientX, y: e.clientY };
    setOffset(p => ({ x: p.x + dx, y: p.y + dy }));
  };
  const onMouseUp = () => { dragging.current = false; };

  const handleConfirm = () => {
    const canvas = document.createElement('canvas');
    canvas.width = SIZE; canvas.height = SIZE;
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    const img = imgRef.current;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const base = Math.min(SIZE / iw, SIZE / ih) * scale;
    const dw = iw * base, dh = ih * base;
    const dx = (SIZE - dw) / 2 + offset.x;
    const dy = (SIZE - dw) / 2 + offset.y;
    ctx.drawImage(img, dx, dy, dw, dh);
    canvas.toBlob(blob => {
      const croppedFile = new File([blob], 'leader_avatar.png', { type: 'image/png' });
      onDone(croppedFile);
    }, 'image/png');
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-8 shadow-2xl flex flex-col items-center gap-6 max-w-sm w-full mx-4">
        <h3 className="text-lg font-black text-gray-800">Rasmni kesib oling</h3>
        <p className="text-xs text-gray-400 -mt-4 text-center">Suring va moslab dumaloq qilib kesing</p>
        <div className="rounded-full overflow-hidden border-4 border-accent shadow-xl cursor-move"
          style={{ width: SIZE, height: SIZE }}
          onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp} onMouseLeave={onMouseUp}>
          <canvas ref={canvasRef} width={SIZE} height={SIZE} />
        </div>
        <div className="w-full">
          <label className="text-xs font-bold text-gray-500 block mb-1">Kattalashtirish</label>
          <input type="range" min="0.5" max="4" step="0.05" value={scale}
            onChange={e => setScale(parseFloat(e.target.value))}
            className="w-full accent-amber-500" />
        </div>
        <div className="flex gap-3 w-full">
          <button onClick={onCancel} className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-500 font-bold text-sm hover:bg-gray-50">Bekor qilish</button>
          <button onClick={handleConfirm} className="flex-1 py-3 rounded-xl bg-accent text-white font-bold text-sm hover:bg-accent-dark shadow-lg">Tasdiqlash ✓</button>
        </div>
      </div>
    </div>
  );
}

const EMPTY_LEADER = {
  fullName: '', role: '', phone: '', email: '',
  subject: '', bio: '', photoUrl: '', sortOrder: 0
};

function LeaderModal({ leader, onSave, onClose }) {
  const [form, setForm] = useState(leader ? { ...EMPTY_LEADER, ...leader } : { ...EMPTY_LEADER });
  const [cropFile, setCropFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef();

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f) setCropFile(f);
    e.target.value = '';
  };

  const handleCropDone = async (croppedFile) => {
    setCropFile(null);
    setUploading(true);
    try {
      const url = await uploadFile(croppedFile);
      set('photoUrl', url);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName.trim()) { setError("Ism-familiya majburiy"); return; }
    if (!form.role.trim()) { setError("Lavozim majburiy"); return; }
    setSaving(true);
    setError('');
    try {
      await onSave(form);
    } catch (err) {
      setError(err.response?.data?.message || "Saqlashda xatolik yuz berdi");
    } finally {
      setSaving(false);
    }
  };

  const roles = [
    "Direktor",
    "O'quv ishlari bo'yicha direktor o'rinbosari",
    "Yoshlar bilan ishlash bo'yicha direktor o'rinbosari",
    "Moliya-iqtisodiyot ishlari bo'yicha direktor o'rinbosari",
    "Ishlab chiqarish ta'limi bo'yicha direktor o'rinbosari",
    "Bosh hisobchi",
    "Kadrlar bo'limi boshlig'i"
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      {cropFile && <CircleCropper file={cropFile} onDone={handleCropDone} onCancel={() => setCropFile(null)} />}
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-8 py-5 flex items-center justify-between rounded-t-3xl z-10">
          <h2 className="text-xl font-black text-gray-800">
            {leader ? "Rahbariyat a'zosini tahrirlash" : "Yangi rahbariyat a'zosi"}
          </h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 text-gray-400"><X size={20}/></button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {/* Avatar upload */}
          <div className="flex items-center gap-6">
            <div className="relative">
              {form.photoUrl
                ? <img src={mediaUrl(form.photoUrl)} alt="avatar"
                    className="w-24 h-24 rounded-full object-cover border-4 border-accent shadow-xl" />
                : <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-900 to-accent flex items-center justify-center text-white text-2xl font-black border-4 border-white shadow-xl">
                    {form.fullName ? form.fullName.split(' ').slice(0,2).map(n=>n[0]).join('') : <Shield size={32}/>}
                  </div>
              }
              {uploading && <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center"><div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"/></div>}
            </div>
            <div>
              <input type="file" accept="image/*" ref={fileRef} onChange={handleFileChange} className="hidden"/>
              <button type="button" onClick={() => fileRef.current.click()}
                className="flex items-center gap-2 px-5 py-2.5 bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl text-sm font-bold text-gray-600 hover:border-accent hover:text-accent transition-all">
                <Upload size={16}/> {uploading ? 'Yuklanmoqda...' : 'Rasm yuklash'}
              </button>
              <p className="text-xs text-gray-400 mt-1">Dumaloq ramkaga moslashtiriladi</p>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 rounded-2xl px-5 py-3 text-sm font-semibold">
              ⚠️ {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">Ism-familiya *</label>
              <input
                value={form.fullName}
                onChange={e=>set('fullName', e.target.value)}
                required
                placeholder="Masalan: Qodirov Jamshid Alisherovich"
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">Lavozim *</label>
              <input
                value={form.role}
                onChange={e=>set('role', e.target.value)}
                required
                list="roles-list"
                placeholder="Masalan: Texnikum direktori"
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none"
              />
              <datalist id="roles-list">
                {roles.map(r => <option key={r} value={r} />)}
              </datalist>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">Tartib raqami (0 = birinchi)</label>
              <input
                type="number"
                value={form.sortOrder}
                onChange={e=>set('sortOrder', parseInt(e.target.value) || 0)}
                placeholder="0, 1, 2..."
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">Telefon</label>
              <input
                value={form.phone}
                onChange={e=>set('phone', e.target.value)}
                placeholder="+998 90 123-45-67"
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={e=>set('email', e.target.value)}
                placeholder="rahbar@texnikum.uz"
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">O'qitadigan fani (ixtiyoriy)</label>
              <input
                value={form.subject}
                onChange={e=>set('subject', e.target.value)}
                placeholder="Masalan: Maxsus fanlar"
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">Qabul vaqtlari / Qisqacha bio</label>
              <textarea
                value={form.bio}
                onChange={e=>set('bio', e.target.value)}
                rows={3}
                placeholder="Masalan: Qabul kunlari: Har haftaning chorshanba kuni soat 14:00 dan 17:00 gacha..."
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none resize-none"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-3.5 rounded-2xl border-2 border-gray-100 text-gray-500 font-bold hover:bg-gray-50">
              Bekor qilish
            </button>
            <button type="submit" disabled={saving}
              className="flex-1 py-3.5 rounded-2xl bg-accent text-white font-bold hover:bg-accent-dark flex items-center justify-center gap-2 shadow-lg shadow-accent/20">
              <Save size={18}/> {saving ? 'Saqlanmoqda...' : 'Saqlash'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminLeadersPage() {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // null | 'add' | leader-obj
  const [deleting, setDeleting] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const r = await api.get('/leaders');
      setLeaders(r.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleSave = async (form) => {
    if (modal && modal.id) {
      await api.put(`/leaders/${modal.id}`, form);
    } else {
      await api.post('/leaders', form);
    }
    setModal(null);
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Rostdan ham ushbu rahbariyat a'zosini o'chirmoqchimisiz?")) return;
    setDeleting(id);
    try {
      await api.delete(`/leaders/${id}`);
      load();
    } finally {
      setDeleting(null);
    }
  };

  const filtered = leaders.filter(l =>
    l.fullName?.toLowerCase().includes(search.toLowerCase()) ||
    l.role?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {modal !== null && (
        <LeaderModal
          leader={modal === 'add' ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-800 flex items-center gap-3">
            <Shield size={32} className="text-accent" /> Rahbariyat Boshqaruvi
          </h1>
          <p className="text-gray-400 mt-1">Texnikum direktori va o'rinbosarlari ro'yxati ({leaders.length} nafar)</p>
        </div>
        <button onClick={() => setModal('add')}
          className="flex items-center gap-2 px-6 py-3.5 bg-accent text-white rounded-2xl font-bold shadow-lg shadow-accent/20 hover:bg-accent-dark transition-all active:scale-95">
          <Plus size={20}/> Yangi rahbar qo'shish
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"/>
        <input
          value={search}
          onChange={e=>setSearch(e.target.value)}
          placeholder="Ism yoki lavozim bo'yicha qidirish..."
          className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-100 rounded-2xl font-medium text-sm focus:border-accent focus:outline-none shadow-sm"
        />
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_,i) => (
            <div key={i} className="bg-white rounded-3xl p-6 shadow-sm animate-pulse">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-gray-200"/>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"/>
                  <div className="h-3 bg-gray-100 rounded w-1/2"/>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-3xl shadow-sm border border-dashed border-gray-200">
          <Shield size={48} className="mx-auto text-gray-200 mb-4"/>
          <p className="text-gray-400 font-medium">
            {search ? 'Qidiruv natijasi topilmadi' : 'Rahbariyat a\'zolari kiritilmagan'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(l => (
            <div key={l.id} className="bg-white rounded-3xl p-6 shadow-sm border-2 border-transparent hover:border-accent/20 hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="flex items-start gap-4 mb-5">
                <div className="relative flex-shrink-0">
                  {l.photoUrl
                    ? <img src={mediaUrl(l.photoUrl)} alt={l.fullName}
                        className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg group-hover:border-accent transition-all"/>
                    : <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-900 to-accent flex items-center justify-center text-white font-black text-lg border-4 border-white shadow-lg">
                        {l.fullName.split(' ').slice(0,2).map(n=>n[0]).join('')}
                      </div>
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 justify-between">
                    <h3 className="font-black text-gray-800 leading-tight truncate">{l.fullName}</h3>
                    <span className="text-[10px] font-black text-primary-900 bg-primary-900/10 px-2 py-0.5 rounded-full flex-shrink-0">
                      #{l.sortOrder ?? 0}
                    </span>
                  </div>
                  <p className="text-accent-dark text-xs font-bold mt-1 line-clamp-2">{l.role}</p>
                </div>
              </div>

              <div className="space-y-2 mb-5">
                {l.subject && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <BookOpen size={13} className="text-accent flex-shrink-0"/>
                    <span className="truncate">{l.subject}</span>
                  </div>
                )}
                {l.phone && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Phone size={13} className="text-accent flex-shrink-0"/>
                    <span>{l.phone}</span>
                  </div>
                )}
                {l.email && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Mail size={13} className="text-accent flex-shrink-0"/>
                    <span className="truncate">{l.email}</span>
                  </div>
                )}
              </div>

              {l.bio && (
                <p className="text-xs text-gray-400 leading-relaxed mb-5 line-clamp-3 bg-gray-50/70 p-3 rounded-2xl">{l.bio}</p>
              )}

              <div className="mt-auto flex gap-2 pt-4 border-t border-gray-50">
                <button onClick={() => setModal(l)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-primary-900/5 text-primary-900 hover:bg-primary-900/10 text-xs font-bold transition-all">
                  <Pencil size={14}/> Tahrirlash
                </button>
                <button onClick={() => handleDelete(l.id)} disabled={deleting === l.id}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 text-xs font-bold transition-all">
                  <Trash2 size={14}/> {deleting === l.id ? '...' : "O'chirish"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
