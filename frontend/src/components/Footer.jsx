import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

const FacebookIcon = ({ size = 16 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const InstagramIcon = ({ size = 16 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
const YoutubeIcon = ({ size = 16 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20.06 12 20.06 12 20.06s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
  </svg>
);

const footerStrings = {
  uz: {
    systemText: "O'zbekiston Respublikasi Oliy ta'lim, fan va innovatsiyalar vazirligi tizimidagi kasb-hunar ta'lim muassasasi.",
    underMinistry: "Oliy ta'lim, fan va innovatsiyalar vazirligi tizimida",
    privacy: "Maxfiylik siyosati",
    terms: "Foydalanish shartlari",
    rights: "Barcha huquqlar himoyalangan.",
    pages: "Sahifalar",
  },
  ru: {
    systemText: "Профессиональное образовательное учреждение в системе Министерства высшего образования, науки и инноваций Республики Узбекистан.",
    underMinistry: "В системе Министерства высшего образования, науки и инноваций",
    privacy: "Политика конфиденциальности",
    terms: "Условия использования",
    rights: "Все права защищены.",
    pages: "Страницы",
  },
  en: {
    systemText: "Vocational education institution under the Ministry of Higher Education, Science and Innovation of the Republic of Uzbekistan.",
    underMinistry: "Under the Ministry of Higher Education, Science and Innovation",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    rights: "All rights reserved.",
    pages: "Pages",
  }
};

export default function Footer() {
  const year = new Date().getFullYear();
  const { lang, t } = useTheme();
  const localized = footerStrings[lang] || footerStrings.uz;

  const quickLinks = [
    { label: t.home, to: "/" },
    { label: t.about, to: "/about" },
    { label: t.programs, to: "/programs" },
    { label: t.admission, to: "/admission" },
    { label: t.news, to: "/news" },
    { label: t.contact, to: "/contact" },
  ];

  return (
    <footer className="bg-primary-900 dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 text-white transition-colors duration-300">

      {/* Main footer grid */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <img src="/ministry-logo.png" alt="Logo" className="w-10 h-10 object-contain" />
              <div>
                <p className="font-bold text-sm leading-tight">Sho'rchi 3-son</p>
                <p className="text-blue-300 dark:text-amber-400 text-[10px] uppercase tracking-widest">Texnikumi</p>
              </div>
            </div>
            <p className="text-blue-200 dark:text-slate-300 text-xs leading-relaxed mb-5">
              {localized.systemText}
            </p>
            <div className="flex gap-2">
              <a
                href="https://t.me/shurchi3sontexnikumi"
                target="_blank"
                rel="noreferrer"
                title="Asosiy Telegram kanal"
                className="w-8 h-8 border border-white/20 dark:border-slate-700 rounded-lg flex items-center justify-center text-blue-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Send size={14}/>
              </a>
              <a
                href="https://t.me/texnikum_kutubxonachilarimiz"
                target="_blank"
                rel="noreferrer"
                title="Elektron kutubxona kanali"
                className="w-8 h-8 border border-white/20 dark:border-slate-700 rounded-lg flex items-center justify-center text-blue-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              </a>
              <a href="#" className="w-8 h-8 border border-white/20 dark:border-slate-700 rounded-lg flex items-center justify-center text-blue-300 hover:bg-white/10 hover:text-white transition-colors">
                <InstagramIcon size={14}/>
              </a>
              <a href="#" className="w-8 h-8 border border-white/20 dark:border-slate-700 rounded-lg flex items-center justify-center text-blue-300 hover:bg-white/10 hover:text-white transition-colors">
                <YoutubeIcon size={14}/>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-blue-300 dark:text-amber-400 mb-4">{localized.pages}</h4>
            <ul className="space-y-2">
              {quickLinks.map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-blue-200 dark:text-slate-300 hover:text-white dark:hover:text-amber-400 text-xs transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-blue-300 dark:text-amber-400 mb-4">{t.footerContact}</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-blue-200 dark:text-slate-300 text-xs">
                <MapPin size={13} className="mt-0.5 flex-shrink-0 text-amber-400" />
                <span>{lang === 'uz' ? "Surxondaryo viloyati, Sho'rchi tumani" : lang === 'ru' ? "Сурхандарьинская область, Шурчинский район" : "Surxondaryo region, Sho'rchi district"}</span>
              </li>
              <li className="flex items-center gap-2 text-xs">
                <Phone size={13} className="flex-shrink-0 text-amber-400" />
                <a href="tel:+998752340000" className="text-blue-200 dark:text-slate-300 hover:text-white transition-colors">+998 75 234-00-00</a>
              </li>
              <li className="flex items-center gap-2 text-xs">
                <Mail size={13} className="flex-shrink-0 text-amber-400" />
                <a href="mailto:info@texnikum.uz" className="text-blue-200 dark:text-slate-300 hover:text-white transition-colors">info@texnikum.uz</a>
              </li>
            </ul>
          </div>

          {/* Ministry badge */}
          <div className="bg-white/5 dark:bg-slate-800/50 border border-white/10 dark:border-slate-700 rounded-xl p-5 flex flex-col items-center text-center">
            <img
              src="/ministry-logo.png"
              alt="Vazirlik"
              className="w-12 h-12 object-contain mb-3"
            />
            <p className="text-[10px] font-semibold text-blue-200 dark:text-slate-300 uppercase leading-tight tracking-wide">
              {localized.underMinistry}
            </p>
            <div className="mt-4 pt-4 border-t border-white/10 dark:border-slate-700 w-full">
              <Link to="/admission" className="w-full block text-center bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold py-2 px-4 rounded-lg transition-colors">
                {t.applyBtn}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 dark:border-slate-800">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-blue-300 dark:text-slate-400 text-xs">
            © {year} Sho'rchi 3-son Texnikumi. {localized.rights}
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 sm:gap-4">
            <div className="flex gap-4">
              <Link to="/" className="text-blue-300 dark:text-slate-400 hover:text-white text-xs transition-colors">{localized.privacy}</Link>
              <Link to="/" className="text-blue-300 dark:text-slate-400 hover:text-white text-xs transition-colors">{localized.terms}</Link>
            </div>
            {/* Developer credit */}
            <div className="flex items-center gap-2 pl-4 border-l border-white/10">
              <a
                href="https://t.me/Korleone_I"
                target="_blank"
                rel="noreferrer"
                title="Telegram: @Korleone_I"
                className="flex items-center gap-1.5 text-blue-300 hover:text-[#29aae1] transition-colors group"
              >
                {/* Telegram SVG icon */}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="group-hover:scale-110 transition-transform">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.932z"/>
                </svg>
                <span className="text-[10px] font-bold">Dasturchi: @Korleone_I</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
