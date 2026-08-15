import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import {
  ArrowRight, BookOpen, FileText, Megaphone, Phone,
  ChevronRight, Users, Award, Clock, MapPin,
  Monitor, BarChart2, Hammer, Zap, Car, Heart
} from 'lucide-react';
import api from '../../api/client';

const programsList = [
  { id: 1, nameKey: "direction1", nameDefault: "Axborot texnologiyalari", durationKey: "3_years", durationDefault: "3 yil", students: 120, icon: Monitor },
  { id: 2, nameKey: "direction2", nameDefault: "Iqtisodiyot va buxgalteriya", durationKey: "3_years", durationDefault: "3 yil", students: 95, icon: BarChart2 },
  { id: 3, nameKey: "direction3", nameDefault: "Qurilish va arxitektura", durationKey: "3_years", durationDefault: "3 yil", students: 80, icon: Hammer },
  { id: 4, nameKey: "direction4", nameDefault: "Elektr texnikasi", durationKey: "2_years", durationDefault: "2 yil", students: 70, icon: Zap },
  { id: 5, nameKey: "direction5", nameDefault: "Avtomobilsozlik", durationKey: "2_years", durationDefault: "2 yil", students: 65, icon: Car },
  { id: 6, nameKey: "direction6", nameDefault: "Tibbiyot texnologiyalari", durationKey: "3_years", durationDefault: "3 yil", students: 55, icon: Heart },
];

const partnersList = [
  { name: "Surxondaryo viloyati hokimligi", logo: "/surxandaryo-hokimligi.jpg", url: "https://surxondaryo.uz" },
  { name: "O'zbekiston Temir Yo'llari", logo: "/temir-yollar.png", url: "https://railway.uz" },
  { name: "Shurtan Gaz Kimyo Majmuasi", logo: "/shortan-gaz.png", url: "https://sgcc.uz" },
  { name: "O'zbekneftgaz", logo: "/uzbgaz.png", url: "https://ung.uz" },
  { name: "Bandlik vazirligi", logo: "/bandlik-vazirligi.jfif", url: "https://mehnat.uz" },
  { name: "IT Park Uzbekistan", logo: "/it-uzb.png", url: "https://it-park.uz" }
];


const programNames = {
  uz: {
    direction1: "Axborot texnologiyalari",
    direction2: "Iqtisodiyot va buxgalteriya",
    direction3: "Qurilish va arxitektura",
    direction4: "Elektr texnikasi",
    direction5: "Avtomobilsozlik",
    direction6: "Tibbiyot texnologiyalari",
    years3: "3 yil o'qish",
    years2: "2 yil o'qish",
    admissionsBannerTitle: "2025-yil qabuli boshlandi",
    admissionsBannerDesc: "Hujjatlaringizni tayyorlab, onlayn ariza qoldiring yoki o'quv bo'limiga murojaat qiling.",
    addressTitle: "Bizning manzil",
    addressDesc: "Surxondaryo viloyati, Sho'rchi tumani",
    graduates: "Bitiruvchilar",
    teachers: "O'qituvchilar",
    partners: "Hamkorlar",
    aboutSnippetText: "Sho'rchi 3-son Texnikumi Surxondaryo viloyatidagi yetakchi kasb-hunar ta'lim muassasasi sifatida o'z faoliyatini olib bormoqda. Zamonaviy o'quv dasturlari va malakali o'qituvchilar jamoasi bilan har yili yuzlab bitiruvchilar ish bozorida munosib o'rin egallashmoqda.",
  },
  ru: {
    direction1: "Информационные технологии",
    direction2: "Экономика и бухгалтерия",
    direction3: "Строительство и архитектура",
    direction4: "Электротехника",
    direction5: "Автомобилестроение",
    direction6: "Медицинские технологии",
    years3: "3 года обучения",
    years2: "2 года обучения",
    admissionsBannerTitle: "Прием на 2025 год начался",
    admissionsBannerDesc: "Подготовьте документы и отправьте онлайн-заявку или обратитесь в учебную часть.",
    addressTitle: "Наш адрес",
    addressDesc: "Сурхандарьинская область, Шурчинский район",
    graduates: "Выпускники",
    teachers: "Преподаватели",
    partners: "Партнеры",
    aboutSnippetText: "Техникум №3 города Шурчи функционирует как ведущее профессиональное образовательное учреждение Сурхандарьинской области. Благодаря современным учебным программам и квалифицированному преподавательскому составу сотни выпускников ежегодно занимают достойное место на рынке труда.",
  },
  en: {
    direction1: "Information Technology",
    direction2: "Economics and Accounting",
    direction3: "Construction and Architecture",
    direction4: "Electrical Engineering",
    direction5: "Automotive Engineering",
    direction6: "Medical Technologies",
    years3: "3 years course",
    years2: "2 years course",
    admissionsBannerTitle: "Admissions for 2025 have started",
    admissionsBannerDesc: "Prepare your documents and submit an online application or contact the academic department.",
    addressTitle: "Our Address",
    addressDesc: "Surxondaryo region, Sho'rchi district",
    graduates: "Graduates",
    teachers: "Teachers",
    partners: "Partners",
    aboutSnippetText: "Sho'rchi District Technicum No. 3 operates as a leading vocational education institution in the Surxondaryo region. With modern curricula and a qualified team of teachers, hundreds of graduates find decent jobs in the labor market every year.",
  }
};

export default function HomePage() {
  const [news, setNews] = useState([]);
  const { lang, t } = useTheme();
  const localized = programNames[lang] || programNames.uz;

  // Typewriter effect variables
  const typewriterWords = [
    lang === 'uz' ? "Sho'rchi 3-son Texnikumi" : lang === 'ru' ? "Техникум №3 города Шурчи" : "Sho'rchi Technicum No. 3",
    lang === 'uz' ? "Kelajak Kasblari Makoni" : lang === 'ru' ? "Обитель Профессий Будущего" : "Home of Future Professions",
    lang === 'uz' ? "Professional Ta'lim Markazi" : lang === 'ru' ? "Центр Профессионального Образования" : "Center of Professional Education"
  ];
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter loop
  useEffect(() => {
    const currentWord = typewriterWords[wordIndex];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setCharIndex((prev) => prev - 1);
      }, 50);
    } else {
      timer = setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, 100);
    }

    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % typewriterWords.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, wordIndex, lang]);

  useEffect(() => {
    api.get('/announcements')
      .then(res => setNews(res.data))
      .catch(() => {});
  }, []);

  const statsList = [
    { label: t.students, value: "1 200+", icon: Users },
    { label: t.directions, value: "12", icon: Award },
    { label: t.experience, value: "25+", icon: Clock },
  ];



  const testimonials = [
    { id: 1, name: "Jasur Jumaboyev", job: lang === 'uz' ? "IT Mutaxassis" : lang === 'ru' ? "IT Специалист" : "IT Specialist", text: lang === 'uz' ? "Texnikumda olgan bilimlarim bugun mening muvaffaqiyatim poydevori bo'ldi." : lang === 'ru' ? "Знания, полученные в техникуме, стали основой моего сегодняшнего успеха." : "The knowledge I gained at the technicum became the foundation of my success today.", avatar: "https://i.pravatar.cc/80?u=1" },
    { id: 2, name: "Madina Aliyeva", job: lang === 'uz' ? "Buxgalter" : lang === 'ru' ? "Бухгалтер" : "Accountant", text: lang === 'uz' ? "Amaliyot darslari juda kuchli o'tiladi, o'qishni bitirmasdanoq ish topishga muvaffaq bo'ldim." : lang === 'ru' ? "Практические занятия проходят на высшем уровне, мне удалось найти работу еще до окончания учебы." : "Practical classes are conducted very well, I managed to find a job even before graduating.", avatar: "https://i.pravatar.cc/80?u=2" },
    { id: 3, name: "Sardor Ikromov", job: lang === 'uz' ? "Arxitektor" : lang === 'ru' ? "Архитектор" : "Architect", text: lang === 'uz' ? "Zamonaviy sharoitlar va malakali o'qituvchilar meni doim rivojlantirib boradi." : lang === 'ru' ? "Современные условия и квалифицированные преподаватели всегда мотивируют меня развиваться." : "Modern conditions and qualified teachers always keep me developing.", avatar: "https://i.pravatar.cc/80?u=3" },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen transition-colors duration-500">

      {/* ══ HERO SECTION WITH SEAMLESS BLENDED BACKGROUND ══ */}
      <section className="relative bg-[#07132c] dark:bg-slate-950 text-white overflow-hidden py-20 lg:py-28 transition-colors duration-500">
        
        {/* Building Background Photo - Clearly Visible with Text Contrast Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src="/texnikum-building.jpg"
            alt="Sho'rchi 3-son Texnikumi"
            className="w-full h-full object-cover object-center scale-100 opacity-80 dark:opacity-65"
          />
          {/* Balanced gradient overlay: darker on the left for text readability, clearer on the building, smooth fade at bottom */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#07132c]/95 via-[#07132c]/75 to-[#07132c]/40 dark:from-slate-950/95 dark:via-slate-950/80 dark:to-slate-950/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07132c] via-transparent to-transparent dark:from-slate-950" />
        </div>
        
        {/* Soft Background Glow Ornaments */}
        <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-blue-600/15 blur-[120px] pointer-events-none animate-glow" />
        <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-amber-500/10 blur-[120px] pointer-events-none animate-glow" />
        
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            <div>
              <div className="inline-flex items-center gap-2 mb-6 bg-white/5 border border-white/10 dark:bg-slate-900/40 dark:border-slate-800 px-4 py-2 rounded-2xl backdrop-blur-md">
                <img src="/ministry-logo.png" alt="OTV" className="w-6 h-6 object-contain" />
                <span className="text-blue-300 dark:text-amber-400 text-xs font-bold uppercase tracking-[0.15em]">
                  {lang === 'uz' ? "Oliy ta'lim vazirligi tizimida" : lang === 'ru' ? "В системе Министерства высшего образования" : "Under the Ministry of Higher Education"}
                </span>
              </div>

              {/* Dynamic Typewriter Heading */}
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight min-h-[100px] sm:min-h-[140px] md:min-h-[180px]">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300">
                  {typewriterWords[wordIndex].substring(0, charIndex)}
                </span>
                <span className="text-amber-400 font-normal animate-pulse">|</span>
              </h1>

              <p className="text-slate-300 dark:text-slate-400 text-base md:text-lg leading-relaxed mb-10 max-w-lg">
                {t.heroDesc}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/admission" className="btn-gold px-8 py-3.5 shadow-lg shadow-amber-500/10">
                  {t.applyBtn} <ArrowRight size={16} />
                </Link>
                <Link to="/programs" className="btn-outline border-white/20 text-white hover:bg-white hover:text-slate-900 dark:hover:bg-amber-400 dark:hover:border-amber-400 dark:border-slate-800">
                  {t.viewPrograms}
                </Link>
              </div>
            </div>

            {/* Premium Stat Boxes — horizontal scroll on mobile */}
            <div className="flex lg:grid lg:grid-cols-3 gap-4 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
              {statsList.map(({ label, value, icon: Icon }) => (
                <div key={label} className="bg-white/5 dark:bg-slate-900/40 border border-white/10 dark:border-slate-800 rounded-3xl p-5 lg:p-6 text-center hover:bg-white/10 dark:hover:bg-slate-800 transition-all duration-300 hover:border-amber-400/30 flex-shrink-0 w-36 sm:w-auto lg:w-auto">
                  <Icon size={24} className="text-amber-400 mx-auto mb-3" />
                  <div className="text-2xl md:text-3xl lg:text-4xl font-extrabold mb-1 tracking-tight">{value}</div>
                  <div className="text-slate-300 dark:text-slate-400 text-[9px] md:text-xs font-bold uppercase tracking-widest">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ PARTNERS MARQUEE (REPLACED QUICK ACCESS ITEMS) ══ */}
      <section className="bg-slate-100/60 dark:bg-slate-900/60 border-b border-slate-200/50 dark:border-slate-800/80 py-8 overflow-hidden">
        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-slate-100/60 dark:from-slate-900/60 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-slate-100/60 dark:from-slate-900/60 to-transparent z-10 pointer-events-none" />
          {/* Scrolling strip */}
          <div className="flex" style={{ overflow: 'hidden' }}>
            <div className="flex gap-8 items-center animate-marquee" style={{ width: 'max-content' }}>
              {[...partnersList, ...partnersList].map((p, i) => (
                <a
                  key={i}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-shrink-0 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl px-6 py-4 flex flex-col items-center gap-2 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 group min-w-[150px]"
                >
                  <img
                    src={p.logo}
                    alt={p.name}
                    className="h-10 max-w-[90px] object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
                    onError={e => { e.target.src = 'https://placehold.co/100x40?text=LOGO'; }}
                  />
                  <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest text-center leading-tight line-clamp-2 max-w-[110px]">{p.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ PROGRAMS SECTION ══ */}
      <section className="bg-white dark:bg-slate-900 border-y border-slate-200/60 dark:border-slate-800/80 py-16 transition-colors duration-500">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="section-label">{t.programs_title}</span>
              <h2 className="section-title mb-0">{t.programs_sub}</h2>
            </div>
            <Link to="/programs" className="hidden sm:flex items-center gap-1 text-sm text-primary-900 dark:text-amber-400 font-extrabold hover:underline">
              {t.seeAll} <ChevronRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {programsList.map((p) => (
              <Link key={p.id} to={`/programs/${p.id}`}
                className="card p-6 group flex items-start gap-5">
                <div className="w-12 h-12 bg-primary-50 dark:bg-slate-800 border border-primary-100 dark:border-slate-700 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary-900 dark:group-hover:bg-amber-400 transition-all duration-300">
                  <p.icon size={20} className="text-primary-700 dark:text-amber-400 group-hover:text-white dark:group-hover:text-slate-900 transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-primary-900 dark:group-hover:text-amber-400 text-sm md:text-base leading-snug mb-2.5 transition-colors">{localized[p.nameKey]}</h3>
                  <div className="flex items-center gap-4 text-xs text-slate-400 dark:text-slate-400 font-medium">
                    <span className="flex items-center gap-1"><Clock size={12} /> {p.id % 2 === 0 ? localized.years2 : localized.years3}</span>
                    <span className="flex items-center gap-1"><Users size={12} /> {p.students}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ NEWS SECTION ══ */}
      <section className="py-16">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="section-label">{t.news_title}</span>
              <h2 className="section-title mb-0">{t.news_sub}</h2>
            </div>
            <Link to="/news" className="hidden sm:flex items-center gap-1 text-sm text-primary-900 dark:text-amber-400 font-extrabold hover:underline">
              {t.seeAll} <ChevronRight size={16} />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {news.slice(0, 3).map((n) => {
              const imageUrls = n.imageUrl ? n.imageUrl.split(',').map(url => url.trim()).filter(Boolean) : [];
              const firstImage = imageUrls[0] || '';
              return (
                <Link key={n.id} to={`/news#news-${n.id}`} className="card overflow-hidden flex flex-col group">
                  {firstImage && (
                    <div className="h-48 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <img src={firstImage} alt={n.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="badge badge-blue mb-4 self-start">{n.category || (lang === 'uz' ? "Yangilik" : lang === 'ru' ? "Новость" : "News")}</span>
                    <h3 className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-primary-900 dark:group-hover:text-amber-400 transition-colors text-sm md:text-base leading-snug mb-auto">{n.title}</h3>
                    <p className="text-slate-400 dark:text-slate-400 text-xs font-semibold mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                      {new Date(n.publishedAt).toLocaleDateString(lang === 'uz' ? 'uz-UZ' : lang === 'ru' ? 'ru-RU' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                </Link>
              );
            })}
            {news.length === 0 && (
              <p className="text-slate-400 dark:text-slate-400 col-span-3 py-16 text-center text-sm font-medium">{t.noNews}</p>
            )}
          </div>
        </div>
      </section>

      {/* ══ ABOUT SNIPPET ══ */}
      <section className="bg-white dark:bg-slate-900 border-y border-slate-200/60 dark:border-slate-800/80 py-16 transition-colors duration-500">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-label">{t.about}</span>
              <h2 className="section-title">{t.about_snippet}</h2>
              <p className="text-slate-500 dark:text-slate-300 leading-relaxed mb-8 text-sm md:text-base">
                {localized.aboutSnippetText}
              </p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { l: localized.graduates, v: "5 000+" },
                  { l: localized.teachers, v: "80+" },
                  { l: localized.partners, v: "30+" },
                ].map(item => (
                  <div key={item.l} className="border border-slate-200 dark:border-slate-800 rounded-2xl px-5 py-4 text-center bg-slate-50/50 dark:bg-slate-800/50">
                    <div className="text-xl font-extrabold text-primary-900 dark:text-amber-400 mb-1">{item.v}</div>
                    <div className="text-xs text-slate-400 dark:text-slate-400 font-bold uppercase tracking-wider">{item.l}</div>
                  </div>
                ))}
              </div>
              <Link to="/about" className="btn-primary px-8">
                {lang === 'uz' ? "Batafsil ma'lumot" : lang === 'ru' ? "Подробнее" : "Learn More"} <ArrowRight size={16} />
              </Link>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-8 flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary-100 dark:bg-slate-700 text-primary-700 dark:text-amber-400 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-base">{localized.addressTitle}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{localized.addressDesc}</p>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden h-52 bg-slate-200 dark:bg-slate-700 border border-slate-200/50 dark:border-slate-700/50">
                <iframe
                  title="Joylashuv"
                  src="https://www.google.com/maps?q=Sho'rchi,+Surxondaryo&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <a href="tel:+998752340000" className="flex items-center gap-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl p-3 sm:p-4 text-slate-700 dark:text-slate-200 hover:border-primary-400 dark:hover:border-amber-400 transition-colors font-semibold text-sm">
                  <Phone size={16} className="text-primary-700 dark:text-amber-400 flex-shrink-0" />
                  <span className="truncate">+998 75 234-00-00</span>
                </a>
                <Link to="/contact" className="flex items-center gap-2 bg-[#0b1b3d] dark:bg-slate-900 text-white rounded-xl p-3 sm:p-4 hover:opacity-95 transition-all font-semibold justify-center shadow-md shadow-primary-900/10">
                  {t.contact} <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* ══ CTA BANNER ══ */}
      <section className="bg-[#0b1b3d] dark:bg-slate-900 text-white py-14 transition-colors duration-500 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-blue-600/10 blur-[80px] pointer-events-none" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold mb-3 tracking-tight">{localized.admissionsBannerTitle}</h2>
            <p className="text-slate-300 dark:text-slate-400 text-sm md:text-base">{localized.admissionsBannerDesc}</p>
          </div>
          <div className="flex flex-wrap gap-4 flex-shrink-0">
            <Link to="/admission" className="btn-gold px-8 whitespace-nowrap">
              {t.applyBtn} <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn-white px-8 whitespace-nowrap">
              {t.contact}
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
