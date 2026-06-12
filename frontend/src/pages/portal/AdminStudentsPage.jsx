import { useState, useEffect } from 'react';
import api from '../../api/client';
import { Users, Search, Trash2, AlertCircle } from 'lucide-react';

const cardStyle = {
  background: '#1e293b',
  border: '1px solid #334155',
  borderRadius: '16px',
  overflow: 'hidden',
};

export default function AdminStudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const fetchStudents = () => {
    setLoading(true);
    api.get('/admin/students')
      .then(res => setStudents(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/students/${id}`);
      setDeleteConfirm(null);
      fetchStudents();
    } catch {
      alert("O'chirishda xatolik");
    }
  };

  const filtered = students.filter(s => {
    const q = search.toLowerCase();
    return !q
      || s.user?.fullName?.toLowerCase().includes(q)
      || s.groupName?.toLowerCase().includes(q)
      || s.studentCode?.toLowerCase().includes(q);
  });

  return (
    <div style={{ maxWidth: 900 }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Users size={20} style={{ color: '#60a5fa' }} />
            <h1 className="text-xl font-bold text-white">Talabalar Ro'yxati</h1>
          </div>
          <p style={{ color: '#94a3b8', fontSize: 13 }}>
            Jami {students.length} nafar talaba ro'yxatda
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2"
          style={{ color: '#64748b' }} />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Ism, guruh yoki ID bo'yicha qidirish..."
          style={{
            width: '100%',
            background: '#1e293b',
            border: '1px solid #334155',
            borderRadius: '12px',
            padding: '11px 14px 11px 40px',
            color: 'white',
            fontSize: 14,
            outline: 'none',
          }}
        />
      </div>

      {/* Table */}
      {loading ? (
        <div style={cardStyle} className="p-6 space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="animate-pulse h-14 rounded-lg" style={{ background: '#334155' }} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ ...cardStyle, padding: 48, textAlign: 'center' }}>
          <Users size={36} style={{ color: '#334155', margin: '0 auto 12px' }} />
          <p style={{ color: '#64748b' }}>
            {search ? "Qidiruv bo'yicha talaba topilmadi" : "Talabalar ro'yxati bo'sh"}
          </p>
        </div>
      ) : (
        <div style={cardStyle}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #334155', background: '#0f172a' }}>
                  {['#', 'F.I.SH', 'Talaba ID', 'Guruh', "Kirish Yili", 'Email'].map(h => (
                    <th key={h} style={{
                      padding: '14px 16px', textAlign: 'left',
                      fontSize: 12, fontWeight: 700, color: '#64748b',
                      textTransform: 'uppercase', letterSpacing: '0.05em',
                    }}>{h}</th>
                  ))}
                  <th style={{ padding: '14px 16px', width: 60 }} />
                </tr>
              </thead>
              <tbody>
                {filtered.map((s, i) => (
                  <tr key={s.id}
                    style={{ borderBottom: i < filtered.length - 1 ? '1px solid #1e293b' : 'none' }}>
                    <td style={{ padding: '14px 16px', fontSize: 13, color: '#64748b' }}>
                      {i + 1}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold"
                          style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white' }}>
                          {s.user?.fullName?.charAt(0) || '?'}
                        </div>
                        <span className="text-sm font-semibold text-white">
                          {s.user?.fullName || "Noma'lum"}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span className="text-xs font-mono px-2 py-1 rounded-lg"
                        style={{ background: '#0f172a', color: '#818cf8' }}>
                        {s.studentCode || '-'}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', fontSize: 13, color: '#94a3b8', fontWeight: 600 }}>
                      {s.groupName || '-'}
                    </td>
                    <td style={{ padding: '14px 16px', fontSize: 13, color: '#64748b' }}>
                      {s.enrollmentYear || '-'}
                    </td>
                    <td style={{ padding: '14px 16px', fontSize: 13, color: '#64748b' }}>
                      {s.user?.email || '-'}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <button onClick={() => setDeleteConfirm(s.id)}
                        className="p-1.5 rounded-lg transition-all hover:opacity-80"
                        style={{ background: '#3b0a0a', color: '#f87171' }}>
                        <Trash2 size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ padding: '12px 16px', borderTop: '1px solid #334155', fontSize: 12, color: '#475569' }}>
            {filtered.length} / {students.length} talaba ko'rsatilmoqda
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.7)' }}>
          <div style={{
            background: '#1e293b', border: '1px solid #334155',
            borderRadius: 16, width: '100%', maxWidth: 380, padding: 28, textAlign: 'center'
          }}>
            <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: '#3b0a0a' }}>
              <AlertCircle size={28} style={{ color: '#f87171' }} />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Talabani o'chirish</h3>
            <p style={{ color: '#94a3b8', fontSize: 13 }} className="mb-5">
              Bu talaba tizimdan butunlay o'chiriladi.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold"
                style={{ background: '#334155', color: '#94a3b8' }}>Bekor</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ background: '#dc2626' }}>O'chirish</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
