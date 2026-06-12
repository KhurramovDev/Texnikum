import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Menu, X } from 'lucide-react';

const navLinks = [
  { label: "Bosh sahifa", to: "/" },
  { label: "Texnikum haqida", to: "/about" },
  { label: "Yo'nalishlar", to: "/programs" },
  { label: "Qabul", to: "/admission" },
  { label: "Yangiliklar", to: "/news" },
  { label: "Aloqa", to: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Student portaliga yo'naltiruvchi tugma (faqat STUDENT rolida)
  const portalLink = user?.role === 'STUDENT' ? '/portal/dashboard' : null;

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo Left */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-primary-900 rounded-xl flex items-center justify-center shadow">
              <GraduationCap className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </div>
          </Link>

          {/* Institution Name */}
          <div className="hidden sm:flex flex-col items-start ml-3 mr-auto">
            <span className="text-base md:text-lg font-bold text-primary-900 leading-tight">
              Sho'rchi 3-son Texnikumi
            </span>
            <span className="text-xs text-gray-500 leading-tight">
              Oliy ta'lim, fan va innovatsiyalar vazirligi tizimida
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-primary-900 bg-primary-50 font-semibold'
                      : 'text-gray-600 hover:text-primary-900 hover:bg-gray-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center gap-2 ml-4">
            {user ? (
              <div className="flex items-center gap-3">
                {/* Student faqat o'z kabinetiga kiradi */}
                {portalLink && (
                  <Link to={portalLink}
                    className="btn-primary text-sm py-2 px-4">
                    Mening Kabinetim
                  </Link>
                )}
                {/* Admin bo'lsa faqat ismi va chiqish tugmasi */}
                {!portalLink && (
                  <span className="text-sm font-medium text-gray-700">{user.fullName}</span>
                )}
                <button
                  onClick={handleLogout}
                  className="text-sm text-gray-500 hover:text-red-500 transition-colors px-2 py-2">
                  Chiqish
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-primary text-sm py-2 px-5">
                Kirish
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-1">
          <div className="mb-3">
            <p className="font-bold text-primary-900">Sho'rchi 3-son Texnikumi</p>
            <p className="text-xs text-gray-500">Oliy ta'lim, fan va innovatsiyalar vazirligi tizimida</p>
          </div>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? 'bg-primary-50 text-primary-900 font-semibold' : 'text-gray-700 hover:bg-gray-50'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-2 border-t border-gray-100">
            {user ? (
              <>
                {portalLink && (
                  <Link to={portalLink} onClick={() => setMobileOpen(false)}
                    className="block w-full text-center btn-primary text-sm py-2 mb-2">
                    Mening Kabinetim
                  </Link>
                )}
                {!portalLink && (
                  <p className="text-sm font-semibold text-center text-gray-700 py-2">{user.fullName}</p>
                )}
                <button onClick={handleLogout}
                  className="block w-full text-center text-sm text-gray-500 py-2">
                  Chiqish
                </button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMobileOpen(false)}
                className="block w-full text-center btn-primary text-sm py-2">
                Kirish
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
