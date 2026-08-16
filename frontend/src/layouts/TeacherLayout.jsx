import { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, CheckSquare, History, Calendar, User, LogOut, Menu, X, Bell
} from 'lucide-react';

const teacherLinks = [
  { label: "Bosh panel", to: "/teacher/dashboard", icon: LayoutDashboard },
  { label: "Davomat olish", to: "/teacher/attendance", icon: CheckSquare },
  { label: "Davomat tarixi", to: "/teacher/attendance/history", icon: History },
  { label: "Dars jadvali", to: "/teacher/schedule", icon: Calendar },
  { label: "Bildirishnomalar", to: "/teacher/notifications", icon: Bell },
  { label: "Profilim", to: "/teacher/profile", icon: User },
];

export default function TeacherLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 flex flex-col bg-slate-900 text-white
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:flex
        shadow-2xl overflow-hidden
      `}>
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <Link to="/teacher/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 flex items-center justify-center font-black text-slate-900 text-lg shadow-lg shadow-amber-500/20">
              O'T
            </div>
            <div>
              <h2 className="font-extrabold text-base tracking-wide text-white">O'qituvchi Portali</h2>
              <p className="text-[10px] font-bold uppercase tracking-wider text-amber-400">Sho'rchi 3-son Texnikumi</p>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* User Card */}
        <div className="p-4 mx-4 my-4 bg-slate-800/60 rounded-2xl border border-slate-700/50 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 font-bold flex items-center justify-center">
            {user?.fullName?.charAt(0) || 'O'}
          </div>
          <div className="overflow-hidden">
            <p className="font-bold text-sm text-white truncate">{user?.fullName || "O'qituvchi"}</p>
            <p className="text-xs text-slate-400 truncate">{user?.email}</p>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
          {teacherLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300
                ${isActive
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-black'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`
              }
            >
              <link.icon size={20} />
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={20} />
            Tizimdan chiqish
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shadow-sm sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-xl text-gray-600 hover:bg-gray-100 lg:hidden"
            >
              <Menu size={22} />
            </button>
            <h1 className="text-lg font-bold text-slate-900 hidden sm:block">
              Sho'rchi 3-son Texnikumi O'qituvchilar Tizimi
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl uppercase tracking-wider">
              O'qituvchi
            </span>
          </div>
        </header>

        {/* Page Container */}
        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
