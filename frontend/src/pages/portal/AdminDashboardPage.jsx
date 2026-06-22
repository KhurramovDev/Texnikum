import { useState, useEffect } from 'react';
import {
  Users, FileText, BookOpen, Bell,
  TrendingUp, ArrowUpRight, Clock, CheckCircle,
  AlertCircle, ChevronRight, UserPlus
} from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../api/client';

export default function AdminDashboardPage() {
  const [metrics, setMetrics]   = useState(null);
  const [apps,    setApps]      = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/admin/metrics'),
      api.get('/admin/applications'),
    ]).then(([metricsRes, appsRes]) => {
      setMetrics(metricsRes.data);
      // Show last 5 applications
      setApps(appsRes.data.slice(-5).reverse());
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const adminStats = metrics ? [
    { label: "Jami Talabalar",  value: metrics.totalStudents,      icon: Users,    color: "text-blue-600 bg-blue-50",   growth: "+Aktiv" },
    { label: "Yangi Arizalar",  value: metrics.pendingApplications, icon: FileText, color: "text-amber-600 bg-amber-50", growth: "Yangi" },
    { label: "Yo'nalishlar",    value: metrics.totalPrograms,       icon: BookOpen, color: "text-purple-600 bg-purple-50", growth: "Aktiv" },
    { label: "E'lonlar",        value: metrics.totalAnnouncements,  icon: Bell,     color: "text-green-600 bg-green-50",  growth: "Jami" },
  ] : [];

  const statusMap = {
    PENDING:  { label: 'Yangi',          bg: 'bg-blue-100',   text: 'text-blue-600' },
    REVIEWED: { label: "Ko'rilmoqda",    bg: 'bg-gray-100',   text: 'text-gray-500' },
    ACCEPTED: { label: 'Tasdiqlangan',   bg: 'bg-green-100',  text: 'text-green-600' },
    REJECTED: { label: 'Rad etildi',     bg: 'bg-red-100',    text: 'text-red-500' },
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-primary-900">Admin Boshqaruv Paneli</h1>
        <p className="text-gray-500 text-sm mt-1 font-medium">Texnikum tizimidagi barcha jarayonlar nazorati</p>
      </div>

      {/* Stats Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1,2,3,4].map(n => <div key={n} className="bg-white h-32 rounded-[2.5rem] animate-pulse border border-gray-100" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {adminStats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 group hover:shadow-xl transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
                  <stat.icon size={24} />
                </div>
                <span className="text-[10px] font-black text-green-500 bg-green-50 px-2 py-1 rounded-lg">
                  {stat.growth}
                </span>
              </div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-3xl font-black text-primary-900 mt-1">{stat.value}</h3>
            </div>
          ))}
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Recent Applications */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-8 py-6 border-b border-gray-50 flex items-center justify-between">
              <h2 className="text-xl font-bold text-primary-900 flex items-center gap-3">
                <FileText className="text-accent" /> Oxirgi Arizalar
              </h2>
              <Link to="/admin/applications" className="text-accent font-bold text-xs hover:underline flex items-center gap-1">
                Barchasi <ChevronRight size={14} />
              </Link>
            </div>
            <div className="p-4">
              {loading ? (
                <div className="space-y-2">
                  {[1,2,3].map(n => <div key={n} className="h-16 bg-gray-50 rounded-2xl animate-pulse" />)}
                </div>
              ) : apps.length === 0 ? (
                <div className="py-12 text-center text-gray-400 text-sm">Hozircha arizalar yo'q</div>
              ) : (
                <div className="space-y-2">
                  {apps.map((app) => {
                    const st = statusMap[app.status] || statusMap.PENDING;
                    return (
                      <div key={app.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition-colors border border-transparent hover:border-gray-100">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-primary-900 text-white flex items-center justify-center font-bold text-sm">
                            {app.fullName?.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-gray-800 text-sm">{app.fullName}</p>
                            <p className="text-[10px] text-gray-400 font-bold uppercase">{app.program} yo'nalishi</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-bold text-primary-900 mb-1">
                            {app.submittedAt ? new Date(app.submittedAt).toLocaleDateString('uz-UZ') : 'Bugun'}
                          </p>
                          <span className={`text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-tighter ${st.bg} ${st.text}`}>
                            {st.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-primary-900 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full -mr-16 -mt-16"></div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 relative z-10">
              <TrendingUp size={20} className="text-accent" /> Tezkor tugmalar
            </h3>
            <div className="space-y-3 relative z-10">
              <Link to="/admin/announcements" className="flex items-center justify-between w-full p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all border border-white/5 group">
                <span className="text-sm font-bold">E'lon qo'shish</span>
                <Bell size={18} className="group-hover:rotate-12 transition-transform" />
              </Link>
              <Link to="/admin/students" className="flex items-center justify-between w-full p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all border border-white/5 group">
                <span className="text-sm font-bold">Talaba qo'shish</span>
                <UserPlus size={18} className="group-hover:scale-110 transition-transform" />
              </Link>
              <Link to="/admin/applications" className="flex items-center justify-between w-full p-4 bg-accent hover:bg-accent-dark rounded-2xl transition-all shadow-lg shadow-accent/20 group">
                <span className="text-sm font-bold">Arizalar</span>
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          {/* System Status */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Tizim holati</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle size={16} className="text-green-500" />
                <span className="text-sm font-bold text-gray-700">Server: Online</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={16} className="text-blue-500" />
                <span className="text-sm font-bold text-gray-700">Oxirgi zahira: 04:00</span>
              </div>
              <div className="flex items-center gap-3">
                <AlertCircle size={16} className="text-accent" />
                <span className="text-sm font-bold text-gray-700">Xotira: 12% bo'sh</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
