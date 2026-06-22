import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight, Target, Heart, CheckCircle2, ExternalLink,
  Phone, Mail, BookOpen, Briefcase, X, Users, Award,
  Car, Scissors, MonitorDot, HeartPulse, Dna
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import api from '../../api/client';
import { mediaUrl } from '../../lib/url';

// ─── Leader Modal ──────────────────────────────────────────────
function LeaderModal({ leader, onClose }) {
  if (!leader) return null;
  const photoSrc = leader.photoUrl ? mediaUrl(leader.photoUrl) : null;
  const initials = leader.fullName?.split(' ').slice(0, 2).map(n => n[0]).join('') || '?';

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden relative"
        onClick={e => e.stopPropagation()}
      >
        {/* Top gradient */}
        <div className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-blue-900 pt-12 pb-20 flex flex-col items-center overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-accent/20 rounded-full -mr-24 -mt-24 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-400/20 rounded-full -ml-16 blur-2xl" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all"
          >
            <X size={18} />
          </button>
          <div className="relative z-10">
            {photoSrc ? (
              <img
                src={photoSrc}
                alt={leader.fullName}
                className="w-32 h-32 rounded-full object-cover border-4 border-white/40 shadow-2xl"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent to-amber-300 flex items-center justify-center text-white text-4xl font-black border-4 border-white/40 shadow-2xl">
                {initials}
              </div>
            )}
          </div>
        </div>

        {/* Name card */}
        <div className="relative -mt-12 mx-6 bg-white rounded-3xl shadow-xl px-6 pt-5 pb-4 text-center">
          <h2 className="text-xl font-black text-gray-800 leading-tight">{leader.fullName}</h2>
          <p className="text-accent-dark font-bold text-sm mt-1">{leader.role}</p>
        </div>

        {/* Details */}
        <div className="px-6 py-5 space-y-3">
          {leader.subject && (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl">
              <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <BookOpen size={16} className="text-accent" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Dars beradi</p>
                <p className="text-sm font-bold text-gray-700">{leader.subject}</p>
              </div>
            </div>
          )}

          {leader.bio && (
            <div className="p-3 bg-primary-900/5 rounded-2xl">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Haqida</p>
              <p className="text-sm text-gray-600 leading-relaxed">{leader.bio}</p>
            </div>
          )}

          {(leader.phone || leader.email) && (
            <div className="flex gap-3 pt-1">
              {leader.phone && (
                <a href={`tel:${leader.phone}`}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-primary-900 text-white text-sm font-bold hover:bg-primary-800 transition-all shadow-lg shadow-primary-900/20">
                  <Phone size={16} /> Qo'ng'iroq
                </a>
              )}
              {leader.email && (
                <a href={`mailto:${leader.email}`}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-accent text-white text-sm font-bold hover:bg-accent-dark transition-all shadow-lg shadow-accent/20">
                  <Mail size={16} /> Email
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Leader Card ───────────────────────────────────────────────
function LeaderCard({ leader, onClick, isTop = false }) {
  const photoSrc = leader.photoUrl ? mediaUrl(leader.photoUrl) : null;
  const initials = leader.fullName?.split(' ').slice(0, 2).map(n => n[0]).join('') || '?';

  return (
    <div
      onClick={onClick}
      className={`group cursor-pointer bg-white rounded-3xl shadow-xl border-2 border-gray-100 hover:border-accent/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl text-center
        ${isTop ? 'p-8 w-64 mx-auto' : 'p-5 w-48 mx-auto'}`}
    >
      {isTop && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-900 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-lg">
          Rahbariyat
        </div>
      )}
      <div className="relative mb-4 mx-auto" style={{ width: isTop ? 112 : 80, height: isTop ? 112 : 80 }}>
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-900 to-accent opacity-0 group-hover:opacity-20 transition-opacity scale-110 blur-md" />
        {photoSrc ? (
          <img
            src={photoSrc}
            alt={leader.fullName}
            className="relative w-full h-full rounded-full object-cover border-4 border-white shadow-xl group-hover:border-accent transition-all duration-300"
          />
        ) : (
          <div className="relative w-full h-full rounded-full bg-gradient-to-br from-accent to-amber-300 flex items-center justify-center text-white font-black border-4 border-white shadow-xl group-hover:border-accent transition-all duration-300"
            style={{ fontSize: isTop ? '2rem' : '1.5rem' }}>
            {initials}
          </div>
        )}
      </div>
      <h3 className={`font-bold text-primary-900 mb-1 leading-tight ${isTop ? 'text-base' : 'text-sm'}`}>{leader.fullName}</h3>
      <p className="text-accent-dark font-black text-[10px] uppercase tracking-widest mb-3 leading-tight">{leader.role}</p>
      <button className="w-full py-2 rounded-xl bg-primary-900/5 group-hover:bg-primary-900 text-primary-900 group-hover:text-white text-xs font-black tracking-wide transition-all duration-300 flex items-center justify-center gap-1">
        Batafsil <ChevronRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  );
}

const partners = [
  { name: "Surxondaryo viloyati hokimligi", logo: "/surxandaryo-hokimligi.jpg", url: "https://surxondaryo.uz" },
  { name: "O'zbekiston Temir Yo'llari",    logo: "/temir-yollar.png", url: "https://railway.uz" },
  { name: "Shurtan Gaz Kimyo Majmuasi",    logo: "/shortan-gaz.png", url: "https://sgcc.uz" },
  { name: "O'zbekneftgaz",                 logo: "/uzbgaz.png", url: "https://ung.uz" },
  { name: "Bandlik va kambag'allikni qisqartirish vazirligi", logo: "/bandlik-vazirligi.jfif", url: "https://mehnat.uz" },
  { name: "IT Park Uzbekistan",            logo: "/it-uzb.png", url: "https://it-park.uz" },
];

// ─── Education directions data ─────────────────────────────────
const educationDirs = [
  { icon: HeartPulse,  color: 'text-red-500',    bg: 'bg-red-50',    name: 'Veterinariya-medisinasi', dual: false },
  { icon: Car,         color: 'text-blue-600',   bg: 'bg-blue-50',   name: 'Avtomobillarni ta\'mirlash va texnik xizmat (DUAL)', dual: true },
  { icon: Car,         color: 'text-sky-500',    bg: 'bg-sky-50',    name: 'Avtomobillarni ta\'mirlash va texnik xizmat', dual: false },
  { icon: MonitorDot,  color: 'text-violet-600', bg: 'bg-violet-50', name: 'Raqamli axborotlarni qayta ishlash ustasi', dual: false },
  { icon: Scissors,    color: 'text-pink-500',   bg: 'bg-pink-50',   name: 'Tikuvchi', dual: false },
];

const aboutTr = {
  uz: {
    breadcrumbHome: "Bosh sahifa",
    breadcrumbAbout: "Texnikum haqida",
    heroTitle: "Biz haqimizda",
    heroTitleAccent: "bilib oling",
    heroDesc: "Sho'rchi 3-son Texnikumi — Termiz Davlat Universiteti birikmasi. Oqqo'rg'on mahallasi, Sho'rchi tumani.",
    historyLabel: "Tarix va Kelajak",
    historyTitle: "Sifatli ta'lim — farovon kelajak asosi",
    historyBody: "Sho'rchi tuman 3-son texnikumi 2010-yilda qurilgan. Sho'rchi tumani Oqqo'rg'on MFY Mustaqillik ko'chasi 73-uyda joylashgan. Quvvati 435 o'rinli, maydoni 3,2 ga. O'quv binosi 1 ta, sinf xonalari 17 ta, laboratoriya xonalari 3 ta, sport zal 1 ta, kutubxona 1 ta (kitoblar fondi 9330 dona). Transport: 1 ta Damas, 2 ta Matiz, 1 ta Isuzu yuk mashinasi. Biz nafaqat nazariy bilim, balki real sanoat korxonalarida amaliyot o'tash va dual ta'lim imkonini ham beramiz.",
    valuesTitle: ["Sifatli Ta'lim", "Amaliy Tajriba", "Talabalar Markazda"],
    valuesDesc: ["Zamonaviy standartlar asosida dars o'tamiz", "Nazariyani amaliyot bilan mustahkamlaymiz", "Har bir talabaning rivoji biz uchun muhim"],
    yearsExp: "Yillik tajriba",
    directionsLabel: "Ta'lim Yo'nalishlari",
    directionsTitle: "Kasbiy Ta'lim Yo'nalishlari",
    dualTag: "DUAL",
    dualSectionLabel: "Dual Ta'lim",
    dualSectionTitle: "Dual Ta'lim Dasturi",
    dualBody: "'Avtomobillarni ta'mirlash va unga texnik xizmat ko'rsatish' yo'nalishi bo'yicha dual ta'lim yo'lga qo'yilgan. Dual ta'limdagi o'quvchilar soni: 30 nafar. Tuzilgan shartnomalar soni: 23 ta. O'quvchilar 3 kun nazariy ta'lim olishadi, 3 kun korxona va tashkilotlarda ish jarayonlarida ishtirok etishadi.",
    dualPlanned: "Rejalashtirilayotgan yo'nalishlar: Tikuvchilik va Avtomobil ta'miri (DUAL). Qabul qilinadigan o'quvchilar va shartnomalar soni: 50-60 ta.",
    orgLabel: "Tashkiliy tuzilma",
    orgTitle: "Rahbariyat Jamoasi",
    orgDesc: "Muassasamizni boshqaradigan tajribali rahbariyat jamoasi. Batafsil ma'lumot uchun kartochkani bosing.",
    partnerLabel: "Hamkorlik",
    partnerTitle: "Ishonchli Hamkorlarimiz",
    partnerDesc: "Talabalarimiz amaliyot o'taydigan va bitirgach ish bilan ta'minlanadigan yetakchi korxonalar va davlat tashkilotlari",
    ctaTitle: "Kelajak sari birinchi qadamni qo'ying",
    ctaDesc: "Siz ham nufuzli korxonalarda ishlashni orzu qilsangiz, bizning texnikumga hujjat topshiring.",
    ctaBtn: "Qabulga ariza berish",
    incomeLabel: "Qo'shimcha Daromad",
    incomeTitle: "Qo'shimcha Daromad Manbalari",
    incomeItems: ["Issiqxona (limon)", "Ko'chatchilik (terak, atirgul)", "Baliqchilik", "Tikuvchilik"],
  },
  ru: {
    breadcrumbHome: "Главная",
    breadcrumbAbout: "О техникуме",
    heroTitle: "Узнайте о нас",
    heroTitleAccent: "подробнее",
    heroDesc: "Техникум №3 г. Шурчи — филиал Термезского государственного университета.",
    historyLabel: "История и Будущее",
    historyTitle: "Качественное образование — основа процветающего будущего",
    historyBody: "Шурчинский техникум №3 построен в 2010 году. Расположен по адресу: Шурчинский район, МФЙ Оккургон, ул. Мустакиллик, 73. Вместимость 435 мест, площадь 3,2 га. Учебных корпусов: 1, классных комнат: 17, лабораторий: 3, спортзал, библиотека (9330 книг). Транспорт: Damas, 2×Matiz, грузовой Isuzu. Мы даём не только теоретические знания, но и возможность проходить практику по программе дуального обучения.",
    valuesTitle: ["Качественное образование", "Практический опыт", "Студенты в центре"],
    valuesDesc: ["Преподаём по современным стандартам", "Подкрепляем теорию практикой", "Развитие каждого студента важно для нас"],
    yearsExp: "Лет опыта",
    directionsLabel: "Направления обучения",
    directionsTitle: "Профессиональные направления",
    dualTag: "DUAL",
    dualSectionLabel: "Дуальное обучение",
    dualSectionTitle: "Программа Дуального Обучения",
    dualBody: "Дуальное обучение по направлению 'Ремонт и техническое обслуживание автомобилей'. Студентов на дуальном обучении: 30 чел. Договоров: 23. Студенты 3 дня получают теоретические знания, 3 дня — проходят практику на предприятиях.",
    dualPlanned: "Планируемые направления: Швейное дело и Ремонт автомобилей (DUAL). Количество мест: 50-60.",
    orgLabel: "Организационная структура",
    orgTitle: "Команда руководства",
    orgDesc: "Опытная команда руководства нашего учреждения. Нажмите на карточку для подробной информации.",
    partnerLabel: "Партнёрство",
    partnerTitle: "Наши надёжные партнёры",
    partnerDesc: "Ведущие предприятия и государственные организации",
    ctaTitle: "Сделайте первый шаг к будущему",
    ctaDesc: "Если вы мечтаете работать в престижных компаниях, подайте документы в наш техникум.",
    ctaBtn: "Подать заявку",
    incomeLabel: "Дополнительный доход",
    incomeTitle: "Источники дополнительного дохода",
    incomeItems: ["Теплица (лимон)", "Питомник (тополь, роза)", "Рыбоводство", "Швейное дело"],
  },
  en: {
    breadcrumbHome: "Home",
    breadcrumbAbout: "About Us",
    heroTitle: "Learn About Us",
    heroTitleAccent: "in detail",
    heroDesc: "Sho'rchi Technicum No. 3 — affiliated with Termez State University.",
    historyLabel: "History & Future",
    historyTitle: "Quality Education — Foundation of a Prosperous Future",
    historyBody: "Sho'rchi District Technicum No.3 was built in 2010. Located at 73 Mustaqillik St, Oqqo'rg'on MFY, Sho'rchi District. Capacity: 435 seats, area: 3.2 ha. 1 academic building, 17 classrooms, 3 laboratories, sports hall, library (9330 books). Transport: Damas, 2×Matiz, Isuzu truck. We provide theoretical and practical dual-education programs.",
    valuesTitle: ["Quality Education", "Practical Experience", "Students First"],
    valuesDesc: ["We teach according to modern standards", "We reinforce theory with practice", "Every student's development matters to us"],
    yearsExp: "Years Experience",
    directionsLabel: "Education Directions",
    directionsTitle: "Professional Training Directions",
    dualTag: "DUAL",
    dualSectionLabel: "Dual Education",
    dualSectionTitle: "Dual Education Programme",
    dualBody: "Dual education is organized in 'Automobile Repair and Maintenance'. Students in dual program: 30. Contracts signed: 23. Students study 3 days in class and 3 days practice at enterprises.",
    dualPlanned: "Planned directions: Sewing and Automobile Repair (DUAL). Planned seats: 50-60.",
    orgLabel: "Organizational Structure",
    orgTitle: "Leadership Team",
    orgDesc: "Experienced leadership team managing our institution. Click on a card for detailed information.",
    partnerLabel: "Partnership",
    partnerTitle: "Our Trusted Partners",
    partnerDesc: "Leading enterprises and government organizations",
    ctaTitle: "Take the First Step Towards Your Future",
    ctaDesc: "If you dream of working at prestigious companies, submit your documents to our technicum.",
    ctaBtn: "Apply for Admission",
    incomeLabel: "Additional Income",
    incomeTitle: "Additional Income Sources",
    incomeItems: ["Greenhouse (lemon)", "Nursery (poplar, rose)", "Fish farming", "Sewing"],
  }
};

export default function AboutPage() {
  const { lang } = useTheme();
  const tr = aboutTr[lang] || aboutTr.uz;
  const [leaders, setLeaders] = useState([]);
  const [selectedLeader, setSelectedLeader] = useState(null);
  const [loadingLeaders, setLoadingLeaders] = useState(true);

  useEffect(() => {
    api.get('/leaders')
      .then(r => setLeaders(r.data))
      .catch(() => setLeaders([]))
      .finally(() => setLoadingLeaders(false));
  }, []);

  // ESC to close modal
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setSelectedLeader(null); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const valuesData = [
    { title: tr.valuesTitle[0], desc: tr.valuesDesc[0], icon: CheckCircle2 },
    { title: tr.valuesTitle[1], desc: tr.valuesDesc[1], icon: Target },
    { title: tr.valuesTitle[2], desc: tr.valuesDesc[2], icon: Heart },
  ];

  // Director is first (sortOrder=0), rest are deputies
  const director = leaders.find(l => l.sortOrder === 0);
  const deputies = leaders.filter(l => l.sortOrder !== 0);

  return (
    <div className="bg-white">
      {/* Leader Modal */}
      {selectedLeader && <LeaderModal leader={selectedLeader} onClose={() => setSelectedLeader(null)} />}

      {/* Hero Section */}
      <section className="relative bg-primary-900 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full -mr-48 -mt-48 blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
          <nav className="flex items-center justify-center md:justify-start gap-2 text-sm text-blue-300 mb-6">
            <Link to="/" className="hover:text-white transition-colors">{tr.breadcrumbHome}</Link>
            <ChevronRight size={14} />
            <span className="text-white font-medium">{tr.breadcrumbAbout}</span>
          </nav>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <img src="/ministry-logo.png" alt="OTV Logo" className="w-24 h-24 md:w-32 md:h-32 object-contain bg-white p-4 rounded-3xl shadow-2xl" />
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
                {tr.heroTitle} <span className="text-accent">{tr.heroTitleAccent}</span>
              </h1>
              <p className="text-blue-100 text-lg md:text-xl leading-relaxed">
                {tr.heroDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Overview */}
      <section id="info" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80"
              alt="Bino"
              className="rounded-[3rem] shadow-2xl w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-accent p-8 rounded-[2.5rem] shadow-2xl text-white hidden md:block">
              <p className="text-4xl font-black">15+</p>
              <p className="text-xs font-bold uppercase tracking-widest">{tr.yearsExp}</p>
            </div>
          </div>
          <div className="space-y-8">
            <div>
              <span className="text-accent-dark font-bold text-sm tracking-[0.2em] uppercase mb-4 block">{tr.historyLabel}</span>
              <h2 className="text-4xl font-black text-primary-900 leading-tight">{tr.historyTitle}</h2>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">
              {tr.historyBody}
            </p>
          {/* Stats */}
            <div className="flex sm:grid sm:grid-cols-3 gap-3 sm:gap-4 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
              {[
                { val: '485', label: 'O\'quvchi', icon: Users },
                { val: '79', label: 'Xodim', icon: Briefcase },
                { val: '5', label: 'Yo\'nalish', icon: Award },
              ].map((s, i) => (
                <div key={i} className="text-center p-4 bg-gray-50 rounded-2xl flex-shrink-0 min-w-[110px] sm:min-w-0">
                  <p className="text-3xl font-black text-accent">{s.val}</p>
                  <p className="text-xs font-bold text-gray-500 mt-1 uppercase tracking-wider">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-4">
              {valuesData.map((v, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-accent/20 transition-all">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-accent">
                    <v.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary-900">{v.title}</h4>
                    <p className="text-xs text-gray-500">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Rahbariyat — anchor: #leaders ═══ */}
      <section id="leaders" className="bg-gradient-to-b from-gray-50 to-white py-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary-900/3 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-accent-dark font-bold text-sm tracking-[0.2em] uppercase mb-3 block">{tr.orgLabel}</span>
            <h2 className="text-4xl font-black text-primary-900">{tr.orgTitle}</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">{tr.orgDesc}</p>
          </div>

          {loadingLeaders ? (
            <div className="flex flex-col items-center gap-6">
              <div className="w-64 h-48 bg-gray-100 rounded-3xl animate-pulse" />
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-40 bg-gray-100 rounded-3xl animate-pulse" />
                ))}
              </div>
            </div>
          ) : leaders.length === 0 ? (
            <div className="text-center py-16 text-gray-400 font-bold">Rahbariyat ma'lumotlari mavjud emas</div>
          ) : (
            <>
              {/* Director — top level */}
              {director && (
                <div className="flex flex-col items-center mb-0">
                  <div className="relative">
                    <LeaderCard leader={director} onClick={() => setSelectedLeader(director)} isTop />
                  </div>
                  {/* vertical connector */}
                  <div className="w-0.5 h-10 bg-gray-300" />
                </div>
              )}

              {/* Horizontal connector */}
              {deputies.length > 0 && (
                <div className="relative flex justify-center mb-0">
                  <div className="w-2/3 h-0.5 bg-gray-300" />
                </div>
              )}

              {/* Deputies */}
              {deputies.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mt-0">
                  {deputies.map((l, i) => (
                    <div key={l.id} className="flex flex-col items-center" style={{ animationDelay: `${i * 100}ms` }}>
                      <div className="w-0.5 h-8 bg-gray-300" />
                      <LeaderCard leader={l} onClick={() => setSelectedLeader(l)} />
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Education Directions */}
      <section id="directions" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center mb-12">
          <span className="text-accent-dark font-bold text-sm tracking-[0.2em] uppercase mb-3 block">{tr.directionsLabel}</span>
          <h2 className="text-4xl font-black text-primary-900">{tr.directionsTitle}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {educationDirs.map((d, i) => (
            <div key={i} className={`flex items-center gap-4 p-5 bg-white rounded-2xl shadow-sm border-2 border-transparent hover:border-accent/20 transition-all hover:-translate-y-1 hover:shadow-lg`}>
              <div className={`w-14 h-14 ${d.bg} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                <d.icon size={28} className={d.color} />
              </div>
              <div className="flex-1">
                <p className="font-bold text-primary-900 text-sm leading-snug">{d.name}</p>
                {d.dual && (
                  <span className="inline-block mt-1 text-[10px] font-black px-2 py-0.5 rounded-full bg-accent text-white uppercase tracking-wider">{tr.dualTag}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Dual Education Box */}
        <div className="bg-gradient-to-br from-primary-900 to-blue-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="relative z-10">
            <span className="text-accent font-bold text-sm tracking-[0.2em] uppercase mb-2 block">{tr.dualSectionLabel}</span>
            <h3 className="text-2xl md:text-3xl font-black mb-4">{tr.dualSectionTitle}</h3>
            <p className="text-blue-100 leading-relaxed mb-4">{tr.dualBody}</p>
            <p className="text-blue-200 text-sm leading-relaxed border-t border-white/10 pt-4">{tr.dualPlanned}</p>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section id="partners" className="bg-gray-50 py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-accent-dark font-bold text-sm tracking-[0.2em] uppercase mb-3 block">{tr.partnerLabel}</span>
            <h2 className="text-4xl font-black text-primary-900 mb-4">{tr.partnerTitle}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{tr.partnerDesc}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {partners.map((p, i) => (
              <a
                key={i}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center group hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="h-16 flex items-center justify-center mb-4">
                  <img
                    src={p.logo}
                    alt={p.name}
                    className="max-h-full max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
                    onError={(e) => { e.target.src = 'https://placehold.co/150x60?text=LOGO'; }}
                  />
                </div>
                <p className="text-[10px] font-bold text-gray-400 group-hover:text-primary-900 transition-colors uppercase leading-tight line-clamp-2">{p.name}</p>
                <ExternalLink size={12} className="mt-2 text-gray-300 group-hover:text-accent opacity-0 group-hover:opacity-100 transition-all" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-primary-900 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black mb-6">{tr.ctaTitle}</h2>
            <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">{tr.ctaDesc}</p>
            <Link to="/admission" className="inline-flex items-center gap-3 bg-accent hover:bg-accent-dark text-white px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-accent/20 active:scale-95">
              {tr.ctaBtn} <ChevronRight size={24} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
