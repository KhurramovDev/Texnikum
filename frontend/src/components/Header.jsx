import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Menu, X, LogIn, Phone, Moon, Sun, Globe, ChevronDown, Eye, RotateCcw } from 'lucide-react';

const LANGS = [
  { code: 'uz', label: "O'zbekcha", flag: '🇺🇿' },
  { code: 'ru', label: 'Русский',   flag: '🇷🇺' },
  { code: 'en', label: 'English',   flag: '🇬🇧' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [langOpen,   setLangOpen]       = useState(false);
  const [aboutOpen,  setAboutOpen]      = useState(false);
  const [accessOpen, setAccessOpen]     = useState(false);
  const { user, logout }                = useAuth();
  const {
    dark, toggleDark,
    lang, setLang, t,
    fontSize, setFontSize,
    contrastMode, setContrastMode,
    resetAccessibility
  } = useTheme();
  const navigate   = useNavigate();
  const aboutRef   = useRef(null);
  const accessRef  = useRef(null);

  const handleLogout = () => { logout(); navigate('/'); };
  const portalLink   = user?.role === 'STUDENT' ? '/portal/dashboard'
                     : user?.role === 'ADMIN'   ? '/admin'
                     : null;

  /* Close dropdowns on outside click */
  useEffect(() => {
    const handler = (e) => {
      if (aboutRef.current && !aboutRef.current.contains(e.target)) {
        setAboutOpen(false);
      }
      if (accessRef.current && !accessRef.current.contains(e.target)) {
        setAccessOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const aboutDropItems = [
    { label: lang === 'uz' ? 'Texnikum haqida' : lang === 'ru' ? 'О техникуме' : 'About Technicum', to: '/about#info' },
    { label: lang === 'uz' ? 'Rahbariyat' : lang === 'ru' ? 'Руководство' : 'Leadership', to: '/about#leaders' },
    { label: lang === 'uz' ? 'O\'qituvchilar' : lang === 'ru' ? 'Преподаватели' : 'Teachers', to: '/teachers' },
    { label: lang === 'uz' ? 'Hamkorlar' : lang === 'ru' ? 'Партнёры' : 'Partners', to: '/about#partners' },
  ];

  const navLinks = [
    { label: t.home,      to: '/' },
    { label: t.programs,  to: '/programs' },
    { label: t.admission, to: '/admission' },
    { label: t.news,      to: '/news' },
    { label: t.contact,   to: '/contact' },
  ];

  const currentLang = LANGS.find(l => l.code === lang);

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700 sticky top-0 z-50 shadow-sm transition-colors duration-300">

      {/* ── Top info bar with Accessibility & Contacts ── */}
      <div className="bg-primary-900 text-white relative z-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-9 text-xs">
          <span className="text-blue-200 hidden md:block text-[11px] font-medium truncate">
            O'zbekiston Respublikasi Oliy ta'lim, fan va innovatsiyalar vazirligi
          </span>

          <div className="flex items-center gap-4 sm:gap-6 ml-auto">
            {/* ── Accessibility Dropdown Trigger ── */}
            <div className="relative" ref={accessRef}>
              <button
                onClick={() => setAccessOpen(!accessOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white rounded-lg text-[11px] font-bold transition-all"
                title="Maxsus imkoniyatlar (shrift, kontrast)"
              >
                <Eye size={13} className="text-amber-400" />
                <span>Maxsus imkoniyatlar</span>
                <ChevronDown size={11} className={`transition-transform duration-200 ${accessOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* ── Accessibility Panel Modal ── */}
              {accessOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-3xl shadow-2xl border border-gray-100 dark:border-slate-800 p-5 z-[100] animate-in fade-in slide-in-from-top-2 duration-150 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
                    <span className="font-extrabold text-xs uppercase tracking-wider text-primary-900 dark:text-amber-400 flex items-center gap-1.5">
                      <Eye size={14} /> Maxsus imkoniyatlar
                    </span>
                    <button
                      onClick={resetAccessibility}
                      className="text-[10px] font-bold text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1"
                      title="Barcha sozlamalarni asliga qaytarish"
                    >
                      <RotateCcw size={11} /> Qaytarish
                    </button>
                  </div>

                  {/* Font Size Selector */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                      Shrift o'lchami
                    </span>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[
                        { id: 'sm', label: 'A-', title: 'Kichik' },
                        { id: 'base', label: 'A', title: 'Standart' },
                        { id: 'lg', label: 'A+', title: 'Katta' },
                        { id: 'xl', label: 'A++', title: 'Juda katta' },
                      ].map(item => (
                        <button
                          key={item.id}
                          onClick={() => setFontSize(item.id)}
                          className={`py-2 rounded-xl text-xs font-black transition-all ${
                            fontSize === item.id
                              ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20 scale-105'
                              : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-700'
                          }`}
                          title={item.title}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contrast Modes Selector */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                      Ko'rish rejimi (Kontrast)
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'normal', label: 'Oddiy', icon: '🎨', desc: 'Standart ranglar' },
                        { id: 'grayscale', label: 'Qora-oq', icon: '🌓', desc: 'Monoxrom' },
                        { id: 'high-contrast', label: 'Kontrast', icon: '🌑', desc: 'Yuqori kontrast' },
                        { id: 'invert', label: 'Inversiya', icon: '🔄', desc: 'Teskari ranglar' },
                      ].map(item => (
                        <button
                          key={item.id}
                          onClick={() => setContrastMode(item.id)}
                          className={`p-2.5 rounded-2xl border-2 text-left transition-all ${
                            contrastMode === item.id
                              ? 'border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400'
                              : 'border-gray-100 dark:border-slate-800 text-gray-600 dark:text-slate-400 hover:border-gray-200 dark:hover:border-slate-700 bg-gray-50/50 dark:bg-slate-800/40'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 font-bold text-xs">
                            <span>{item.icon}</span>
                            <span>{item.label}</span>
                          </div>
                          <div className="text-[9px] opacity-70 mt-0.5">{item.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Direct Quick Font Toggle */}
            <div className="hidden sm:flex items-center gap-1 bg-white/10 px-1.5 py-0.5 rounded-lg">
              {['sm', 'base', 'lg'].map(sz => (
                <button
                  key={sz}
                  onClick={() => setFontSize(sz)}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-black transition-all ${
                    fontSize === sz ? 'bg-amber-400 text-primary-900 font-extrabold' : 'text-blue-100 hover:text-white'
                  }`}
                  title={sz === 'sm' ? 'Kichik' : sz === 'base' ? 'O\'rtacha' : 'Katta'}
                >
                  {sz === 'sm' ? 'A-' : sz === 'base' ? 'A' : 'A+'}
                </button>
              ))}
            </div>

            {/* Phone */}
            <a href="tel:+998752340000" className="flex items-center gap-1.5 text-blue-200 hover:text-white transition-colors text-[11px] font-medium">
              <Phone size={11} /> +998 75 234-00-00
            </a>
          </div>
        </div>
      </div>

      {/* ── Main nav bar ── */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <img src="/ministry-logo.png" alt="Logo" className="w-10 h-10 object-contain" />
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-bold text-primary-900 dark:text-white">Sho'rchi 3-son Texnikumi</span>
              <span className="text-[10px] text-gray-400 dark:text-slate-500 font-medium uppercase tracking-wider">Kasb-hunar ta'lim muassasasi</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center">
            {/* Home */}
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `text-sm font-medium px-3 py-5 border-b-2 transition-all duration-150 ${
                  isActive
                    ? 'border-primary-900 text-primary-900 dark:border-amber-400 dark:text-white'
                    : 'border-transparent text-gray-600 dark:text-slate-400 hover:text-primary-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-slate-500'
                }`
              }
            >
              {t.home}
            </NavLink>

            {/* Texnikum haqida — DROPDOWN */}
            <div className="relative" ref={aboutRef}>
              <button
                onClick={() => setAboutOpen(!aboutOpen)}
                className={`text-sm font-medium px-3 py-5 border-b-2 transition-all duration-150 flex items-center gap-1 ${
                  aboutOpen
                    ? 'border-primary-900 text-primary-900 dark:border-amber-400 dark:text-white'
                    : 'border-transparent text-gray-600 dark:text-slate-400 hover:text-primary-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-slate-500'
                }`}
              >
                {t.about}
                <ChevronDown size={14} className={`transition-transform duration-200 ${aboutOpen ? 'rotate-180' : ''}`} />
              </button>

              {aboutOpen && (
                <div className="absolute left-0 top-full mt-1 w-52 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  {aboutDropItems.map(item => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setAboutOpen(false)}
                      className="block px-5 py-3 text-sm font-medium text-gray-700 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-slate-700 hover:text-primary-900 dark:hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Other nav links */}
            {navLinks.slice(1).map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium px-3 py-5 border-b-2 transition-all duration-150 ${
                    isActive
                      ? 'border-primary-900 text-primary-900 dark:border-amber-400 dark:text-white'
                      : 'border-transparent text-gray-600 dark:text-slate-400 hover:text-primary-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-slate-500'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right controls */}
          <div className="hidden lg:flex items-center gap-2">

            {/* Language selector */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-600 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Globe size={15} />
                <span>{currentLang?.flag} {currentLang?.code.toUpperCase()}</span>
                <ChevronDown size={13} className={`transition-transform ${langOpen ? 'rotate-180' : ''}`} />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-1 w-40 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl shadow-xl overflow-hidden z-50">
                  {LANGS.map(l => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code); setLangOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-2 transition-colors
                        ${lang === l.code
                          ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-900 dark:text-white font-semibold'
                          : 'text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700'
                        }`}
                    >
                      <span>{l.flag}</span> {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dark mode toggle */}
            <button
              onClick={toggleDark}
              className="p-2 rounded-xl text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              title={dark ? "Yorug' rejim" : "Qorong'u rejim"}
            >
              {dark ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
            </button>

            {/* Auth */}
            {user ? (
              <div className="flex items-center gap-2 ml-1">
                <div className="text-right">
                  <p className="text-xs font-semibold text-gray-800 dark:text-slate-200">{user.fullName?.split(' ')[0]}</p>
                  <Link to={portalLink || "#"} className="text-[10px] text-primary-600 dark:text-amber-400 hover:underline">{t.myPortal}</Link>
                </div>
                <div className="w-8 h-8 bg-primary-900 dark:bg-primary-700 rounded-xl flex items-center justify-center text-white font-bold text-xs">
                  {user.fullName?.charAt(0)}
                </div>
                <button onClick={handleLogout} className="text-xs text-gray-400 hover:text-red-500 dark:hover:text-red-400 border border-gray-200 dark:border-slate-600 rounded-lg px-2.5 py-1.5 transition-colors">
                  {t.logout}
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-primary ml-1 flex items-center gap-2">
                <LogIn size={15} /> {t.login}
              </Link>
            )}
          </div>

          {/* Mobile: dark toggle + menu */}
          <div className="lg:hidden flex items-center gap-1">
            <button onClick={toggleDark} className="p-2 rounded-xl text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
              {dark ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
            </button>
            <button className="p-2 rounded-xl text-gray-600 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-700 shadow-xl transition-colors">
          <div className="max-w-screen-xl mx-auto px-4 py-4">
            <nav className="space-y-1 mb-4">
              <NavLink
                to="/"
                end
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                    isActive
                      ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-900 dark:text-white font-semibold'
                      : 'text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
                  }`
                }
              >
                {t.home}
              </NavLink>

              {/* Mobile About — expandable */}
              <div>
                <button
                  onClick={() => setAboutOpen(!aboutOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                >
                  {t.about}
                  <ChevronDown size={14} className={`transition-transform ${aboutOpen ? 'rotate-180' : ''}`} />
                </button>
                {aboutOpen && (
                  <div className="ml-4 mt-1 space-y-1">
                    {aboutDropItems.map(item => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => { setMobileOpen(false); setAboutOpen(false); }}
                        className="block px-4 py-2.5 text-sm text-gray-600 dark:text-slate-400 hover:text-primary-900 dark:hover:text-white rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {navLinks.slice(1).map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                      isActive
                        ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-900 dark:text-white font-semibold'
                        : 'text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Mobile language switcher */}
            <div className="flex gap-2 mb-4">
              {LANGS.map(l => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    lang === l.code
                      ? 'bg-primary-900 text-white'
                      : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400'
                  }`}
                >
                  {l.flag} {l.code.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Mobile Accessibility Bar */}
            <div className="bg-gray-50 dark:bg-slate-800/60 p-4 rounded-2xl mb-4 space-y-3 border border-gray-100 dark:border-slate-700">
              <div className="flex items-center justify-between text-xs font-bold text-gray-700 dark:text-slate-200">
                <span className="flex items-center gap-1.5"><Eye size={14} className="text-amber-500" /> Maxsus imkoniyatlar</span>
                <button onClick={resetAccessibility} className="text-[10px] text-gray-400 hover:text-red-500 flex items-center gap-0.5">
                  <RotateCcw size={10} /> Qaytarish
                </button>
              </div>

              {/* Font Size Buttons */}
              <div className="grid grid-cols-4 gap-1">
                {[
                  { id: 'sm', label: 'A-' },
                  { id: 'base', label: 'A' },
                  { id: 'lg', label: 'A+' },
                  { id: 'xl', label: 'A++' },
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => setFontSize(item.id)}
                    className={`py-1.5 rounded-lg text-xs font-black transition-all ${
                      fontSize === item.id
                        ? 'bg-amber-500 text-white font-black'
                        : 'bg-white dark:bg-slate-700 text-gray-600 dark:text-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Contrast Modes Buttons */}
              <div className="grid grid-cols-4 gap-1">
                {[
                  { id: 'normal', label: 'Oddiy', icon: '🎨' },
                  { id: 'grayscale', label: 'Qora-oq', icon: '🌓' },
                  { id: 'high-contrast', label: 'Kontrast', icon: '🌑' },
                  { id: 'invert', label: 'Invers', icon: '🔄' },
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => setContrastMode(item.id)}
                    className={`py-1.5 px-1 rounded-lg text-[10px] font-bold text-center transition-all ${
                      contrastMode === item.id
                        ? 'bg-primary-900 dark:bg-amber-400 text-white dark:text-slate-900 font-black'
                        : 'bg-white dark:bg-slate-700 text-gray-600 dark:text-slate-300'
                    }`}
                  >
                    <div>{item.icon}</div>
                    <div className="truncate">{item.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 dark:border-slate-700 pt-3">
              {user ? (
                <Link to={portalLink || "#"} onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full bg-primary-900 text-white py-3 px-4 rounded-xl text-sm font-semibold">
                  {t.myPortal}
                </Link>
              ) : (
                <Link to="/login" onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full bg-primary-900 text-white py-3 px-4 rounded-xl text-sm font-semibold">
                  <LogIn size={16} /> {t.login}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Close lang dropdown on outside click */}
      {langOpen && <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />}
    </header>
  );
}
