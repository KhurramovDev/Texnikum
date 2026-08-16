import { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, FileText, Users, BookOpen,
  Megaphone, LogOut, Menu, X, ChevronRight,
  GraduationCap, Shield, Calendar, BookOpenCheck,
  Settings, Bell, Search, User, MessageSquare
} from 'lucide-react';

const publicLinks = [
  { label: "Boshqaruv", to: "/admin", icon: LayoutDashboard, end: true },
  { label: "Arizalar", to: "/admin/applications", icon: FileText },
  { label: "Murojaatlar (Aloqa)", to: "/admin/inquiries", icon: MessageSquare },
  { label: "E'lonlar", to: "/admin/announcements", icon: Megaphone },
  { label: "Yo'nalishlar", to: "/admin/programs", icon: BookOpen },
];

const portalLinks = [
  { label: "Rahbariyat", to: "/admin/leaders", icon: Shield },
  { label: "O'qituvchilar", to: "/admin/teachers", icon: GraduationCap },
  { label: "Talabalar", to: "/admin/students", icon: Users },
  { label: "Guruhlar", to: "/admin/groups", icon: Users },
  { label: "Biriktirmalar", to: "/admin/teacher-assignments", icon: BookOpenCheck },
  { label: "Fanlar", to: "/admin/subjects", icon: BookOpenCheck },
  { label: "Dars jadvali", to: "/admin/schedule", icon: Calendar },
  { label: "Dars yozuvlari", to: "/admin/lessons", icon: BookOpenCheck },
  { label: "Davomat hisoboti", to: "/admin/attendance-reports", icon: Calendar },
  { label: "Bildirishnomalar", to: "/admin/notifications", icon: Bell },
];


export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => { logout(); navigate('/'); };

  const NavItem = ({ label, to, icon: Icon, end }) => (
    <NavLink
      to={to}
      end={end}
      onClick={() => setSidebarOpen(false)}
      className={({ isActive }) =>
        `flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold transition-all duration-300 group
        ${isActive
          ? 'bg-accent text-white shadow-lg shadow-accent/20 translate-x-2'
          : 'text-blue-100 hover:bg-white/10 hover:translate-x-1'}`
      }
    >
      <Icon size={20} className={location.pathname === (end ? to : to) ? 'text-white' : 'text-blue-300 group-hover:text-white'} />
      {label}
      {location.pathname === (end ? to : to) && <ChevronRight size={16} className="ml-auto" />}
    </NavLink>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Desktop */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 flex flex-col bg-slate-900 text-white
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:flex
        shadow-2xl overflow-hidden
      `}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>

        {/* Logo */}
        <div className="p-8 relative z-10">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center shadow-lg shadow-accent/20">
              <Shield className="text-white" size={24} />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-lg tracking-tight leading-tight uppercase">Admin</span>
              <span className="text-[10px] font-bold text-blue-300 uppercase tracking-widest">Panel v2.0</span>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-4 space-y-8 overflow-y-auto relative z-10 no-scrollbar">
          <div>
            <p className="px-6 text-[10px] font-bold uppercase tracking-[0.2em] mb-4 text-slate-500">
              Asosiy Boshqaruv
            </p>
            <div className="space-y-1">
              {publicLinks.map(l => <NavItem key={l.to} {...l} />)}
            </div>
          </div>
          
          <div>
            <p className="px-6 text-[10px] font-bold uppercase tracking-[0.2em] mb-4 text-slate-500">
              Ta'lim Tizimi
            </p>
            <div className="space-y-1">
              {portalLinks.map(l => <NavItem key={l.to} {...l} />)}
            </div>
          </div>
        </nav>

        {/* Footer Sidebar */}
        <div className="p-6 relative z-10 border-t border-white/5">
          <div className="bg-white/5 rounded-2xl p-4 flex items-center gap-3 mb-4">
             <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 font-black">
               {user?.fullName?.charAt(0) || 'A'}
             </div>
             <div className="overflow-hidden">
               <p className="text-sm font-bold truncate">{user?.fullName || 'Administrator'}</p>
               <span className="text-[9px] px-2 py-0.5 bg-blue-500 text-white rounded-full font-black uppercase tracking-tighter">
                Super Admin
               </span>
             </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-4 w-full px-6 py-4 rounded-2xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-all group"
          >
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            Tizimdan chiqish
          </button>
        </div>
      </aside>

      {/* Overlay mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-slate-900/80 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-20 bg-white border-b border-gray-100 sticky top-0 z-40 flex items-center justify-between px-6 md:px-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-gray-400 hover:bg-gray-50 transition-all"
            >
              <Menu size={24} />
            </button>
            <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-xl border border-gray-100">
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                placeholder="Global qidiruv..."
                className="bg-transparent border-none outline-none text-sm font-medium text-gray-600 placeholder-gray-400 w-48 lg:w-64"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2.5 bg-gray-50 rounded-xl text-gray-400 hover:text-accent hover:bg-white hover:shadow-md transition-all">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-px h-6 bg-gray-100 mx-2"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-gray-800">{user?.fullName}</p>
                <p className="text-[10px] text-accent-dark font-black uppercase tracking-widest">Administrator</p>
              </div>
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-800 font-bold border border-slate-200">
                <User size={22} />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 md:p-10 overflow-auto bg-gray-50/50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
