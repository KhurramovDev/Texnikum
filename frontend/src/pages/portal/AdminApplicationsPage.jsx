import { useState, useEffect } from 'react';
import JSZip from 'jszip';
import api from '../../api/client';
import { mediaUrl } from '../../lib/url';
import {
  FileText, CheckCircle2, XCircle, Search, MapPin,
  Phone, ExternalLink, Trash2, Filter, AlertCircle,
  Clock, School, ChevronDown, ChevronRight, Users, ArrowLeft, Download, Archive
} from 'lucide-react';

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [filter,   setFilter]   = useState('PENDING');   // default: yangi arizalar
  const [search,   setSearch]   = useState('');
  // Accepted view: null = maktablar ro'yxati, string = o'sha maktab talabalari
  const [schoolView, setSchoolView] = useState(null);
  // genderView: null = jins tanlash, 'Erkak' = male, 'Ayol' = female
  const [genderView, setGenderView] = useState(null);
  const [downloadingZipId, setDownloadingZipId] = useState(null);

  const fetchApps = () => {
    setLoading(true);
    api.get('/admin/applications')
      .then(res => setApplications(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchApps(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/admin/applications/${id}/status`, { status });
      fetchApps();
    } catch {
      alert("Statusni yangilashda xatolik yuz berdi");
    }
  };

  const deleteApp = async (id) => {
    if (!window.confirm("Ushbu arizani o'chirishni tasdiqlaysizmi?")) return;
    try {
      await api.delete(`/admin/applications/${id}`);
      fetchApps();
    } catch {
      alert("O'chirishda xatolik yuz berdi");
    }
  };

  const handleDownloadZip = async (app) => {
    const docs = [
      { url: app.attestatUrl, label: 'Attestat' },
      { url: app.studentIdUrl, label: 'ID_Karta' },
      { url: app.fatherPassportUrl, label: 'Ota_Pasport' },
      { url: app.motherPassportUrl, label: 'Ona_Pasport' },
    ].filter(d => d.url && d.url.trim());

    if (docs.length === 0) {
      alert("Ushbu arizada hech qanday hujjat yuklanmagan!");
      return;
    }

    setDownloadingZipId(app.id);
    try {
      const zip = new JSZip();
      const safeName = (app.fullName || 'Talaba').replace(/[^a-zA-Z0-9_]/g, '_');
      const folder = zip.folder(`${safeName}_Hujjatlari`);

      for (let i = 0; i < docs.length; i++) {
        const doc = docs[i];
        const fullUrl = mediaUrl(doc.url);
        try {
          const response = await fetch(fullUrl);
          const blob = await response.blob();

          let ext = '.png';
          const cleanUrl = doc.url.split('?')[0];
          if (cleanUrl.lastIndexOf('.') > 0) {
            ext = cleanUrl.substring(cleanUrl.lastIndexOf('.'));
          }

          folder.file(`${doc.label}${ext}`, blob);
        } catch (err) {
          console.error(`Faylni yuklab bo'lmadi: ${doc.url}`, err);
        }
      }

      const content = await zip.generateAsync({ type: 'blob' });
      const downloadUrl = URL.createObjectURL(content);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `${safeName}_Hujjatlari.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      console.error(err);
      alert("ZIP arxiv yaratishda xatolik yuz berdi.");
    } finally {
      setDownloadingZipId(null);
    }
  };

  // ── Non-accepted filtering ──
  const filtered = applications.filter(a => {
    if (filter === 'ACCEPTED') return a.status === 'ACCEPTED';
    const mStatus = filter === 'ALL' || a.status === filter;
    const mSearch = a.fullName?.toLowerCase().includes(search.toLowerCase()) ||
                    a.program?.toLowerCase().includes(search.toLowerCase());
    return mStatus && mSearch;
  });

  // ── Group accepted by school (filtered by genderView if selected) ──
  const acceptedAppsFiltered = applications.filter(a => {
    if (a.status !== 'ACCEPTED') return false;
    if (genderView === 'Erkak') return a.gender === 'Erkak' || !a.gender;
    if (genderView === 'Ayol') return a.gender === 'Ayol';
    return true;
  });

  const acceptedBySchool = acceptedAppsFiltered.reduce((acc, a) => {
    const key = a.school || 'Noma\'lum maktab';
    if (!acc[key]) acc[key] = [];
    acc[key].push(a);
    return acc;
  }, {});

  const StatusBadge = ({ status }) => {
    const config = {
      PENDING:  { color: 'text-amber-600', bg: 'bg-amber-50',  border: 'border-amber-100',  label: 'Yangi' },
      REVIEWED: { color: 'text-blue-600',  bg: 'bg-blue-50',   border: 'border-blue-100',   label: "Ko'rilmoqda" },
      ACCEPTED: { color: 'text-green-600', bg: 'bg-green-50',  border: 'border-green-100',  label: 'Qabul qilindi' },
      REJECTED: { color: 'text-red-600',   bg: 'bg-red-50',    border: 'border-red-100',    label: 'Rad etildi' },
    };
    const c = config[status] || config.PENDING;
    return (
      <span className={`text-[10px] font-black px-3 py-1 rounded-full border uppercase tracking-widest ${c.color} ${c.bg} ${c.border}`}>
        {c.label}
      </span>
    );
  };

  const FileUrlButton = ({ url, label }) => {
    if (!url) return null;
    const fullUrl = mediaUrl(url);

    return (
      <a href={fullUrl} target="_blank" rel="noreferrer"
         className="inline-flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-white hover:shadow-md border border-gray-100 rounded-xl text-[10px] font-bold text-gray-600 transition-all">
        <ExternalLink size={12} className="text-accent" /> {label}
      </a>
    );
  };

  // ─── Application Card ───
  const AppCard = ({ app, showActions = true }) => {
    const hasDocs = [app.attestatUrl, app.studentIdUrl, app.fatherPassportUrl, app.motherPassportUrl].some(u => u && u.trim());

    return (
      <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-300 flex flex-col group relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-[3rem] -z-0 group-hover:bg-accent/5 transition-colors" />
        <div className="flex justify-between items-start mb-6 relative z-10">
          <div className="flex gap-4">
            <div className="w-14 h-14 bg-primary-900 rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg group-hover:bg-accent transition-colors">
              {app.fullName?.charAt(0)}
            </div>
            <div>
              <h3 className="text-lg font-bold text-primary-900 flex items-center gap-2">
                {app.fullName}
                {app.gender && (
                  <span className={`text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider ${
                    app.gender === 'Erkak' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-pink-50 text-pink-600 border border-pink-100'
                  }`}>
                    {app.gender}
                  </span>
                )}
              </h3>
              <p className="text-[10px] font-black text-accent-dark uppercase tracking-widest">{app.program}</p>
              <p className="text-[10px] text-gray-400 font-bold flex items-center gap-1 mt-0.5">
                <School size={10} /> {app.school || 'Maktab ko\'rsatilmagan'}
              </p>
              <div className="flex items-center gap-1.5 mt-1 text-[10px] text-gray-400 font-bold uppercase">
                <Clock size={12} /> {app.submittedAt ? new Date(app.submittedAt).toLocaleDateString('uz-UZ') : 'Bugun'}
              </div>
            </div>
          </div>
          <StatusBadge status={app.status} />
        </div>

        <div className="space-y-3 mb-8 relative z-10">
          <div className="flex items-center gap-3 text-sm text-gray-600 font-medium">
            <MapPin size={16} className="text-accent" />
            <span className="line-clamp-1">{app.region}, {app.district}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600 font-medium">
            <Phone size={16} className="text-accent" />
            <span>{app.phone}</span>
          </div>
        </div>

        <div className="mb-8 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Hujjatlar to'plami</p>
            {hasDocs && (
              <button
                type="button"
                onClick={() => handleDownloadZip(app)}
                disabled={downloadingZipId === app.id}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary-900 hover:bg-accent text-white text-[11px] font-bold rounded-xl transition-all shadow-md active:scale-95 disabled:opacity-50"
              >
                <Download size={13} />
                {downloadingZipId === app.id ? "ZIP tayyorlanmoqda..." : "Barcha hujjatlarni yuklab olish (.zip)"}
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <FileUrlButton url={app.attestatUrl}      label="Attestat" />
            <FileUrlButton url={app.studentIdUrl}     label="ID Karta" />
            <FileUrlButton url={app.fatherPassportUrl} label="Ota Pasport" />
            <FileUrlButton url={app.motherPassportUrl} label="Ona Pasport" />
            {!hasDocs && (
              <span className="text-xs text-gray-400 italic">Hujjatlar biriktirilmagan</span>
            )}
          </div>
        </div>

        {showActions && (
          <div className="mt-auto pt-6 border-t border-gray-50 flex items-center gap-3 relative z-10">
            {app.status !== 'ACCEPTED' && (
              <button
                onClick={() => updateStatus(app.id, 'ACCEPTED')}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-2xl text-xs font-bold shadow-lg shadow-green-500/20 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={16} /> Qabul
              </button>
            )}
            {app.status !== 'REJECTED' && (
              <button
                onClick={() => updateStatus(app.id, 'REJECTED')}
                className="flex-1 bg-white border border-red-100 text-red-500 py-3 rounded-2xl text-xs font-bold hover:bg-red-50 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <XCircle size={16} /> Rad etish
              </button>
            )}
            <button
              onClick={() => deleteApp(app.id)}
              className="w-12 h-12 flex items-center justify-center bg-gray-50 hover:bg-red-500 hover:text-white text-gray-400 rounded-2xl transition-all"
              title="O'chirish"
            >
              <Trash2 size={18} />
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-primary-900 flex items-center gap-3">
            <FileText size={32} className="text-accent" /> Qabul Arizalari
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">Hujjatlarni tekshirish va tasdiqlash markazi</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full md:w-64">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Ism yoki yo'nalish..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-accent outline-none shadow-sm transition-all"
            />
          </div>
          <div className="relative">
            <Filter size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-accent" />
            <select
              value={filter}
              onChange={e => { setFilter(e.target.value); setSchoolView(null); setGenderView(null); }}
              className="pl-10 pr-8 py-3 bg-white border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:ring-2 focus:ring-accent outline-none shadow-sm appearance-none cursor-pointer"
            >
              <option value="ALL">Barcha holatlar</option>
              <option value="PENDING">Yangi arizalar</option>
              <option value="REVIEWED">Ko'rib chiqilmoqda</option>
              <option value="ACCEPTED">Tasdiqlangan arizalar</option>
              <option value="REJECTED">Rad etilgan</option>
            </select>
          </div>
        </div>
      </div>

      {/* ═══ ACCEPTED VIEW — GENDER SELECTION (ERKAK / AYOL CARDS) ═══ */}
      {filter === 'ACCEPTED' && !genderView && (
        <div>
          <p className="text-sm text-gray-500 mb-6 font-medium">
            Tasdiqlangan arizalar jins bo'yicha guruhlanmoqda
          </p>
          {loading ? (
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
              {[1,2].map(n => <div key={n} className="h-44 bg-white rounded-[2.5rem] animate-pulse border border-gray-100" />)}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-300">
              {/* Erkak Card */}
              <button
                onClick={() => setGenderView('Erkak')}
                className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-left group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[4rem] group-hover:bg-blue-100 transition-colors" />
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform relative z-10">
                  <Users size={28} />
                </div>
                <h3 className="text-2xl font-extrabold text-primary-900 mb-2 relative z-10">Erkak (O'g'il bolalar)</h3>
                <div className="flex items-center gap-2 relative z-10">
                  <span className="text-4xl font-black text-blue-600">
                    {applications.filter(a => a.status === 'ACCEPTED' && (a.gender === 'Erkak' || !a.gender)).length}
                  </span>
                  <span className="text-sm text-gray-500 font-bold uppercase tracking-wider">ariza tasdiqlangan</span>
                </div>
                <div className="flex items-center gap-1 text-accent text-sm font-bold mt-6 relative z-10 group-hover:gap-2 transition-all">
                  Maktablar bo'yicha ko'rish <ChevronRight size={16} />
                </div>
              </button>

              {/* Ayol Card */}
              <button
                onClick={() => setGenderView('Ayol')}
                className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-left group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-pink-50 rounded-bl-[4rem] group-hover:bg-pink-100 transition-colors" />
                <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform relative z-10">
                  <Users size={28} />
                </div>
                <h3 className="text-2xl font-extrabold text-primary-900 mb-2 relative z-10">Ayol (Qiz bolalar)</h3>
                <div className="flex items-center gap-2 relative z-10">
                  <span className="text-4xl font-black text-pink-600">
                    {applications.filter(a => a.status === 'ACCEPTED' && a.gender === 'Ayol').length}
                  </span>
                  <span className="text-sm text-gray-500 font-bold uppercase tracking-wider">ariza tasdiqlangan</span>
                </div>
                <div className="flex items-center gap-1 text-accent text-sm font-bold mt-6 relative z-10 group-hover:gap-2 transition-all">
                  Maktablar bo'yicha ko'rish <ChevronRight size={16} />
                </div>
              </button>
            </div>
          )}
        </div>
      )}

      {/* ═══ ACCEPTED VIEW — by school (shown only when genderView is selected) ═══ */}
      {filter === 'ACCEPTED' && genderView && !schoolView && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
          <button
            onClick={() => setGenderView(null)}
            className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-primary-900 transition-colors mb-6"
          >
            <ArrowLeft size={16} /> Orqaga (Jins tanlash)
          </button>
          <p className="text-sm text-gray-500 mb-4 font-medium">
            Tasdiqlangan {genderView === 'Erkak' ? "o'g'il bolalar" : "qiz bolalar"} arizalari maktab bo'yicha guruhlanmoqda — {Object.keys(acceptedBySchool).length} ta maktab
          </p>
          {loading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[1,2,3].map(n => <div key={n} className="h-32 bg-white rounded-[2.5rem] animate-pulse border border-gray-100" />)}
            </div>
          ) : Object.keys(acceptedBySchool).length === 0 ? (
            <div className="bg-white rounded-[3rem] p-20 text-center border border-dashed border-gray-200">
              <AlertCircle size={40} className="text-gray-200 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800">Tasdiqlangan arizalar yo'q</h3>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(acceptedBySchool).map(([school, list]) => (
                <button
                  key={school}
                  onClick={() => setSchoolView(school)}
                  className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-left group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-bl-[3rem] group-hover:bg-green-100 transition-colors" />
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative z-10">
                    <School size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-primary-900 mb-1 relative z-10">{school}</h3>
                  <div className="flex items-center gap-2 relative z-10">
                    <span className="text-3xl font-black text-green-600">{list.length}</span>
                    <span className="text-sm text-gray-500 font-medium">ta qabul qilindi</span>
                  </div>
                  <div className="flex items-center gap-1 text-accent text-xs font-bold mt-4 relative z-10 group-hover:gap-2 transition-all">
                    Ko'rish <ChevronRight size={14} />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ═══ ACCEPTED — school students view ═══ */}
      {filter === 'ACCEPTED' && genderView && schoolView && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
          <button
            onClick={() => setSchoolView(null)}
            className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-primary-900 transition-colors mb-6"
          >
            <ArrowLeft size={16} /> Orqaga (Barcha maktablar)
          </button>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
              <School size={18} />
            </div>
            <div>
              <h2 className="font-bold text-primary-900">{schoolView} ({genderView === 'Erkak' ? "O'g'il bolalar" : "Qiz bolalar"})</h2>
              <p className="text-xs text-gray-400">{acceptedBySchool[schoolView]?.length} ta talaba qabul qilindi</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {(acceptedBySchool[schoolView] || []).map(app => (
              <AppCard key={app.id} app={app} showActions={true} />
            ))}
          </div>
        </div>
      )}

      {/* ═══ PENDING / REVIEWED / REJECTED / ALL ═══ */}
      {filter !== 'ACCEPTED' && (
        <>
          {loading ? (
            <div className="grid md:grid-cols-2 gap-6">
              {[1,2,3,4].map(n => <div key={n} className="bg-white rounded-[2.5rem] h-64 animate-pulse border border-gray-100" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-white rounded-[3rem] p-20 text-center border border-dashed border-gray-200">
              <AlertCircle size={40} className="text-gray-200 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800">Arizalar topilmadi</h3>
              <p className="text-gray-400 mt-2 text-sm">Hozircha bu bo'limda hech qanday ariza mavjud emas.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {filtered.map(app => <AppCard key={app.id} app={app} />)}
            </div>
          )}
        </>
      )}
    </div>
  );
}
