import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, FileText, Users, BookOpen,
  Megaphone, LogOut, Menu, X, ChevronRight,
  GraduationCap, Shield, Calendar, BookOpenCheck
} from 'lucide-react';

const publicLinks = [
  { label: "Bosh sahifa (Admin)", to: "/admin", icon: LayoutDashboard, end: true },
  { label: "Arizalar", to: "/admin/applications", icon: FileText },
  { label: "E'lonlar", to: "/admin/announcements", icon: Megaphone },
  { label: "Yo'nalishlar", to: "/admin/programs", icon: BookOpen },
];

const portalLinks = [
  { label: "Talabalar", to: "/admin/students", icon: Users },
  { label: "Fanlar", to: "/admin/subjects", icon: BookOpenCheck },
  { label: "Dars jadvali", to: "/admin/schedule", icon: Calendar },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  const NavItem = ({ label, to, icon: Icon, end }) => (
    <NavLink
      to={to}
      end={end}
      onClick={() => setSidebarOpen(false)}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
          isActive ? 'text-white' : 'hover:text-white'
        }`
      }
      style={({ isActive }) => isActive
        ? { background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white' }
        : { color: '#94a3b8' }
      }
    >
      <Icon size={18} />
      {label}
      <ChevronRight size={13} className="ml-auto opacity-40" />
    </NavLink>
  );

  return (
    <div className="min-h-screen flex" style={{ background: '#0f172a' }}>
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:flex
      `} style={{ background: '#1e293b', borderRight: '1px solid #334155' }}>

        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-5 flex-shrink-0" style={{ borderBottom: '1px solid #334155' }}>
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
            <Shield size={18} className="text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-white truncate">Admin Panel</p>
            <p className="text-xs" style={{ color: '#94a3b8' }}>3-son Texnikumi</p>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="ml-auto lg:hidden" style={{ color: '#94a3b8' }}>
            <X size={18} />
          </button>
        </div>

        {/* Admin Info */}
        <div className="p-4" style={{ borderBottom: '1px solid #334155' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
              <span className="text-white font-bold text-sm">{user?.fullName?.charAt(0) || 'A'}</span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.fullName || 'Admin'}</p>
              <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{ background: '#312e81', color: '#a5b4fc' }}>
                Administrator
              </span>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 space-y-4 overflow-y-auto w-full">
          <div>
            <p className="px-3 text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: '#64748b' }}>
              Saytni boshqarish
            </p>
            <div className="space-y-1">
              {publicLinks.map(l => <NavItem key={l.to} {...l} />)}
            </div>
          </div>
          
          <div>
            <p className="px-3 text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: '#64748b' }}>
              Portalni boshqarish
            </p>
            <div className="space-y-1">
              {portalLinks.map(l => <NavItem key={l.to} {...l} />)}
            </div>
          </div>
        </nav>

        {/* Bottom */}
        <div className="p-3" style={{ borderTop: '1px solid #334155' }}>
          <NavLink
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium mb-1 transition-all"
            style={{ color: '#94a3b8' }}
            onMouseEnter={e => e.currentTarget.style.color = 'white'}
            onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}
          >
            <GraduationCap size={18} />
            Asosiy saytga
          </NavLink>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all"
            style={{ color: '#f87171' }}
            onMouseEnter={e => e.currentTarget.style.background = '#450a0a22'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <LogOut size={18} />
            Chiqish
          </button>
        </div>
      </aside>

      {/* Overlay mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 flex items-center px-4 gap-4 sticky top-0 z-30"
          style={{ background: '#1e293b', borderBottom: '1px solid #334155' }}>
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg transition-colors"
            style={{ color: '#94a3b8' }}
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2 ml-1">
            <Shield size={16} style={{ color: '#818cf8' }} />
            <span className="text-sm font-semibold" style={{ color: '#e2e8f0' }}>
              Boshqaruv Paneli
            </span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span className="text-xs px-3 py-1 rounded-full"
              style={{ background: '#312e81', color: '#a5b4fc' }}>
              ADMIN
            </span>
            <span className="text-sm font-medium" style={{ color: '#94a3b8' }}>
              {user?.fullName}
            </span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-8 overflow-auto" style={{ background: '#0f172a' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
