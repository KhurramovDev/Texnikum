import { useState } from 'react';
import { Outlet, Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, Calendar, BookOpen, Bell,
  User, LogOut, Menu, X,
  ChevronRight, Settings, BarChart3
} from 'lucide-react';

const menuItems = [
  { label: 'Dashboard', to: '/portal/dashboard', icon: LayoutDashboard },
  { label: 'Dars jadvali', to: '/portal/schedule', icon: Calendar },
  { label: 'Fanlar', to: '/portal/subjects', icon: BookOpen },
  { label: 'Baholar', to: '/portal/grades', icon: BarChart3 },
  { label: 'E\'lonlar', to: '/portal/announcements', icon: Bell },
  { label: 'Bildirishnomalar', to: '/portal/notifications', icon: Bell },
  { label: 'Profil', to: '/portal/profile', icon: User },
];

export default function PortalLayout() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-primary-900 text-white fixed h-full z-50 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>

        {/* Logo Area */}
        <div className="p-8 relative z-10">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/ministry-logo.png"
              alt="Texnikum logosi"
              className="w-10 h-10 object-contain rounded-xl"
            />
            <div className="flex flex-col">
              <span className="font-black text-lg tracking-tight leading-tight">3-SON</span>
              <span className="text-[10px] font-bold text-blue-300 uppercase tracking-widest">Texnikum</span>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-2 mt-4 relative z-10">
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `
                flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold transition-all duration-300 group
                ${isActive
                  ? 'bg-accent text-white shadow-lg shadow-accent/20 translate-x-2'
                  : 'text-blue-100 hover:bg-white/10 hover:translate-x-1'}
              `}
            >
              <item.icon size={20} className={location.pathname === item.to ? 'text-white' : 'text-blue-300 group-hover:text-white'} />
              {item.label}
              {location.pathname === item.to && <ChevronRight size={16} className="ml-auto" />}
            </NavLink>
          ))}
        </nav>

        {/* Footer Sidebar */}
        <div className="p-6 relative z-10 border-t border-white/5">
          <div className="bg-white/5 rounded-2xl p-4 flex items-center gap-3 mb-4">
             <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center text-accent font-black">
               {user?.fullName?.charAt(0)}
             </div>
             <div className="overflow-hidden">
               <p className="text-sm font-bold truncate">{user?.fullName}</p>
               <p className="text-[10px] text-blue-300 font-medium">Talaba ID: {user?.studentCode?.split('-').pop()}</p>
             </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-4 w-full px-6 py-3 rounded-2xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-all group"
          >
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            Chiqish
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-72 flex flex-col min-h-screen">
        {/* Topbar */}
        <header className="h-20 bg-white border-b border-gray-100 sticky top-0 z-40 flex items-center justify-between px-6 md:px-10">
          <button className="lg:hidden p-2 text-gray-400 hover:text-primary-900" onClick={() => setSidebarOpen(true)}>
            <Menu size={24} />
          </button>

          <div className="hidden md:flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
             <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Tizim faol: 2024 Kuz</span>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-accent transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-px h-6 bg-gray-100 mx-2"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-gray-800">{user?.fullName}</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Student Portal</p>
              </div>
              <Link to="/portal/profile" className="w-10 h-10 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center text-primary-900 font-bold hover:border-accent transition-all">
                <User size={20} />
              </Link>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-6 md:p-10 flex-1">
          <Outlet />
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-primary-900/80 backdrop-blur-sm" onClick={() => setSidebarOpen(false)}></div>
          <aside className="absolute top-0 left-0 bottom-0 w-80 bg-primary-900 text-white p-6 shadow-2xl flex flex-col animate-in slide-in-from-left duration-300">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <img
                  src="/ministry-logo.png"
                  alt="Texnikum logosi"
                  className="w-10 h-10 object-contain rounded-xl"
                />
                <span className="font-black text-xl">3-SON</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="p-2 text-white/50 hover:text-white">
                <X size={24} />
              </button>
            </div>
            <nav className="flex-1 space-y-2">
              {menuItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) => `
                    flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold transition-all
                    ${isActive ? 'bg-accent text-white shadow-lg' : 'text-blue-100 hover:bg-white/10'}
                  `}
                >
                  <item.icon size={20} />
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <button
              onClick={handleLogout}
              className="flex items-center gap-4 px-6 py-4 mt-auto rounded-2xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-all"
            >
              <LogOut size={20} /> Chiqish
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
