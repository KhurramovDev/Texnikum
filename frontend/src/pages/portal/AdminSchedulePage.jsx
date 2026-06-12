import { useState, useEffect } from 'react';
import api from '../../api/client';
import { Plus, Trash2, Calendar, FileText } from 'lucide-react';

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

export default function AdminSchedulePage() {
  const [schedules, setSchedules] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [form, setForm] = useState({
    studentId: '', subjectId: '', dayOfWeek: 'Dushanba',
    timeStart: '09:00', timeEnd: '10:30', classroom: ''
  });

  const fetchData = () => {
    setLoading(true);
    Promise.all([
      api.get('/admin/schedules'),
      api.get('/admin/students'),
      api.get('/admin/subjects')
    ]).then(([sch, stu, sub]) => {
      setSchedules(sch.data);
      setStudents(stu.data);
      setSubjects(sub.data);
    }).catch(console.error).finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.studentId || !form.subjectId) return alert("Talaba va fanni tanlang!");
    
    try {
      await api.post('/admin/schedules', {
        student: { id: form.studentId },
        subject: { id: form.subjectId },
        dayOfWeek: form.dayOfWeek,
        timeStart: form.timeStart,
        timeEnd: form.timeEnd,
        classroom: form.classroom
      });
      fetchData();
      setForm({ ...form, classroom: '' });
    } catch {
      alert("Xatolik");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/schedules/${id}`);
      fetchData();
    } catch {
      alert("Xatolik");
    }
  };

  return (
    <div style={{ maxWidth: 1000 }}>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Calendar size={20} style={{ color: '#fbbf24' }} />
          <h1 className="text-xl font-bold text-white">Dars Jadvali Boshqaruvi</h1>
        </div>
        <p style={{ color: '#94a3b8', fontSize: 13 }}>Talabalarga individual yoki guruhli dars qo'shing</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 relative items-start">
        {/* Form (Left side) */}
        <div style={{ ...cardStyle, padding: 24 }} className="md:col-span-1 sticky top-24">
          <h2 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <Plus size={16} style={{ color: '#fbbf24' }} /> Yangi Jadval Qo'shish
          </h2>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label style={labelStyle}>Talaba *</label>
              <select style={inputStyle} value={form.studentId} onChange={e => setForm({...form, studentId: e.target.value})}>
                <option value="">Tanlang...</option>
                {students.map(s => <option key={s.id} value={s.id}>{s.user?.fullName} ({s.groupName})</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Fan *</label>
              <select style={inputStyle} value={form.subjectId} onChange={e => setForm({...form, subjectId: e.target.value})}>
                <option value="">Tanlang...</option>
                {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Hafta kuni</label>
              <select style={inputStyle} value={form.dayOfWeek} onChange={e => setForm({...form, dayOfWeek: e.target.value})}>
                {['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'].map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label style={labelStyle}>Boshlanishi</label>
                <input type="time" style={inputStyle} value={form.timeStart} onChange={e => setForm({...form, timeStart: e.target.value})} />
              </div>
              <div>
                <label style={labelStyle}>Tugashi</label>
                <input type="time" style={inputStyle} value={form.timeEnd} onChange={e => setForm({...form, timeEnd: e.target.value})} />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Xona</label>
              <input style={inputStyle} placeholder="101-xona" value={form.classroom} onChange={e => setForm({...form, classroom: e.target.value})} />
            </div>
            <button type="submit" className="w-full py-2.5 rounded-xl text-sm font-bold text-gray-900 mt-2 transition-all hover:opacity-90"
              style={{ background: '#fbbf24' }}>
              Qo'shish
            </button>
          </form>
        </div>

        {/* List (Right side) */}
        <div className="md:col-span-2">
          {loading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
               <div key={i} style={{ ...cardStyle, height: 80 }} className="animate-pulse" />
              ))}
            </div>
          ) : schedules.length === 0 ? (
            <div style={{ ...cardStyle, padding: 48, textAlign: 'center' }}>
              <FileText size={40} style={{ color: '#334155', margin: '0 auto 12px' }} />
              <p style={{ color: '#64748b' }}>Hali jadval kiritilmagan</p>
            </div>
          ) : (
            <div className="space-y-3">
              {schedules.map(sch => (
                <div key={sch.id} style={{ ...cardStyle, padding: '16px 20px' }} className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1">
                      {sch.subject?.name || 'Noma\'lum fan'}
                      <span className="text-xs font-normal ml-2 px-2 py-0.5 rounded-lg" style={{ background: '#3b2f1c', color: '#fbbf24' }}>
                        {sch.dayOfWeek} · {sch.timeStart}-{sch.timeEnd}
                      </span>
                    </h3>
                    <p className="text-xs" style={{ color: '#94a3b8' }}>
                      👤 {sch.student?.user?.fullName} ({sch.student?.groupName}) &nbsp; | &nbsp; 🚪 {sch.classroom || 'Xona yo\'q'}
                    </p>
                  </div>
                  <button onClick={() => handleDelete(sch.id)} className="p-2 rounded-lg transition-colors border"
                    style={{ background: '#3b0a0a', color: '#f87171', borderColor: '#450a0a' }}>
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
