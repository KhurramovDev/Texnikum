import { useState, useEffect } from 'react';
import api from '../../api/client';
import {
  MessageSquare, Search, Filter, RefreshCw, Trash2, Eye,
  CheckCircle2, Clock, AlertCircle, Phone, Mail, User, Check, X,
  ExternalLink, Calendar
} from 'lucide-react';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [adminNote, setAdminNote] = useState('');
  const [updating, setUpdating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchInquiries();
  }, [statusFilter]);

  async function fetchInquiries() {
    setLoading(true);
    try {
      const url = statusFilter === 'ALL'
        ? '/admin/inquiries'
        : `/admin/inquiries?status=${statusFilter}`;
      const { data } = await api.get(url);
      setInquiries(data || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdateStatus(id, newStatus) {
    setUpdating(true);
    try {
      await api.put(`/admin/inquiries/${id}/status`, {
        status: newStatus,
        adminNote: adminNote
      });
      if (selectedInquiry && selectedInquiry.id === id) {
        setSelectedInquiry(prev => ({ ...prev, status: newStatus, adminNote }));
      }
      fetchInquiries();
    } catch (err) {
      alert(err.response?.data?.message || 'Xatolik yuz berdi');
    } finally {
      setUpdating(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Haqiqatan ham bu murojaatni o'chirmoqchimisiz?")) return;
    setDeletingId(id);
    try {
      await api.delete(`/admin/inquiries/${id}`);
      if (selectedInquiry?.id === id) setSelectedInquiry(null);
      fetchInquiries();
    } catch {
      alert("O'chirishda xatolik yuz berdi");
    } finally {
      setDeletingId(null);
    }
  }

  const openModal = (inq) => {
    setSelectedInquiry(inq);
    setAdminNote(inq.adminNote || '');
  };

  const filtered = inquiries.filter(i =>
    i.fullName?.toLowerCase().includes(search.toLowerCase()) ||
    i.email?.toLowerCase().includes(search.toLowerCase()) ||
    i.phone?.includes(search) ||
    i.subject?.toLowerCase().includes(search.toLowerCase()) ||
    i.message?.toLowerCase().includes(search.toLowerCase())
  );

  const counts = {
    all: inquiries.length,
    yangi: inquiries.filter(i => i.status === 'YANGI').length,
    jarayonda: inquiries.filter(i => i.status === 'JARAYONDA').length,
    bajarildi: inquiries.filter(i => i.status === 'BAJARILDI').length,
  };

  const statusBadges = {
    YANGI: { label: 'Yangi', bg: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-500' },
    JARAYONDA: { label: 'Ko\'rib chiqilmoqda', bg: 'bg-blue-50 text-blue-700 border-blue-200', dot: 'bg-blue-500' },
    BAJARILDI: { label: 'Bajarildi / Javob berildi', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-800 flex items-center gap-3">
            <MessageSquare size={32} className="text-accent" /> Fuqarolar Murojaatlari (Aloqa)
          </h1>
          <p className="text-gray-400 mt-1">
            Saytning «Aloqa» bo'limidan yuborilgan barcha savol, taklif va murojaatlarni boshqarish
          </p>
        </div>
        <button
          onClick={fetchInquiries}
          className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-600 rounded-2xl text-xs font-bold hover:bg-gray-50 shadow-sm transition-all self-start md:self-auto"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Yangilash
        </button>
      </div>

      {/* Status Filter Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { id: 'ALL', label: 'Barcha murojaatlar', count: counts.all, icon: '📬', color: '#6366f1' },
          { id: 'YANGI', label: 'Yangi murojaatlar', count: counts.yangi, icon: '🔔', color: '#f59e0b' },
          { id: 'JARAYONDA', label: 'Jarayonda', count: counts.jarayonda, icon: '⏳', color: '#0ea5e9' },
          { id: 'BAJARILDI', label: 'Bajarilganlar', count: counts.bajarildi, icon: '✅', color: '#22c55e' },
        ].map(card => (
          <button
            key={card.id}
            onClick={() => setStatusFilter(card.id)}
            className={`p-6 rounded-3xl text-left border-2 transition-all ${
              statusFilter === card.id
                ? 'bg-white border-accent shadow-lg shadow-accent/10 scale-[1.02]'
                : 'bg-white border-gray-100 hover:border-gray-200 shadow-sm'
            }`}
          >
            <div className="text-2xl mb-2">{card.icon}</div>
            <div className="text-3xl font-black mb-1" style={{ color: card.color }}>{card.count}</div>
            <div className="text-xs font-bold text-gray-400">{card.label}</div>
          </button>
        ))}
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Qidirish (ism, email, mavzu)..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:border-accent focus:outline-none"
            />
          </div>
          <div className="text-xs font-bold text-gray-400">
            Topildi: <span className="text-gray-800">{filtered.length}</span> ta murojaat
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                <th className="py-3 px-4">Yuboruvchi</th>
                <th className="py-3 px-4">Mavzu va Xabar</th>
                <th className="py-3 px-4">Aloqa</th>
                <th className="py-3 px-4">Sana</th>
                <th className="py-3 px-4">Holat</th>
                <th className="py-3 px-4 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm font-medium">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-400 text-xs">
                    Yuklanmoqda...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-400 text-xs">
                    Murojaatlar topilmadi
                  </td>
                </tr>
              ) : (
                filtered.map(inq => {
                  const badge = statusBadges[inq.status] || statusBadges.YANGI;
                  return (
                    <tr key={inq.id} className="hover:bg-gray-50/60 transition-colors">
                      <td className="py-4 px-4 font-bold text-gray-800">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-accent/10 text-accent font-black text-xs flex items-center justify-center">
                            {inq.fullName?.[0] || 'U'}
                          </div>
                          <div>
                            <div>{inq.fullName}</div>
                            {inq.phone && <div className="text-[11px] text-gray-400 font-normal">{inq.phone}</div>}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 max-w-xs">
                        <div className="font-bold text-gray-800 truncate">{inq.subject || 'Umumiy murojaat'}</div>
                        <div className="text-xs text-gray-500 line-clamp-1">{inq.message}</div>
                      </td>
                      <td className="py-4 px-4 text-xs">
                        {inq.email ? (
                          <a href={`mailto:${inq.email}`} className="text-sky-600 hover:underline block truncate max-w-[150px]">
                            {inq.email}
                          </a>
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-xs text-gray-400 whitespace-nowrap">
                        {inq.createdAt ? new Date(inq.createdAt).toLocaleDateString('uz-UZ') : '—'}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${badge.bg}`}>
                          <span className={`w-2 h-2 rounded-full ${badge.dot}`}></span>
                          {badge.label}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openModal(inq)}
                            className="p-2 bg-gray-100 hover:bg-accent hover:text-white rounded-xl text-gray-600 transition-colors"
                            title="Batafsil ko'rish"
                          >
                            <Eye size={15} />
                          </button>
                          <button
                            onClick={() => handleDelete(inq.id)}
                            disabled={deletingId === inq.id}
                            className="p-2 bg-gray-100 hover:bg-red-500 hover:text-white rounded-xl text-gray-600 transition-colors"
                            title="O'chirish"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details / Reply Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 px-8 py-5 flex items-center justify-between rounded-t-3xl z-10">
              <div>
                <h2 className="text-xl font-black text-gray-800">Murojaat tafsilotlari</h2>
                <p className="text-xs text-gray-400">ID: #{selectedInquiry.id} • {new Date(selectedInquiry.createdAt).toLocaleString('uz-UZ')}</p>
              </div>
              <button onClick={() => setSelectedInquiry(null)} className="p-2 rounded-xl hover:bg-gray-100 text-gray-400">
                <X size={20} />
              </button>
            </div>

            <div className="p-8 space-y-6">
              {/* Sender Details */}
              <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-gray-400 font-bold block mb-1">Yuboruvchi:</span>
                  <span className="font-bold text-gray-800 text-sm">{selectedInquiry.fullName}</span>
                </div>
                <div>
                  <span className="text-gray-400 font-bold block mb-1">Email:</span>
                  {selectedInquiry.email ? (
                    <a href={`mailto:${selectedInquiry.email}`} className="text-sky-600 font-bold hover:underline">
                      {selectedInquiry.email}
                    </a>
                  ) : <span className="text-gray-400">Kiritilmagan</span>}
                </div>
                <div>
                  <span className="text-gray-400 font-bold block mb-1">Telefon:</span>
                  {selectedInquiry.phone ? (
                    <a href={`tel:${selectedInquiry.phone}`} className="text-accent font-bold hover:underline">
                      {selectedInquiry.phone}
                    </a>
                  ) : <span className="text-gray-400">Kiritilmagan</span>}
                </div>
              </div>

              {/* Subject & Message Content */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Mavzu</span>
                <div className="font-black text-gray-800 text-base">{selectedInquiry.subject || 'Umumiy murojaat'}</div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Xabar matni</span>
                <div className="bg-amber-50/40 p-5 rounded-2xl border border-amber-100 text-gray-800 text-sm leading-relaxed whitespace-pre-wrap font-medium">
                  {selectedInquiry.message}
                </div>
              </div>

              {/* Admin Note / Status changer */}
              <div className="space-y-3 pt-4 border-t border-gray-100">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                  Admin izohi yoki javob qaydlari
                </label>
                <textarea
                  rows={3}
                  value={adminNote}
                  onChange={e => setAdminNote(e.target.value)}
                  placeholder="Masalan: Telefon orqali bog'lanib, ma'lumot berildi..."
                  className="w-full p-4 border-2 border-gray-100 rounded-2xl text-xs font-medium focus:border-accent focus:outline-none resize-none"
                />
              </div>

              {/* Status Update Buttons */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Holatni belgilash</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'YANGI', label: '🔔 Yangi', color: 'border-amber-400 bg-amber-50 text-amber-800' },
                    { id: 'JARAYONDA', label: '⏳ Jarayonda', color: 'border-blue-400 bg-blue-50 text-blue-800' },
                    { id: 'BAJARILDI', label: '✅ Bajarildi', color: 'border-emerald-400 bg-emerald-50 text-emerald-800' },
                  ].map(st => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => handleUpdateStatus(selectedInquiry.id, st.id)}
                      disabled={updating}
                      className={`py-3 px-3 rounded-2xl border-2 font-bold text-xs transition-all ${
                        selectedInquiry.status === st.id
                          ? `${st.color} shadow-sm ring-2 ring-offset-1 ring-accent`
                          : 'border-gray-100 text-gray-500 hover:border-gray-200 bg-gray-50'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 pt-2">
                {selectedInquiry.email && (
                  <a
                    href={`mailto:${selectedInquiry.email}?subject=RE: ${encodeURIComponent(selectedInquiry.subject || 'Murojaat bo\'yicha')}`}
                    className="flex-1 py-3 bg-sky-600 text-white rounded-2xl text-xs font-bold hover:bg-sky-700 flex items-center justify-center gap-2 transition-all shadow-md shadow-sky-600/20"
                  >
                    <Mail size={15} /> Email orqali javob berish
                  </a>
                )}
                {selectedInquiry.phone && (
                  <a
                    href={`tel:${selectedInquiry.phone}`}
                    className="flex-1 py-3 bg-accent text-white rounded-2xl text-xs font-bold hover:bg-accent-dark flex items-center justify-center gap-2 transition-all shadow-md shadow-accent/20"
                  >
                    <Phone size={15} /> Qo'ng'iroq qilish
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
