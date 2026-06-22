import { useState, useEffect } from 'react';
import api from '../../api/client';
import { mediaUrl } from '../../lib/url';
import { Plus, Trash2, Calendar, FileText, Upload, Download, School, Info, User, Layers } from 'lucide-react';

const cardStyle = {
  background: '#1e293b',
  border: '1px solid #334155',
  borderRadius: '24px',
};

const inputStyle = {
  width: '100%',
  background: '#0f172a',
  border: '1px solid #334155',
  borderRadius: '14px',
  padding: '12px 16px',
  color: 'white',
  fontSize: 14,
  outline: 'none',
  transition: 'border-color 0.2s',
};

const labelStyle = { color: '#94a3b8', fontSize: 13, fontWeight: 600, marginBottom: 6, display: 'block' };

export default function AdminSchedulePage() {
  const [schedules, setSchedules] = useState([]);
  const [groupFiles, setGroupFiles] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Toggle between Individual student and Group schedule
  const [scheduleTarget, setScheduleTarget] = useState('GROUP'); // 'GROUP' or 'STUDENT'
  
  const [form, setForm] = useState({
    studentId: '',
    groupName: '',
    subjectId: '',
    dayOfWeek: 'Dushanba',
    timeStart: '09:00',
    timeEnd: '10:30',
    classroom: '',
    teacher: ''
  });

  const [uploadGroupName, setUploadGroupName] = useState('');
  const [uploadFileUrl, setUploadFileUrl] = useState('');

  // Generate group names dynamically: 1/25..9/25, 1/26..9/26, 1/27..9/27...
  const currentYear = new Date().getFullYear() % 100; // e.g. 25
  const years = [currentYear - 1, currentYear, currentYear + 1].filter(y => y > 0);
  const defaultGroups = [];
  for (const yr of years) {
    for (let i = 1; i <= 9; i++) {
      defaultGroups.push(`${i}/${yr}`);
    }
  }
  const studentGroups = Array.from(new Set(students.map(s => s.groupName).filter(Boolean)));
  const allGroups = Array.from(new Set([...defaultGroups, ...studentGroups])).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  const fetchData = () => {
    setLoading(true);
    Promise.all([
      api.get('/admin/schedules'),
      api.get('/admin/students'),
      api.get('/admin/subjects'),
      api.get('/admin/group-schedules')
    ]).then(([sch, stu, sub, files]) => {
      setSchedules(sch.data);
      setStudents(stu.data);
      setSubjects(sub.data);
      setGroupFiles(files.data);
    }).catch(console.error).finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (scheduleTarget === 'STUDENT' && !form.studentId) return alert("Talabani tanlang!");
    if (scheduleTarget === 'GROUP' && !form.groupName) return alert("Guruhni tanlang yoki kiriting!");
    if (!form.subjectId) return alert("Fanni tanlang!");
    
    const selectedSubject = subjects.find(s => s.id === parseInt(form.subjectId));
    
    try {
      const payload = {
        student: scheduleTarget === 'STUDENT' ? { id: parseInt(form.studentId) } : null,
        groupName: scheduleTarget === 'GROUP' ? form.groupName : null,
        subject: { id: parseInt(form.subjectId) },
        dayOfWeek: form.dayOfWeek,
        timeStart: form.timeStart,
        timeEnd: form.timeEnd,
        classroom: form.classroom,
        teacher: form.teacher || selectedSubject?.teacher || ''
      };

      await api.post('/admin/schedules', payload);
      fetchData();
      setForm({
        ...form,
        classroom: '',
        teacher: ''
      });
    } catch {
      alert("Jadval qo'shishda xatolik yuz berdi");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Ushbu dars jadvalini o'chirasizmi?")) return;
    try {
      await api.delete(`/admin/schedules/${id}`);
      fetchData();
    } catch {
      alert("O'chirishda xatolik");
    }
  };

  const handleSaveScheduleUrl = async (e) => {
    e.preventDefault();
    if (!uploadGroupName) return alert("Guruhni tanlang!");
    if (!uploadFileUrl.trim()) return alert("URL kiriting!");
    try {
      await api.post('/admin/group-schedules', {
        groupName: uploadGroupName,
        fileUrl: uploadFileUrl.trim()
      });
      alert("Jadval URL muvaffaqiyatli saqlandi!");
      setUploadFileUrl('');
      fetchData();
    } catch {
      alert("Saqlashda xatolik yuz berdi");
    }
  };

  const handleDeleteFile = async (id) => {
    if (!window.confirm("Ushbu jadval faylini o'chirasizmi?")) return;
    try {
      await api.delete(`/admin/group-schedules/${id}`);
      fetchData();
    } catch {
      alert("O'chirishda xatolik");
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 py-6 text-slate-100">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center text-slate-900 shadow-lg shadow-amber-500/20 animate-pulse">
            <Calendar size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white">Dars Jadvali Boshqaruvi</h1>
            <p className="text-slate-400 text-sm font-medium">Guruhlar yoki talabalar uchun dars jadvallarini boshqarish hamda PDF/Excel yuklash</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Columns - Forms */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Form: Add Schedule */}
          <div style={{ ...cardStyle, padding: 28 }} className="shadow-2xl">
            <h2 className="text-lg font-extrabold text-white mb-6 flex items-center gap-2 border-b border-slate-700 pb-4">
              <Plus size={18} className="text-amber-400" /> Dars qo'shish
            </h2>
            
            {/* Target Selector */}
            <div className="flex gap-2 p-1 bg-slate-900 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => setScheduleTarget('GROUP')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                  scheduleTarget === 'GROUP' ? 'bg-amber-400 text-slate-900' : 'text-slate-400 hover:text-white'
                }`}
              >
                Guruh uchun
              </button>
              <button
                type="button"
                onClick={() => setScheduleTarget('STUDENT')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                  scheduleTarget === 'STUDENT' ? 'bg-amber-400 text-slate-900' : 'text-slate-400 hover:text-white'
                }`}
              >
                Talaba uchun
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              {scheduleTarget === 'STUDENT' ? (
                <div>
                  <label style={labelStyle}>Talaba *</label>
                  <select style={inputStyle} value={form.studentId} onChange={e => setForm({...form, studentId: e.target.value})}>
                    <option value="">Tanlang...</option>
                    {students.map(s => <option key={s.id} value={s.id}>{s.user?.fullName} ({s.groupName})</option>)}
                  </select>
                </div>
              ) : (
                <div>
                  <label style={labelStyle}>Guruh *</label>
                  <div className="relative">
                    <select
                      style={inputStyle}
                      value={form.groupName}
                      onChange={e => setForm({...form, groupName: e.target.value})}
                    >
                      <option value="">Tanlang...</option>
                      {allGroups.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                    <input
                      type="text"
                      placeholder="Yoki yangi guruh yozing..."
                      className="mt-2"
                      style={inputStyle}
                      value={form.groupName}
                      onChange={e => setForm({...form, groupName: e.target.value})}
                    />
                  </div>
                </div>
              )}

              <div>
                <label style={labelStyle}>Fan *</label>
                <select style={inputStyle} value={form.subjectId} onChange={e => setForm({...form, subjectId: e.target.value})}>
                  <option value="">Tanlang...</option>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.name} ({s.teacher})</option>)}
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

              <div className="grid grid-cols-2 gap-4">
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
                <input style={inputStyle} placeholder="Masalan: 205-xona" value={form.classroom} onChange={e => setForm({...form, classroom: e.target.value})} />
              </div>

              <div>
                <label style={labelStyle}>O'qituvchi ismi (ixtiyoriy)</label>
                <input style={inputStyle} placeholder="Bo'sh qolsa, fanning o'qituvchisi olinadi" value={form.teacher} onChange={e => setForm({...form, teacher: e.target.value})} />
              </div>

              <button type="submit" className="w-full py-4 rounded-xl text-sm font-black text-slate-900 mt-4 transition-all hover:bg-amber-300 active:scale-95 shadow-xl shadow-amber-500/10"
                style={{ background: '#fbbf24' }}>
                Jadvalga qo'shish
              </button>
            </form>
          </div>

          {/* Form: Save Schedule File URL */}
          <div style={{ ...cardStyle, padding: 28 }} className="shadow-2xl bg-slate-800/80 border border-slate-700">
            <h2 className="text-lg font-extrabold text-white mb-6 flex items-center gap-2 border-b border-slate-700 pb-4">
              <Upload size={18} className="text-amber-400" /> Jadval URL qo'shish
            </h2>
            <p className="text-slate-400 text-xs mb-4">
              Cloudinary, Google Drive, Yandex Disk yoki boshqa xizmatdan jadval faylining URL manzilini kiriting.
            </p>
            <form onSubmit={handleSaveScheduleUrl} className="space-y-4">
              <div>
                <label style={labelStyle}>Guruh tanlang *</label>
                <select
                  style={inputStyle}
                  value={uploadGroupName}
                  onChange={e => setUploadGroupName(e.target.value)}
                >
                  <option value="">Tanlang...</option>
                  {allGroups.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Fayl URL manzili *</label>
                <input
                  type="url"
                  style={inputStyle}
                  placeholder="https://drive.google.com/... yoki Cloudinary URL"
                  value={uploadFileUrl}
                  onChange={e => setUploadFileUrl(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-900 rounded-xl text-xs font-black transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <Upload size={14} /> URL Saqlash
              </button>
            </form>
          </div>

        </div>

        {/* Right Columns - Tables / Lists */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Section: Uploaded Schedule Files */}
          <div style={cardStyle} className="p-8 shadow-xl">
            <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <FileText size={18} className="text-amber-400" /> Yuklangan jadval fayllari ({groupFiles.length} ta)
            </h2>
            {groupFiles.length === 0 ? (
              <p className="text-slate-500 text-sm">Hozircha guruhlar uchun jadval fayli yuklanmagan.</p>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {groupFiles.map(file => (
                  <div key={file.id} className="p-4 bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-between hover:border-slate-700 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-400/10 text-amber-400 rounded-xl flex items-center justify-center">
                        <School size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">{file.groupName} guruhi</h4>
                        <a
                          href={mediaUrl(file.fileUrl)}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[10px] text-amber-400 hover:underline flex items-center gap-1 mt-0.5"
                        >
                          <Download size={10} /> Yuklab olish
                        </a>

                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteFile(file.id)}
                      className="p-2 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                      title="O'chirish"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section: Dars Jadvali Ro'yxati */}
          <div style={cardStyle} className="p-8 shadow-xl">
            <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <Layers size={18} className="text-amber-400" /> Barcha darslar ({schedules.length} ta)
            </h2>

            {loading ? (
              <div className="space-y-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-16 bg-slate-900 rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : schedules.length === 0 ? (
              <div className="text-center py-16">
                <FileText size={48} className="text-slate-600 mx-auto mb-4" />
                <p className="text-slate-500 font-bold">Hech qanday jadval kiritilmagan</p>
                <p className="text-xs text-slate-600 mt-1">Chap tarafdagi formadan dars soatlarini kiritishingiz mumkin.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {schedules.map(sch => (
                  <div key={sch.id} className="p-5 bg-slate-900 rounded-2xl border border-slate-800/50 hover:border-slate-700 flex items-center justify-between transition-all group">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-white text-base">
                          {sch.subject?.name || 'Noma\'lum fan'}
                        </h3>
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-400 text-slate-900 rounded-md">
                          {sch.dayOfWeek}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-800 text-slate-300 rounded-md">
                          {sch.timeStart} - {sch.timeEnd}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-4 text-xs text-slate-400 flex-wrap">
                        {sch.groupName ? (
                          <span className="flex items-center gap-1 text-amber-400 font-bold">
                            <School size={12} /> Guruh: {sch.groupName}
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-blue-400 font-bold">
                            <User size={12} /> {sch.student?.user?.fullName} ({sch.student?.groupName})
                          </span>
                        )}
                        <span>| &nbsp; 🚪 Xona: {sch.classroom || 'Aniqlanmagan'}</span>
                        {sch.teacher && (
                          <span>| &nbsp; 👤 O'qituvchi: {sch.teacher}</span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => handleDelete(sch.id)}
                      className="p-3 bg-red-950/20 text-red-400 hover:bg-red-500 hover:text-white rounded-xl border border-red-900/30 transition-all opacity-80 group-hover:opacity-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
