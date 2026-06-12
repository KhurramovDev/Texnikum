import { useState, useEffect } from 'react';
import api from '../../api/client';
import { FileText, CheckCircle, XCircle, Search, MapPin, Phone, User, Calendar, ExternalLink, Download } from 'lucide-react';

const cardStyle = {
  background: '#1e293b',
  border: '1px solid #334155',
  borderRadius: '16px',
};

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');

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
      alert("Xatolik");
    }
  };

  const deleteApp = async (id) => {
    if(!window.confirm("Buni o'chirasizmi?")) return;
    try {
      await api.delete(`/admin/applications/${id}`);
      fetchApps();
    } catch {
      alert("Xatolik");
    }
  };

  const filtered = applications.filter(a => {
    const mStatus = filter === 'ALL' || a.status === filter;
    const mSearch = a.fullName.toLowerCase().includes(search.toLowerCase()) || 
                    a.program.toLowerCase().includes(search.toLowerCase());
    return mStatus && mSearch;
  });

  const StatusBadge = ({ status }) => {
    const config = {
      PENDING: { color: '#fbbf24', bg: '#422006', label: 'Kutilmoqda' },
      REVIEWED: { color: '#60a5fa', bg: '#172554', label: 'Ko\'rib chiqildi' },
      ACCEPTED: { color: '#34d399', bg: '#064e3b', label: 'Qabul qilindi' },
      REJECTED: { color: '#f87171', bg: '#450a0a', label: 'Rad etildi' }
    };
    const c = config[status] || config.PENDING;
    return (
      <span className="text-xs px-2.5 py-1 rounded-full font-bold" style={{ color: c.color, background: c.bg }}>
        {c.label}
      </span>
    );
  };

  const FileUrlButton = ({ url, label }) => {
    if (!url) return null;
    // URL prefix depending on setup. If backend runs on 8080 locally, we might need full URL, 
    // but React proxy usually proxies `/uploads` if configured, or we can just prepend the backend URL.
    // For now we assume standard relative URL mapping or direct link.
    const fullUrl = url.startsWith('http') ? url : `http://localhost:8080${url}`;

    return (
      <a href={fullUrl} target="_blank" rel="noreferrer" 
         className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
         style={{ background: '#0f172a', color: '#94a3b8', border: '1px solid #334155' }}>
        <ExternalLink size={14} />
        {label}
      </a>
    );
  };

  return (
    <div style={{ maxWidth: 1100 }}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FileText size={20} style={{ color: '#60a5fa' }} />
            <h1 className="text-xl font-bold text-white">Qabul Arizalari</h1>
          </div>
          <p style={{ color: '#94a3b8', fontSize: 13 }}>Yangi talabalarning hujjatlari va arizalarini tasdiqlash</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#64748b' }} />
            <input 
              type="text" 
              placeholder="Qidiruv..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl text-sm outline-none"
              style={{ background: '#1e293b', border: '1px solid #334155', color: 'white' }}
            />
          </div>
          <select 
            value={filter} 
            onChange={e => setFilter(e.target.value)}
            className="px-4 py-2 rounded-xl text-sm font-medium outline-none"
            style={{ background: '#1e293b', border: '1px solid #334155', color: 'white' }}
          >
            <option value="ALL">Barcha holatlar</option>
            <option value="PENDING">Kutilmoqda</option>
            <option value="REVIEWED">Ko'rib chiqilmoqda</option>
            <option value="ACCEPTED">Qabul qilingan</option>
            <option value="REJECTED">Rad etilgan</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid md:grid-cols-2 gap-4">
          {[1,2,3,4].map(n => <div key={n} style={{ ...cardStyle, height: 200 }} className="animate-pulse" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ ...cardStyle, padding: 48, textAlign: 'center' }}>
          <FileText size={40} style={{ color: '#334155', margin: '0 auto 12px' }} />
          <p style={{ color: '#64748b' }}>Arizalar topilmadi</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {filtered.map(app => (
            <div key={app.id} style={{ ...cardStyle, padding: '20px' }}>
              
              {/* Header Info */}
              <div className="flex justify-between items-start mb-4 pb-4" style={{ borderBottom: '1px solid #334155' }}>
                <div>
                  <h3 className="text-base font-bold text-white mb-1 flex items-center gap-2">
                    <User size={16} style={{ color: '#60a5fa' }} /> {app.fullName}
                  </h3>
                  <div className="flex items-center gap-2 text-xs font-semibold mb-1" style={{ color: '#818cf8' }}>
                    <MapPin size={12} /> {app.region || "Noma'lum"}, {app.district || "-"}, {app.school ? `${app.school}-maktab` : ''}
                  </div>
                  <p className="text-xs" style={{ color: '#94a3b8' }}>{app.program}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <StatusBadge status={app.status} />
                  <span className="text-[11px]" style={{ color: '#64748b' }}>
                    {app.submittedAt ? new Date(app.submittedAt).toLocaleDateString() : ''}
                  </span>
                </div>
              </div>

              {/* Contact base */}
              <div className="flex gap-4 mb-4">
                <div className="flex items-center gap-1.5 text-xs font-medium" style={{ color: '#cbd5e1' }}>
                  <Phone size={13} style={{ color: '#34d399' }} /> {app.phone}
                </div>
                {app.additionalPhone && (
                  <div className="flex items-center gap-1.5 text-xs font-medium" style={{ color: '#cbd5e1' }}>
                    <Phone size={13} style={{ color: '#94a3b8' }} /> {app.additionalPhone}
                  </div>
                )}
              </div>

              {/* Uploaded Files section */}
              <div className="mb-5">
                <p className="text-[11px] font-bold uppercase tracking-wider mb-2" style={{ color: '#64748b' }}>Yuklangan Hujjatlar</p>
                <div className="flex flex-wrap gap-2">
                  {app.attestatUrl ? <FileUrlButton url={app.attestatUrl} label="Attestat" /> : <span className="text-xs text-red-400">Attestat yo'q</span>}
                  {app.studentIdUrl ? <FileUrlButton url={app.studentIdUrl} label="Guvohnoma" /> : <span className="text-xs text-red-400">Guvohnoma yo'q</span>}
                  {app.fatherPassportUrl ? <FileUrlButton url={app.fatherPassportUrl} label="Ota Pasporti" /> : <span className="text-xs text-red-400">Ota Pasporti yo'q</span>}
                  {app.motherPassportUrl ? <FileUrlButton url={app.motherPassportUrl} label="Ona Pasporti" /> : <span className="text-xs text-red-400">Ona Pasporti yo'q</span>}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-4" style={{ borderTop: '1px solid #334155' }}>
                <button 
                  onClick={() => updateStatus(app.id, 'ACCEPTED')}
                  className="flex-1 flex justify-center items-center gap-2 py-2 rounded-lg text-sm font-semibold transition-colors hover:opacity-90"
                  style={{ background: '#059669', color: 'white' }}>
                  <CheckCircle size={15} /> Qabul qilish
                </button>
                <button 
                  onClick={() => updateStatus(app.id, 'REJECTED')}
                  className="flex-1 flex justify-center items-center gap-2 py-2 rounded-lg text-sm font-semibold transition-colors hover:opacity-90"
                  style={{ background: '#dc2626', color: 'white' }}>
                  <XCircle size={15} /> Rad etish
                </button>
                <button 
                  onClick={() => deleteApp(app.id)}
                  className="px-3 py-2 rounded-lg text-sm font-semibold transition-colors hover:opacity-90 border"
                  style={{ background: '#450a0a', color: '#f87171', border: '1px solid #7f1d1d' }}>
                  O'chirish
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
