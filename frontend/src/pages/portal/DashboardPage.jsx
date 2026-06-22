import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Calendar, BookOpen, Bell, ArrowRight, Clock,
  CheckCircle, Star, TrendingUp, LayoutDashboard,
  User, Award, FileText
} from 'lucide-react';

const todaySchedule = [
  { time: '08:00 – 09:30', subject: 'Matematika', room: '205-xona', teacher: 'Rahimov A.R.', type: 'Ma\'ruza' },
  { time: '09:45 – 11:15', subject: 'Python dasturlash', room: '101-lab', teacher: 'Toshqo\'lov B.S.', type: 'Amaliyot' },
  { time: '12:00 – 13:30', subject: 'Ingliz tili', room: '310-xona', teacher: 'Yusupova M.I.', type: 'Seminar' },
  { time: '13:45 – 15:15', subject: 'Fizika', room: '204-xona', teacher: 'Qodirov N.X.', type: 'Ma\'ruza' },
];

const announcements = [
  { id: 1, title: "Yakuniy imtihon jadvali tasdiqlandi", date: "2024-05-28", urgent: true, category: "Imtihon" },
  { id: 2, title: "Talabalar kengashi yig'ilishi", date: "2024-05-25", urgent: false, category: "Tadbir" },
  { id: 3, title: "Sport musobaqasiga ro'yxatdan o'tish", date: "2024-05-20", urgent: false, category: "Sport" },
];

const stats = [
  { label: "O'rtacha baho", value: "4.8", icon: Star, color: "text-amber-500 bg-amber-50" },
  { label: "Davomat", value: "96%", icon: TrendingUp, color: "text-green-500 bg-green-50" },
  { label: "Fanlar", value: "8 ta", icon: BookOpen, color: "text-blue-500 bg-blue-50" },
  { label: "Kreditlar", value: "24", icon: Award, color: "text-purple-500 bg-purple-50" },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const now = new Date();
  const hours = now.getHours();
  const greeting = hours < 6 ? 'Xayrli tun' : hours < 12 ? 'Xayrli tong' : hours < 18 ? 'Xayrli kun' : 'Xayrli kech';

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome Header */}
      <div className="relative bg-primary-900 rounded-[2.5rem] p-8 md:p-12 text-white overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full -ml-24 -mb-24 blur-2xl"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-3xl bg-white/10 backdrop-blur-md flex items-center justify-center text-3xl border border-white/20 shadow-inner">
              {user?.fullName?.charAt(0) || 'T'}
            </div>
            <div>
              <p className="text-blue-200 font-medium mb-1 flex items-center gap-2">
                <Clock size={14} /> {greeting}, talaba
              </p>
              <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight">
                {user?.fullName || 'Foydalanuvchi'}
              </h1>
              <p className="text-blue-200/70 text-sm mt-1 font-medium">
                {now.toLocaleDateString('uz-UZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link to="/portal/profile" className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-2xl font-bold transition-all backdrop-blur-sm text-sm flex items-center gap-2">
              <User size={18} /> Profil
            </Link>
            <Link to="/portal/schedule" className="bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-accent/20 text-sm flex items-center gap-2">
              <Calendar size={18} /> Dars jadvali
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${stat.color}`}>
              <stat.icon size={22} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-xl font-black text-primary-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Today's Schedule */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 h-full">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-primary-900 flex items-center gap-3">
                  <LayoutDashboard className="text-accent" /> Bugungi darslar
                </h2>
                <p className="text-gray-400 text-sm mt-1">Sizning kundalik o'quv rejangiz</p>
              </div>
              <Link to="/portal/schedule" className="bg-gray-50 hover:bg-gray-100 text-gray-500 px-5 py-2 rounded-xl text-xs font-bold transition-all">
                Haftalik jadval
              </Link>
            </div>

            <div className="space-y-4">
              {todaySchedule.map((s, i) => {
                const [start] = s.time.split(' – ');
                const [h, m] = start.split(':').map(Number);
                const isNow = now.getHours() === h || (now.getHours() === h && now.getMinutes() >= m);

                return (
                  <div key={i} className={`group flex flex-col md:flex-row md:items-center gap-4 p-5 rounded-3xl transition-all border ${
                    isNow && now.getHours() === h
                    ? 'bg-primary-50 border-primary-100 shadow-inner'
                    : 'bg-white border-transparent hover:border-gray-100 hover:bg-gray-50/50'
                  }`}>
                    <div className="md:w-32 flex flex-col">
                      <span className="text-sm font-black text-primary-900">{s.time}</span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{s.type}</span>
                    </div>

                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 text-lg group-hover:text-primary-900 transition-colors">
                        {s.subject}
                      </h3>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs text-gray-500 flex items-center gap-1.5">
                          <User size={12} className="text-accent" /> {s.teacher}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center gap-1.5">
                          <MapPin size={12} className="text-accent" /> {s.room}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {isNow && now.getHours() === h ? (
                        <span className="px-4 py-1.5 bg-green-500 text-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-green-500/20">
                          Hozir darsda
                        </span>
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-300">
                          <CheckCircle size={20} />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar: Announcements & Tasks */}
        <div className="lg:col-span-4 space-y-8">
          {/* Announcements Card */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-primary-900 flex items-center gap-2">
                <Bell size={20} className="text-accent" /> E'lonlar
              </h2>
              <span className="w-6 h-6 bg-accent/10 text-accent-dark rounded-full flex items-center justify-center text-[10px] font-bold">
                {announcements.length}
              </span>
            </div>

            <div className="space-y-4">
              {announcements.map(a => (
                <div key={a.id} className="relative p-4 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-gray-100 group">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-accent-dark uppercase tracking-widest px-2 py-0.5 bg-accent/10 rounded-md">
                      {a.category}
                    </span>
                    <span className="text-[10px] text-gray-400 font-medium">
                      {new Date(a.date).toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short' })}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-800 line-clamp-2 leading-snug group-hover:text-primary-900 transition-colors">
                    {a.title}
                  </h3>
                  {a.urgent && (
                    <div className="absolute -top-1 -right-1">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border-2 border-white"></span>
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <Link to="/portal/announcements" className="mt-6 block text-center py-4 bg-primary-50 hover:bg-primary-100 text-primary-900 rounded-2xl text-xs font-bold transition-all">
              Barcha e'lonlar
            </Link>
          </div>

          {/* Quick Info / Progress */}
          <div className="bg-gradient-to-br from-accent to-accent-dark rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <FileText size={20} /> O'quv progresingiz
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5 uppercase tracking-wider">
                  <span>Smester yakuni</span>
                  <span>75%</span>
                </div>
                <div className="h-2.5 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-[75%] rounded-full"></div>
                </div>
              </div>
              <p className="text-[10px] text-white/70 leading-relaxed font-medium">
                Imtihonlar boshlanishiga 15 kun qoldi. Tayyorgarlikni to'xtatmang!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Dummy MapPin component if not imported
function MapPin({ size, className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}
