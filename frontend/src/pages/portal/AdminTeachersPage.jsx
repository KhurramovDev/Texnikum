import { useState, useEffect, useRef, useCallback } from 'react';
import api, { uploadFile } from '../../api/client';
import { mediaUrl } from '../../lib/url';
import {
  Plus, Pencil, Trash2, X, Search, Save, Upload,
  User, Phone, Mail, BookOpen, Award, Clock, GraduationCap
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
    const dy = (SIZE - dh) / 2 + offset.y;
    ctx.drawImage(img, dx, dy, dw, dh);
    canvas.toBlob(blob => {
      const croppedFile = new File([blob], 'avatar.png', { type: 'image/png' });
      onDone(croppedFile);
    }, 'image/png');
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-8 shadow-2xl flex flex-col items-center gap-6 max-w-sm w-full mx-4">
        <h3 className="text-lg font-black text-gray-800">Rasmni kesib oling</h3>
        <p className="text-xs text-gray-400 -mt-4 text-center">Suring va kattalashtirib dumaloq qilib kesing</p>
        <div className="rounded-full overflow-hidden border-4 border-accent shadow-xl cursor-move"
          style={{ width: SIZE, height: SIZE }}
          onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp} onMouseLeave={onMouseUp}>
          <canvas ref={canvasRef} width={SIZE} height={SIZE} />
        </div>
        <div className="w-full">
          <label className="text-xs font-bold text-gray-500 block mb-1">Kattalik</label>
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

// ─── Empty Avatar ──────────────────────────────────────────────
function Avatar({ src, name, size = 56 }) {
  const initials = name ? name.split(' ').slice(0, 2).map(n => n[0]).join('') : '?';
  return src
    ? <img src={mediaUrl(src)} alt={name}
        className="rounded-full object-cover border-4 border-white shadow-lg"
        style={{ width: size, height: size }}
        onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
    : <div className="rounded-full bg-gradient-to-br from-primary-900 to-accent flex items-center justify-center text-white font-black border-4 border-white shadow-lg"
        style={{ width: size, height: size, fontSize: size * 0.3 }}>
        {initials}
      </div>;
}

// ─── Modal ─────────────────────────────────────────────────────
const EMPTY = {
  fullName:'', position:'', subject:'', experience:'',
  education:'', category:'', phone:'', email:'', password:'',
  bio:'', photoUrl:'', teacherType:'BOSHQA'
};

function TeacherModal({ teacher, onSave, onClose }) {
  // When editing, email comes from teacher.userEmail (from backend computed field)
  const initEmail = teacher ? (teacher.userEmail || teacher.email || '') : '';
  const [form, setForm] = useState(teacher
    ? { ...EMPTY, ...teacher, email: initEmail, password: '' }
    : { ...EMPTY });
  const [cropFile, setCropFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef();

  // If teacher already has an account, no new password required when editing
  const hasExistingAccount = !!teacher?.hasAccount;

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
    setError('');
    if (!form.fullName.trim()) { setError("Ism-familiya majburiy"); return; }
    if (form.teacherType === 'FAN_OQITUVCHISI') {
      if (!form.email.trim()) { setError("Fan o'qituvchisi uchun email majburiy"); return; }
      // Password required only when creating NEW account (no existing account)
      if (!hasExistingAccount && !form.password.trim()) {
        setError("Fan o'qituvchisi uchun parol majburiy"); return;
      }
    }
    setSaving(true);
    try { await onSave(form); }
    catch(err) { setError(err.response?.data?.message || "Xatolik yuz berdi"); }
    finally { setSaving(false); }
  };

  const cats = ['Oliy toifa', 'Birinchi toifa', 'Ikkinchi toifa', 'Toifasiz'];
  const edus = ['Oliy', "O'rta-maxsus", 'Magistr', 'PhD'];
  const isFan = form.teacherType === 'FAN_OQITUVCHISI';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      {cropFile && <CircleCropper file={cropFile} onDone={handleCropDone} onCancel={() => setCropFile(null)} />}
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-8 py-5 flex items-center justify-between rounded-t-3xl z-10">
          <h2 className="text-xl font-black text-gray-800">
            {teacher ? "O'qituvchini tahrirlash" : "Yangi o'qituvchi"}
          </h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 text-gray-400"><X size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-6">

          {/* ── O'qituvchi turi ── */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">O'qituvchi turi *</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => set('teacherType', 'FAN_OQITUVCHISI')}
                className={`py-3.5 px-4 rounded-2xl border-2 font-bold text-sm transition-all ${
                  isFan
                    ? 'border-accent bg-accent/10 text-accent-dark'
                    : 'border-gray-100 text-gray-500 hover:border-gray-200'
                }`}
              >
                🎓 Fan o'qituvchisi
                <div className="text-[10px] font-medium mt-0.5 opacity-70">Login/parol bilan kiradi</div>
              </button>
              <button
                type="button"
                onClick={() => set('teacherType', 'BOSHQA')}
                className={`py-3.5 px-4 rounded-2xl border-2 font-bold text-sm transition-all ${
                  !isFan
                    ? 'border-primary-900 bg-primary-900/5 text-primary-900'
                    : 'border-gray-100 text-gray-500 hover:border-gray-200'
                }`}
              >
                🏛️ Zavuch / Boshqa
                <div className="text-[10px] font-medium mt-0.5 opacity-70">Faqat ro'yxatda</div>
              </button>
            </div>
          </div>

          {/* ── Avatar upload ── */}
          <div className="flex items-center gap-6">
            <div className="relative">
              {form.photoUrl
                ? <img src={form.photoUrl.startsWith('http') ? form.photoUrl : `/api/static/${form.photoUrl}`}
                    alt="avatar" className="w-24 h-24 rounded-full object-cover border-4 border-accent shadow-xl" />
                : <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-900 to-accent flex items-center justify-center text-white text-2xl font-black border-4 border-white shadow-xl">
                    {form.fullName ? form.fullName.split(' ').slice(0,2).map(n=>n[0]).join('') : <User size={32}/>}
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
              <input value={form.fullName} onChange={e=>set('fullName',e.target.value)} required
                placeholder="Masalan: Sodiqov Baxtiyor Hamidovich"
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none"/>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">Lavozim</label>
              <input value={form.position} onChange={e=>set('position',e.target.value)}
                placeholder="Masalan: Matematika o'qituvchisi"
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none"/>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">Fan</label>
              <input value={form.subject} onChange={e=>set('subject',e.target.value)}
                placeholder="Masalan: Matematika va informatika"
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none"/>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">Ish tajribasi</label>
              <input value={form.experience} onChange={e=>set('experience',e.target.value)}
                placeholder="Masalan: 15 yil"
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none"/>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">Ma'lumot</label>
              <select value={form.education} onChange={e=>set('education',e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none bg-white">
                <option value="">Tanlang...</option>
                {edus.map(e=><option key={e}>{e}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">Toifa</label>
              <select value={form.category} onChange={e=>set('category',e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none bg-white">
                <option value="">Tanlang...</option>
                {cats.map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">Telefon</label>
              <input value={form.phone} onChange={e=>set('phone',e.target.value)}
                placeholder="+998 XX XXX-XX-XX"
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none"/>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block flex items-center justify-between">
                <span>Telegram Chat ID</span>
                <span className="text-[10px] text-accent lowercase">(@shorchi3_bot)</span>
              </label>
              <input
                value={form.telegramChatId || ''}
                onChange={e=>set('telegramChatId', e.target.value)}
                placeholder="Masalan: 582910381"
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none"
              />
            </div>

            {/* ── LOGIN MA'LUMOTLARI — faqat FAN_OQITUVCHISI uchun ── */}
            {isFan && (
              <>
                <div className="md:col-span-2">
                  <div className="h-px bg-gradient-to-r from-accent/20 via-accent/60 to-accent/20 my-2" />
                  <div className="flex items-center justify-between mt-3 mb-3">
                    <p className="text-[11px] font-bold text-accent uppercase tracking-widest">
                      🔐 Tizimga kirish ma'lumotlari
                    </p>
                    {hasExistingAccount && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                        ✅ Hisob yaratilgan
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">
                    Email (login) *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e=>set('email',e.target.value)}
                    placeholder="ism@texnikum.uz"
                    required={isFan}
                    className="w-full px-4 py-3 border-2 border-accent/30 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none bg-accent/5"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">
                    Parol {hasExistingAccount ? '(bo\'sh qoldirsangiz o\'zgarmaydi)' : '*'}
                  </label>
                  <input
                    type="password"
                    value={form.password}
                    onChange={e=>set('password',e.target.value)}
                    placeholder={hasExistingAccount ? "Yangi parol kiriting..." : "Kamida 6 ta belgi"}
                    required={!hasExistingAccount && isFan}
                    className="w-full px-4 py-3 border-2 border-accent/30 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none bg-accent/5"
                  />
                  {hasExistingAccount && (
                    <p className="text-[11px] text-gray-400 mt-1">
                      💡 Bo'sh qoldirsangiz, joriy parol o'zgarmaydi
                    </p>
                  )}
                </div>
              </>
            )}

            <div className="md:col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">Qisqacha ma'lumot</label>
              <textarea value={form.bio} onChange={e=>set('bio',e.target.value)} rows={3}
                placeholder="O'qituvchi haqida qisqacha tarjimai hol..."
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-2xl text-sm font-medium focus:border-accent focus:outline-none resize-none"/>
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


// ─── Main Page ─────────────────────────────────────────────────
export default function AdminTeachersPage() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // null | 'add' | teacher-obj
  const [deleting, setDeleting] = useState(null);

  const load = async () => {
    setLoading(true);
    try { const r = await api.get('/teachers'); setTeachers(r.data); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const handleSave = async (form) => {
    if (modal && modal.id) {
      await api.put(`/teachers/${modal.id}`, form);
    } else {
      await api.post('/teachers', form);
    }
    setModal(null);
    load();
  };

  const handleDelete = async (id) => {
    setDeleting(id);
    try { await api.delete(`/teachers/${id}`); load(); }
    finally { setDeleting(null); }
  };

  const filtered = teachers.filter(t =>
    t.fullName?.toLowerCase().includes(search.toLowerCase()) ||
    t.subject?.toLowerCase().includes(search.toLowerCase()) ||
    t.position?.toLowerCase().includes(search.toLowerCase())
  );

  const catColor = (cat) => {
    if (!cat) return 'bg-gray-100 text-gray-500';
    if (cat.includes('Oliy')) return 'bg-amber-50 text-amber-700 border border-amber-200';
    if (cat.includes('Birinchi')) return 'bg-blue-50 text-blue-700 border border-blue-200';
    if (cat.includes('Ikkinchi')) return 'bg-green-50 text-green-700 border border-green-200';
    return 'bg-gray-100 text-gray-500';
  };

  const [generating, setGenerating] = useState(false);
  const [credentialsModal, setCredentialsModal] = useState(null);

  const handleGenerateAccounts = async () => {
    if (!window.confirm("Barcha fan o'qituvchilariga avtomatik login (email) va standart parol (Teacher123$) berilsinmi?")) return;
    setGenerating(true);
    try {
      const { data } = await api.post('/admin/teachers/generate-accounts');
      setCredentialsModal(data.credentials || []);
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Xatolik yuz berdi');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-8">
      {modal !== null && (
        <TeacherModal
          teacher={modal === 'add' ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}

      {/* Credentials Modal */}
      {credentialsModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <h2 className="text-xl font-black text-gray-800">🔐 O'qituvchilar Login va Parollari</h2>
                <p className="text-xs text-gray-400">Jami {credentialsModal.length} ta fan o'qituvchisiga hisob tayyorlandi (Boshlang'ich parol: <code className="bg-gray-100 px-2 py-0.5 rounded font-bold text-accent">Teacher123$</code>)</p>
              </div>
              <button onClick={() => setCredentialsModal(null)} className="p-2 rounded-xl hover:bg-gray-100 text-gray-400">
                <X size={20} />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-100 font-bold text-gray-400 uppercase">
                    <th className="py-2.5 px-3">O'qituvchi</th>
                    <th className="py-2.5 px-3">Fan</th>
                    <th className="py-2.5 px-3">Login (Email)</th>
                    <th className="py-2.5 px-3">Parol</th>
                    <th className="py-2.5 px-3">Telefon</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 font-medium">
                  {credentialsModal.map(c => (
                    <tr key={c.id} className="hover:bg-gray-50/70">
                      <td className="py-2.5 px-3 font-bold text-gray-800">{c.fullName}</td>
                      <td className="py-2.5 px-3 text-gray-500">{c.subject || '—'}</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-sky-700">{c.email}</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-accent">{c.password}</td>
                      <td className="py-2.5 px-3 text-gray-600 font-mono">{c.phone || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end pt-4 border-t border-gray-100">
              <button
                onClick={() => setCredentialsModal(null)}
                className="px-6 py-3 bg-primary-900 text-white rounded-2xl font-bold text-xs hover:bg-primary-800"
              >
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-800">O'qituvchilar</h1>
          <p className="text-gray-400 mt-1">{teachers.length} ta pedagog ro'yxatda</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleGenerateAccounts}
            disabled={generating}
            className="flex items-center gap-2 px-5 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold shadow-lg shadow-emerald-600/20 text-xs transition-all active:scale-95 disabled:opacity-50"
          >
            ⚡ {generating ? "Yaratilmoqda..." : "Fan o'qituvchilariga hisob ochish"}
          </button>
          <button onClick={() => setModal('add')}
            className="flex items-center gap-2 px-6 py-3.5 bg-accent text-white rounded-2xl font-bold shadow-lg shadow-accent/20 hover:bg-accent-dark transition-all active:scale-95 text-xs">
            <Plus size={18}/> Yangi o'qituvchi
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"/>
        <input value={search} onChange={e=>setSearch(e.target.value)}
          placeholder="Ism, fan yoki lavozim bo'yicha qidirish..."
          className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-100 rounded-2xl font-medium text-sm focus:border-accent focus:outline-none shadow-sm"/>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_,i) => (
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
        <div className="text-center py-24 bg-white rounded-3xl shadow-sm">
          <GraduationCap size={48} className="mx-auto text-gray-200 mb-4"/>
          <p className="text-gray-400 font-medium">
            {search ? 'Qidiruv natijasi topilmadi' : 'O\'qituvchilar mavjud emas'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(t => (
            <div key={t.id} className="bg-white rounded-3xl p-6 shadow-sm border-2 border-transparent hover:border-accent/20 hover:shadow-xl transition-all duration-300 group">
              <div className="flex items-start gap-4 mb-5">
                <div className="relative flex-shrink-0">
                  {t.photoUrl
                    ? <img src={mediaUrl(t.photoUrl)} alt={t.fullName}
                        className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg group-hover:border-accent transition-all"/>
                    : <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-900 to-accent flex items-center justify-center text-white font-black text-lg border-4 border-white shadow-lg">
                        {t.fullName.split(' ').slice(0,2).map(n=>n[0]).join('')}
                      </div>
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-black text-gray-800 leading-tight truncate">{t.fullName}</h3>
                  <p className="text-accent-dark text-xs font-bold mt-0.5 truncate">{t.position}</p>
                  {t.category && (
                    <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full mt-1.5 ${catColor(t.category)}`}>
                      {t.category}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-2 mb-5">
                {t.subject && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <BookOpen size={13} className="text-accent flex-shrink-0"/>
                    <span className="truncate">{t.subject}</span>
                  </div>
                )}
                {t.experience && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Clock size={13} className="text-accent flex-shrink-0"/>
                    <span>{t.experience} tajriba</span>
                  </div>
                )}
                {t.phone && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Phone size={13} className="text-accent flex-shrink-0"/>
                    <span>{t.phone}</span>
                  </div>
                )}
                {t.email && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Mail size={13} className="text-accent flex-shrink-0"/>
                    <span className="truncate">{t.email}</span>
                  </div>
                )}
                {t.telegramChatId ? (
                  <div className="flex items-center gap-2 text-xs text-sky-600 font-bold bg-sky-50 px-2.5 py-1 rounded-xl">
                    <span className="text-sm">✈️</span>
                    <span>Chat ID: {t.telegramChatId}</span>
                  </div>
                ) : (
                  <div className="text-[11px] text-gray-400 italic">
                    Telegram ulanmagan
                  </div>
                )}
              </div>

              {t.bio && (
                <p className="text-xs text-gray-400 leading-relaxed mb-5 line-clamp-2">{t.bio}</p>
              )}

              <div className="flex gap-2 pt-4 border-t border-gray-50">
                <button onClick={() => setModal(t)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-primary-900/5 text-primary-900 hover:bg-primary-900/10 text-xs font-bold transition-all">
                  <Pencil size={14}/> Tahrirlash
                </button>
                <button onClick={() => handleDelete(t.id)} disabled={deleting === t.id}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 text-xs font-bold transition-all">
                  <Trash2 size={14}/> {deleting === t.id ? '...' : "O'chirish"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
