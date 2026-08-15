import { createContext, useContext, useState, useEffect } from 'react';

// ─── Translations ────────────────────────────────────────────────────────────
export const translations = {
  uz: {
    // Nav
    home: "Bosh sahifa",
    about: "Texnikum haqida",
    programs: "Yo'nalishlar",
    admission: "Qabul",
    news: "Yangiliklar",
    contact: "Aloqa",
    login: "Kirish",
    logout: "Chiqish",
    myPortal: "Kabinetga kirish",
    // Hero
    heroTitle: "Sho'rchi 3-son",
    heroSubtitle: "Texnikumi",
    heroDesc: "Zamonaviy kasb-hunar ta'limi orqali kelajak mutaxassislarini tayyorlaymiz. Sifatli bilim, amaliy ko'nikma va keng imkoniyatlar.",
    applyBtn: "Qabul uchun ariza",
    viewPrograms: "Yo'nalishlarni ko'rish",
    // Sections
    programs_title: "Yo'nalishlar",
    programs_sub: "Kasbiy yo'nalishlarimiz bilan tanishing",
    news_title: "Yangiliklar",
    news_sub: "So'nggi xabarlar va e'lonlar",
    gallery_title: "Galereya",
    gallery_sub: "Texnikum hayotidan lavhalar",
    reviews_title: "Bitiruvchilar nima deydi?",
    reviews_sub: "Muvaffaqiyatli talabalarimiz fikrlari",
    partners: "Hamkorlarimiz",
    about_snippet: "25 yildan ortiq sifatli ta'lim",
    seeAll: "Barchasi",
    // Footer
    footerQuestion: "Savollaringiz bormi?",
    footerContact: "Bog'lanish",
    // Quick cards
    qAdmission: "Qabul",
    qAdmissionDesc: "2024–2025 o'quv yili qabuli",
    qOnline: "Onlayn ariza",
    qOnlineDesc: "Hujjatlarni onlayn topshiring",
    qAnnounce: "E'lonlar",
    qAnnounceDesc: "Muhim xabarlar va yangiliklar",
    qContact: "Aloqa",
    qContactDesc: "Biz bilan bog'laning",
    // Stats
    students: "Talabalar",
    directions: "Yo'nalishlar",
    experience: "Yillik tajriba",
    noNews: "Yangiliklar hozircha yo'q.",
  },
  ru: {
    home: "Главная",
    about: "О техникуме",
    programs: "Направления",
    admission: "Приём",
    news: "Новости",
    contact: "Контакты",
    login: "Войти",
    logout: "Выйти",
    myPortal: "Перейти в кабинет",
    heroTitle: "3-й техникум",
    heroSubtitle: "г. Шурчи",
    heroDesc: "Готовим специалистов будущего через современное профессиональное образование. Качественные знания, практические навыки и широкие возможности.",
    applyBtn: "Подать заявку",
    viewPrograms: "Смотреть направления",
    programs_title: "Направления",
    programs_sub: "Ознакомьтесь с нашими профессиональными направлениями",
    news_title: "Новости",
    news_sub: "Последние новости и объявления",
    gallery_title: "Галерея",
    gallery_sub: "Жизнь техникума",
    reviews_title: "Что говорят выпускники?",
    reviews_sub: "Отзывы наших успешных студентов",
    partners: "Наши партнёры",
    about_snippet: "Более 25 лет качественного образования",
    seeAll: "Все",
    footerQuestion: "Есть вопросы?",
    footerContact: "Связаться",
    qAdmission: "Приём",
    qAdmissionDesc: "Приём 2024–2025 учебного года",
    qOnline: "Онлайн заявка",
    qOnlineDesc: "Подайте документы онлайн",
    qAnnounce: "Объявления",
    qAnnounceDesc: "Важные новости и объявления",
    qContact: "Контакты",
    qContactDesc: "Свяжитесь с нами",
    students: "Студентов",
    directions: "Направлений",
    experience: "Лет опыта",
    noNews: "Новостей пока нет.",
  },
  en: {
    home: "Home",
    about: "About",
    programs: "Programs",
    admission: "Admission",
    news: "News",
    contact: "Contact",
    login: "Login",
    logout: "Logout",
    myPortal: "Go to Portal",
    heroTitle: "Sho'rchi Technicum",
    heroSubtitle: "No. 3",
    heroDesc: "Training future specialists through modern vocational education. Quality knowledge, practical skills and wide opportunities.",
    applyBtn: "Apply for Admission",
    viewPrograms: "View Programs",
    programs_title: "Programs",
    programs_sub: "Explore our professional programs",
    news_title: "News",
    news_sub: "Latest news and announcements",
    gallery_title: "Gallery",
    gallery_sub: "Life at the Technicum",
    reviews_title: "What do graduates say?",
    reviews_sub: "Feedback from our successful students",
    partners: "Our Partners",
    about_snippet: "25+ Years of Quality Education",
    seeAll: "All",
    footerQuestion: "Have questions?",
    footerContact: "Contact Us",
    qAdmission: "Admission",
    qAdmissionDesc: "2024–2025 academic year intake",
    qOnline: "Online Application",
    qOnlineDesc: "Submit documents online",
    qAnnounce: "Announcements",
    qAnnounceDesc: "Important news and updates",
    qContact: "Contact",
    qContactDesc: "Get in touch with us",
    students: "Students",
    directions: "Programs",
    experience: "Years experience",
    noNews: "No news yet.",
  },
};

// ─── Context ─────────────────────────────────────────────────────────────────
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  const [lang, setLang] = useState(() => {
    const stored = localStorage.getItem('lang');
    if (stored === 'uzUZ' || stored === 'uz-UZ') return 'uz';
    return ['uz', 'ru', 'en'].includes(stored) ? stored : 'uz';
  });

  // ─── Accessibility State ───
  const [fontSize, setFontSize] = useState(() => localStorage.getItem('site_font_size') || 'base');
  const [contrastMode, setContrastMode] = useState(() => localStorage.getItem('site_contrast_mode') || 'normal');

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);

  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  // Sync Font Size
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('font-size-sm', 'font-size-base', 'font-size-lg', 'font-size-xl');
    root.classList.add(`font-size-${fontSize}`);
    localStorage.setItem('site_font_size', fontSize);
  }, [fontSize]);

  // Sync Contrast Mode
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('mode-grayscale', 'mode-invert', 'mode-high-contrast');
    if (contrastMode !== 'normal') {
      root.classList.add(`mode-${contrastMode}`);
    }
    localStorage.setItem('site_contrast_mode', contrastMode);
  }, [contrastMode]);

  const resetAccessibility = () => {
    setFontSize('base');
    setContrastMode('normal');
  };

  const toggleDark = () => setDark(d => !d);
  const t = translations[lang] || translations.uz;

  return (
    <ThemeContext.Provider value={{
      dark, toggleDark,
      lang, setLang, t,
      fontSize, setFontSize,
      contrastMode, setContrastMode,
      resetAccessibility
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

