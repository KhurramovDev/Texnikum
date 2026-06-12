import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Calendar, BookOpen, BarChart2, Bell, ArrowRight, Clock, CheckCircle } from 'lucide-react';

const todaySchedule = [
  { time: '08:00 – 09:30', subject: 'Matematika', room: '205-xona', teacher: 'Rahimov A.R.' },
  { time: '09:45 – 11:15', subject: 'Python dasturlash', room: '101-lab', teacher: 'Toshqo\'lov B.S.' },
  { time: '12:00 – 13:30', subject: 'Ingliz tili', room: '310-xona', teacher: 'Yusupova M.I.' },
  { time: '13:45 – 15:15', subject: 'Fizika', room: '204-xona', teacher: 'Qodirov N.X.' },
];

const announcements = [
  { id: 1, title: "Yakuniy imtihon jadvali tasdiqlandi", date: "2024-05-28", urgent: true },
  { id: 2, title: "Talabalar kengashi yig'ilishi", date: "2024-05-25", urgent: false },
  { id: 3, title: "Sport musobaqasiga ro'yxatdan o'tish", date: "2024-05-20", urgent: false },
];

const quickActions = [
  { label: "Dars jadvali", to: "/portal/schedule", icon: Calendar, color: "bg-blue-50 text-blue-700" },
  { label: "Fanlar", to: "/portal/subjects", icon: BookOpen, color: "bg-green-50 text-green-700" },
  { label: "E'lonlar", to: "/portal/announcements", icon: Bell, color: "bg-yellow-50 text-yellow-700" },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const now = new Date();
  const greeting = now.getHours() < 12 ? 'Xayrli tong' : now.getHours() < 17 ? 'Xayrli kun' : 'Xayrli kech';

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-primary-900 to-blue-700 rounded-2xl p-6 md:p-8 text-white">
        <p className="text-blue-200 text-sm mb-1">{greeting},</p>
        <h1 className="text-2xl md:text-3xl font-bold">{user?.fullName || 'Talaba'} 👋</h1>
        <p className="text-blue-200 mt-1 text-sm">
          {now.toLocaleDateString('uz-UZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
        <div className="flex flex-wrap gap-3 mt-5">
          <Link to="/portal/schedule" className="btn-white text-sm py-2 px-4">
            Bugungi jadval <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickActions.map(({ label, to, icon: Icon, color }) => (
          <Link key={to} to={to} className="card p-5 group text-center hover:scale-[1.02] transition-transform">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 ${color}`}>
              <Icon size={22} />
            </div>
            <p className="font-semibold text-gray-700 text-sm group-hover:text-primary-900 transition-colors">{label}</p>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-gray-800 flex items-center gap-2"><Calendar size={18} className="text-primary-900" /> Bugungi darslar</h2>
            <Link to="/portal/schedule" className="text-sm text-primary-900 hover:underline font-medium flex items-center gap-1">
              Barchasi <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-3">
            {todaySchedule.map((s, i) => {
              const [start] = s.time.split(' – ');
              const [h, m] = start.split(':').map(Number);
              const isNow = now.getHours() === h || (now.getHours() === h && now.getMinutes() >= m);
              return (
                <div key={i} className={`flex items-start gap-3 p-3 rounded-xl transition-colors ${isNow && now.getHours() === h ? 'bg-primary-50 border border-primary-100' : 'hover:bg-gray-50'}`}>
                  <div className="text-xs font-mono text-gray-500 pt-0.5 flex-shrink-0 w-28">{s.time}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-800 text-sm">{s.subject}</p>
                    <p className="text-gray-400 text-xs">{s.teacher} · {s.room}</p>
                  </div>
                  {isNow && now.getHours() === h && (
                    <span className="badge bg-green-100 text-green-700 flex-shrink-0">Hozir</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Announcements */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-gray-800 flex items-center gap-2"><Bell size={18} className="text-primary-900" /> E'lonlar</h2>
            <Link to="/portal/announcements" className="text-sm text-primary-900 hover:underline font-medium flex items-center gap-1">
              Barchasi <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-3">
            {announcements.map(a => (
              <div key={a.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${a.urgent ? 'bg-red-500' : 'bg-gray-300'}`} />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${a.urgent ? 'text-red-700' : 'text-gray-800'}`}>{a.title}</p>
                  <p className="text-gray-400 text-xs mt-0.5">
                    {new Date(a.date).toLocaleDateString('uz-UZ', { day: 'numeric', month: 'long' })}
                  </p>
                </div>
                {a.urgent && <span className="badge bg-red-50 text-red-600 flex-shrink-0">Muhim</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
