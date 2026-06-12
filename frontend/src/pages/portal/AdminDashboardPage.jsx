import { useState, useEffect } from 'react';
import api from '../../api/client';
import { Link } from 'react-router-dom';
import {
  Users, FileText, Megaphone, BookOpen,
  Clock, TrendingUp, CheckCircle, ArrowRight
} from 'lucide-react';

const statCardStyle = {
  background: '#1e293b',
  border: '1px solid #334155',
  borderRadius: '16px',
  padding: '24px',
  position: 'relative',
  overflow: 'hidden',
};

export default function AdminDashboardPage() {
  const [metrics, setMetrics] = useState({
    totalStudents: 0,
    totalApplications: 0,
    pendingApplications: 0,
    totalAnnouncements: 0,
    totalPrograms: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/metrics')
      .then(res => setMetrics(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    {
      label: "Jami Talabalar",
      value: metrics.totalStudents,
      icon: Users,
      gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
      link: '/admin/students',
      linkLabel: "Talabalarni ko'rish",
    },
    {
      label: "Jami Arizalar",
      value: metrics.totalApplications,
      icon: FileText,
      gradient: 'linear-gradient(135deg, #10b981, #047857)',
      link: '/admin/applications',
      linkLabel: "Arizalarni ko'rish",
    },
    {
      label: "Kutilayotgan Arizalar",
      value: metrics.pendingApplications,
      icon: Clock,
      gradient: 'linear-gradient(135deg, #f59e0b, #b45309)',
      link: '/admin/applications',
      linkLabel: "Ko'rib chiqish",
    },
    {
      label: "E'lonlar",
      value: metrics.totalAnnouncements,
      icon: Megaphone,
      gradient: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
      link: '/admin/announcements',
      linkLabel: "E'lonlarni boshqarish",
    },
    {
      label: "Yo'nalishlar",
      value: metrics.totalPrograms,
      icon: BookOpen,
      gradient: 'linear-gradient(135deg, #ec4899, #be185d)',
      link: '/admin/programs',
      linkLabel: "Yo'nalishlarni boshqarish",
    },
  ];

  const quickActions = [
    { label: "Yangi e'lon qo'shish", to: '/admin/announcements', icon: Megaphone, color: '#a78bfa' },
    { label: "Arizalarni ko'rib chiqish", to: '/admin/applications', icon: FileText, color: '#34d399' },
    { label: "Talabalar ro'yxati", to: '/admin/students', icon: Users, color: '#60a5fa' },
    { label: "Yo'nalishlarni tahrirlash", to: '/admin/programs', icon: BookOpen, color: '#f472b6' },
  ];

  return (
    <div style={{ maxWidth: 1100 }}>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <TrendingUp size={22} style={{ color: '#818cf8' }} />
          <h1 className="text-2xl font-bold text-white">Admin Boshqaruv Paneli</h1>
        </div>
        <p style={{ color: '#94a3b8' }} className="text-sm">
          Sho'rchi 3-son Texnikumi — barcha tizimlarni shu yerdan boshqaring
        </p>
      </div>

      {/* Stats Grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {[...Array(5)].map((_, i) => (
            <div key={i} style={{ ...statCardStyle, height: 140 }} className="animate-pulse">
              <div style={{ width: 50, height: 50, borderRadius: 12, background: '#334155' }} className="mb-3" />
              <div style={{ width: '60%', height: 12, borderRadius: 6, background: '#334155' }} />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {stats.map(({ label, value, icon: Icon, gradient, link, linkLabel }) => (
            <div key={label} style={statCardStyle} className="group">
              {/* Glow bg */}
              <div style={{
                position: 'absolute', top: -20, right: -20,
                width: 80, height: 80, borderRadius: '50%',
                background: gradient, opacity: 0.12, filter: 'blur(20px)'
              }} />
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3"
                style={{ background: gradient }}>
                <Icon size={20} className="text-white" />
              </div>
              <div className="text-3xl font-bold text-white mb-0.5">{value}</div>
              <div className="text-xs mb-3" style={{ color: '#94a3b8' }}>{label}</div>
              <Link
                to={link}
                className="flex items-center gap-1 text-xs font-medium transition-all"
                style={{ color: '#818cf8' }}
              >
                {linkLabel}
                <ArrowRight size={12} />
              </Link>
            </div>
          ))}
        </div>
      )}

      {/* Quick Actions */}
      <div className="mb-4">
        <h2 className="text-base font-semibold text-white mb-4">Tezkor Harakatlar</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map(({ label, to, icon: Icon, color }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-3 p-4 rounded-xl transition-all group"
              style={{
                background: '#1e293b',
                border: '1px solid #334155',
                textDecoration: 'none',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = color;
                e.currentTarget.style.background = '#1e293b';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#334155';
              }}
            >
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: color + '22', color }}>
                <Icon size={18} />
              </div>
              <span className="text-sm font-medium text-white leading-tight">{label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Pending notice */}
      {metrics.pendingApplications > 0 && (
        <div className="mt-6 flex items-center gap-4 p-4 rounded-xl"
          style={{ background: '#451a0322', border: '1px solid #92400e' }}>
          <Clock size={20} style={{ color: '#fbbf24' }} />
          <div className="flex-1">
            <span className="text-sm font-semibold" style={{ color: '#fbbf24' }}>
              {metrics.pendingApplications} ta ariza ko'rib chiqilishini kutmoqda
            </span>
            <p className="text-xs mt-0.5" style={{ color: '#94a3b8' }}>
              Arizalar bo'limiga o'tib ko'rib chiqing
            </p>
          </div>
          <Link to="/admin/applications"
            className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
            style={{ background: '#92400e', color: '#fde68a' }}>
            Ko'rish
          </Link>
        </div>
      )}

      {metrics.pendingApplications === 0 && !loading && (
        <div className="mt-6 flex items-center gap-3 p-4 rounded-xl"
          style={{ background: '#052e1622', border: '1px solid #166534' }}>
          <CheckCircle size={18} style={{ color: '#4ade80' }} />
          <span className="text-sm" style={{ color: '#4ade80' }}>
            Barcha arizalar ko'rib chiqilgan. Hamma narsa tartibda!
          </span>
        </div>
      )}
    </div>
  );
}
