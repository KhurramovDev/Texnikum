import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight, Search, Phone, Mail, BookOpen,
  Clock, Award, X, Users, GraduationCap, Briefcase
} from 'lucide-react';
import api from '../../api/client';
import { mediaUrl } from '../../lib/url';

// ─── Detail Modal ──────────────────────────────────────────────
function TeacherModal({ teacher, onClose }) {
  if (!teacher) return null;
  const photoSrc = teacher.photoUrl ? mediaUrl(teacher.photoUrl) : null;
  const initials = teacher.fullName?.split(' ').slice(0, 2).map(n => n[0]).join('') || '?';

  const catStyle = (cat) => {
    if (!cat) return 'bg-gray-100 text-gray-500';
    if (cat.includes('Oliy'))     return 'bg-amber-50 text-amber-700 border border-amber-200';
    if (cat.includes('Birinchi')) return 'bg-blue-50 text-blue-700 border border-blue-200';
    if (cat.includes('Ikkinchi')) return 'bg-green-50 text-green-700 border border-green-200';
    return 'bg-gray-100 text-gray-500';
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden relative"
        onClick={e => e.stopPropagation()}
      >
        {/* Top gradient section */}
        <div className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-blue-900 pt-12 pb-20 flex flex-col items-center overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-accent/20 rounded-full -mr-24 -mt-24 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-400/20 rounded-full -ml-16 blur-2xl" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all"
          >
            <X size={18} />
          </button>

          {/* Avatar */}
          <div className="relative z-10">
            {photoSrc ? (
              <img
                src={photoSrc}
                alt={teacher.fullName}
                className="w-32 h-32 rounded-full object-cover border-4 border-white/40 shadow-2xl"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent to-amber-300 flex items-center justify-center text-white text-4xl font-black border-4 border-white/40 shadow-2xl">
                {initials}
              </div>
            )}
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-400 rounded-full border-3 border-white shadow-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full" />
            </div>
          </div>
        </div>

        {/* White floating card */}
        <div className="relative -mt-12 mx-6 bg-white rounded-3xl shadow-xl px-6 pt-5 pb-4 text-center">
          <h2 className="text-xl font-black text-gray-800 leading-tight">{teacher.fullName}</h2>
          <p className="text-accent-dark font-bold text-sm mt-1">{teacher.position}</p>
          {teacher.category && (
            <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full mt-2 ${catStyle(teacher.category)}`}>
              {teacher.category}
            </span>
          )}
        </div>

        {/* Details */}
        <div className="px-6 py-5 space-y-3">
          {teacher.subject && (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl">
              <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <BookOpen size={16} className="text-accent" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Fan</p>
                <p className="text-sm font-bold text-gray-700">{teacher.subject}</p>
              </div>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            {teacher.experience && (
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl">
                <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Clock size={16} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Tajriba</p>
                  <p className="text-sm font-bold text-gray-700">{teacher.experience}</p>
                </div>
              </div>
            )}
            {teacher.education && (
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl">
                <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={16} className="text-green-500" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Ma'lumot</p>
                  <p className="text-sm font-bold text-gray-700">{teacher.education}</p>
                </div>
              </div>
            )}
          </div>

          {teacher.bio && (
            <div className="p-3 bg-primary-900/5 rounded-2xl">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Haqida</p>
              <p className="text-sm text-gray-600 leading-relaxed">{teacher.bio}</p>
            </div>
          )}

          {(teacher.phone || teacher.email) && (
            <div className="flex gap-3 pt-1">
              {teacher.phone && (
                <a href={`tel:${teacher.phone}`}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-primary-900 text-white text-sm font-bold hover:bg-primary-800 transition-all shadow-lg shadow-primary-900/20">
                  <Phone size={16} /> Qo'ng'iroq
                </a>
              )}
              {teacher.email && (
                <a href={`mailto:${teacher.email}`}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-accent text-white text-sm font-bold hover:bg-accent-dark transition-all shadow-lg shadow-accent/20">
                  <Mail size={16} /> Email
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Teacher Card ──────────────────────────────────────────────
function TeacherCard({ teacher, onClick }) {
  const photoSrc = teacher.photoUrl ? mediaUrl(teacher.photoUrl) : null;
  const initials = teacher.fullName?.split(' ').slice(0, 2).map(n => n[0]).join('') || '?';

  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-3xl overflow-hidden shadow-sm border-2 border-transparent hover:border-accent/30 hover:shadow-2xl transition-all duration-300 cursor-pointer"
    >
      {/* Card header */}
      <div className="bg-gradient-to-br from-primary-900 to-primary-800 pt-8 pb-14 flex flex-col items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-accent/15 rounded-full -mr-12 -mt-12 blur-xl" />
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-blue-400/15 rounded-full -ml-8 blur-xl" />
        <div className="relative z-10">
          {photoSrc ? (
            <img
              src={photoSrc}
              alt={teacher.fullName}
              className="w-24 h-24 rounded-full object-cover border-4 border-white/30 shadow-2xl group-hover:border-accent/60 group-hover:scale-105 transition-all duration-300"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent to-amber-300 flex items-center justify-center text-white text-2xl font-black border-4 border-white/30 shadow-2xl group-hover:scale-105 transition-all duration-300">
              {initials}
            </div>
          )}
          <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-green-400 rounded-full border-2 border-white shadow" />
        </div>
      </div>

      {/* Floating name card */}
      <div className="relative -mt-8 mx-4 bg-white rounded-2xl shadow-lg px-4 py-3 text-center">
        <h3 className="font-black text-gray-800 text-sm leading-tight">{teacher.fullName}</h3>
        <p className="text-accent-dark text-[11px] font-bold mt-0.5 truncate">{teacher.position}</p>
      </div>

      {/* Info */}
      <div className="px-5 py-4 space-y-2">
        {teacher.subject && (
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <BookOpen size={12} className="text-accent flex-shrink-0" />
            <span className="truncate">{teacher.subject}</span>
          </div>
        )}
        {teacher.experience && (
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Clock size={12} className="text-blue-400 flex-shrink-0" />
            <span>{teacher.experience} tajriba</span>
          </div>
        )}
      </div>

      {/* Batafsil button */}
      <div className="px-5 pb-5">
        <button className="w-full py-3 rounded-2xl bg-primary-900/5 group-hover:bg-primary-900 text-primary-900 group-hover:text-white text-xs font-black tracking-wide transition-all duration-300 flex items-center justify-center gap-1.5">
          Batafsil <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────
export default function TeachersPage() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('Barchasi');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api.get('/teachers').then(r => setTeachers(r.data)).finally(() => setLoading(false));
  }, []);

  // ESC to close modal
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const subjects = ['Barchasi', ...new Set(teachers.map(t => t.subject).filter(Boolean))];

  const filtered = teachers.filter(t => {
    const q = search.toLowerCase();
    const matchSearch =
      t.fullName?.toLowerCase().includes(q) ||
      t.subject?.toLowerCase().includes(q) ||
      t.position?.toLowerCase().includes(q);
    const matchFilter = activeFilter === 'Barchasi' || t.subject === activeFilter;
    return matchSearch && matchFilter;
  });

  const totalOliy = teachers.filter(t => t.category?.includes('Oliy')).length;

  return (
    <div className="bg-white min-h-screen">
      {/* Modal */}
      {selected && <TeacherModal teacher={selected} onClose={() => setSelected(null)} />}

      {/* Hero */}
      <section className="relative bg-primary-900 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full -mr-48 -mt-48 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400 rounded-full -ml-32 -mb-32 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-300 mb-6">
            <Link to="/" className="hover:text-white transition-colors">Bosh sahifa</Link>
            <ChevronRight size={14} />
            <span className="text-white font-medium">O'qituvchilar</span>
          </nav>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
              Bizning <span className="text-accent">Pedagoglar</span>
            </h1>
            <p className="text-blue-100 text-lg leading-relaxed mb-10">
              Sho'rchi 3-son Texnikumining malakali va tajribali o'qituvchilar jamoasi
            </p>
            <div className="flex justify-center gap-10 flex-wrap">
              {[
                { val: `${teachers.length}+`, label: "Pedagog", icon: Users },
                { val: '25+', label: "Yillik tajriba", icon: Clock },
                { val: `${totalOliy}+`, label: "Oliy toifali", icon: Award },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <p className="text-3xl md:text-4xl font-black text-accent">{s.val}</p>
                  <p className="text-blue-200 text-xs uppercase tracking-wider font-bold mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="bg-gray-50 py-6 border-b border-gray-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="relative max-w-xl mx-auto">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Ism, fan yoki lavozim bo'yicha qidirish..."
              className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-gray-200 rounded-2xl text-sm focus:border-accent focus:outline-none shadow-sm" />
          </div>
          <div className="flex gap-2 flex-wrap justify-center">
            {subjects.slice(0, 9).map(s => (
              <button key={s} onClick={() => setActiveFilter(s)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeFilter === s
                    ? 'bg-primary-900 text-white shadow-md'
                    : 'bg-white text-gray-500 border border-gray-200 hover:border-primary-900/40 hover:text-primary-900'
                }`}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm animate-pulse">
                <div className="bg-gray-200 h-32" />
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-gray-200 rounded w-3/4 mx-auto" />
                  <div className="h-2 bg-gray-100 rounded w-1/2 mx-auto" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <GraduationCap size={64} className="mx-auto text-gray-200 mb-4" />
            <p className="text-gray-400 font-bold text-xl">Topilmadi</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-400 font-medium mb-6">
              {filtered.length} ta o'qituvchi topildi
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 sm:gap-5">
              {filtered.map((t) => (
                <TeacherCard key={t.id} teacher={t} onClick={() => setSelected(t)} />
              ))}
            </div>
          </>
        )}
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-primary-900 rounded-[2.5rem] p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-72 h-72 bg-accent/10 rounded-full -mr-36 -mt-36 blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-2xl md:text-4xl font-black mb-4">Bizga qo'shiling!</h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto">
              Texnikumimizda o'qib, ana shu ajoyib o'qituvchilar qo'lida bilim oling
            </p>
            <Link to="/admission"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-2xl font-black transition-all shadow-xl shadow-accent/20 active:scale-95">
              Qabulga ariza berish <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
