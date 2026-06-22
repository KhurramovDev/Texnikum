import { useParams, Link, useNavigate } from 'react-router-dom';
import { Clock, Users, ChevronRight, ArrowLeft, CheckCircle, GraduationCap, Briefcase, BookOpen, FileText } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const programDetailsTr = {
  uz: {
    home: "Bosh sahifa",
    programs: "Yo'nalishlar",
    back: "Orqaga qaytish",
    notFound: "Yo'nalish topilmadi",
    notFoundDesc: "Kechirasiz, siz qidirayotgan sahifa mavjud emas yoki o'chirib tashlangan.",
    backToPrograms: "Yo'nalishlarga qaytish",
    badge: "Kasbiy yo'nalish",
    studyDuration: "O'qish muddati:",
    studentsCount: "Talabalar soni:",
    applyNow: "Hoziroq ariza berish",
    descTitle: "Yo'nalish tavsifi",
    descBodyExtra: "Bitiruvchilarimiz zamonaviy talablar darajasida bilim olib, sohaning yetakchi mutaxassislari bo'lib yetishadilar. O'quv jarayonida nazariy bilimlar bevosita amaliyot bilan mustahkamlanadi.",
    subjectsTitle: "Asosiy fanlar",
    careerFuture: "Kelajakda kim bo'lasiz?",
    demandLevel: "Talab darajasi",
    demandDesc: "Ushbu mutaxassislik bo'yicha bitiruvchilarga bo'lgan talab juda yuqori.",
    applyTitle: "Hujjat topshirish",
    applyDesc: "Onlayn ariza topshirish orqali texnikum talabasiga aylaning. Kerakli hujjatlar:",
    doc1: "Pasport yoki ID karta (nusxa)",
    doc2: "Attestat yoki diplom",
    doc3: "3.5x4.5 o'lchamdagi rasm (6 dona)",
    doc4: "Tibbiy ma'lumotnoma (086)",
    fillForm: "Ariza formasini to'ldirish",
    otherTitle: "Boshqa yo'nalishlar",
    otherDesc: "Sizni qiziqtirishi mumkin bo'lgan boshqa sohalar",
    all: "Barchasi",
    programData: {
      1: { name: "Axborot texnologiyalari", duration: "3 yil", students: 120, icon: "💻",
        desc: "Ushbu yo'nalish talabalarni zamonaviy axborot texnologiyalari sohasida keng qamrovli bilim va ko'nikmalar bilan qurollantiradi. Dasturlash tillari, tarmoq infratuzilmasi, ma'lumotlar bazasi va kiberxavfsizlik asoslari o'rgatiladi.",
        subjects: ["Python dasturlash", "Web texnologiyalari", "Ma'lumotlar bazasi", "Tarmoq asoslari", "Kiberxavfsizlik", "Linux/Windows server"],
        careers: ["Dasturchi", "Tarmoq muhandisi", "IT-mutaxassis", "Tizim administratori", "Web ishlab chiquvchi"] },
      2: { name: "Iqtisodiyot va buxgalteriya", duration: "3 yil", students: 95, icon: "📊",
        desc: "Moliyaviy hisobot, iqtisodiy tahlil va buxgalteriya hisobi bo'yicha chuqur bilim beriladi. 1C dasturi, soliq qonunchilik va audit asoslari o'rgatiladi.",
        subjects: ["Buxgalteriya hisobi", "Soliqlar va soliqqa tortish", "1C: Buxgalteriya", "Moliyaviy tahlil", "Audit", "Iqtisodiy statistika"],
        careers: ["Buxgalter", "Iqtisodchi", "Moliyachi", "Auditor", "Soliq maslahatchisi"] },
      3: { name: "Qurilish va arxitektura", duration: "3 yil", students: 80, icon: "🏗️",
        desc: "Binolar va inshootlarni loyihalash, qurilish texnologiyalari va arxitektura asoslari o'rgatiladi. AutoCAD va BIM texnologiyalari bilan ishlash ko'nikmalari shakllantiriladi.",
        subjects: ["Arxitektura loyihalash", "AutoCAD", "Qurilish materialshunoslik", "Muhandislik grafika", "Beton konstruksiyalar", "Qurilish iqtisodiyoti"],
        careers: ["Qurilish muhandisi", "Arxitektor", "Prorab", "Smeta muhandisi", "Loyiha menejeri"] },
      4: { name: "Elektr texnikasi", duration: "2 yil", students: 70, icon: "⚡",
        desc: "Elektr qurilmalari, avtomatika tizimlari va elektr ta'minoti infratuzilmasini loyihalash va ta'mirlash ko'nikmalari beriladi.",
        subjects: ["Elektrotexnika asoslari", "Elektr qurilmalari", "Avtomatika", "PLC dasturlash", "Elektr ta'minot tizimlari", "Xavfsizlik texnikasi"],
        careers: ["Elektrik", "Avtomatikachi", "Muhandis-elektrik", "Texnik xizmat mutaxassisi"] },
      5: { name: "Avtomobilsozlik", duration: "2 yil", students: 65, icon: "🚗",
        desc: "Avtomobillarni ta'mirlash, texnik diagnostika va texnik xizmat ko'rsatish bo'yicha amaliy ko'nikmalar shakllantiriladi.",
        subjects: ["Dvigatel texnologiyasi", "Avtomobil elektrikasi", "Kompyuter diagnostika", "Transmissiya", "Gidravlik tizimlar", "Avtomobil konstruksiyasi"],
        careers: ["Usta-mexanik", "Diagnostikachi", "Servis menejeri", "Ta'mirlash muhandisi"] },
      6: { name: "Tibbiyot texnologiyalari", duration: "3 yil", students: 55, icon: "🏥",
        desc: "Tibbiy asbob-uskunalar bilan ishlash, hamshiralik va tibbiy laboratoriya asoslari o'rgatiladi.",
        subjects: ["Anatomiya va fiziologiya", "Tibbiy asbob-uskunalar", "Hamshiralik parvarishi", "Lab. tekshiruvlar", "Sanitariya va gigiyena", "Birinchi yordam"],
        careers: ["Hamshira", "Lab. texnigi", "Tibbiy muhandis", "Sanitariya nazoratchi"] },
      7: { name: "Turizm va mehmonxona biznesi", duration: "2 yil", students: 60, icon: "✈️",
        desc: "Mehmonxona menejment, tur operatorlik, xizmat ko'rsatish standartlari va xorijiy tillar o'rgatiladi.",
        subjects: ["Turizm asoslari", "Mehmonxona menejment", "Xizmat ko'rsatish standartlari", "Ingliz tili (turizm)", "Marketing", "Geografiya"],
        careers: ["Menejer", "Gid-tarjimon", "Tur operator", "Mehmonxona menejeri"] },
      8: { name: "Pazandachilik va oziq-ovqat", duration: "2 yil", students: 50, icon: "🍽️",
        desc: "Oshpazlik mahorati, oziq-ovqat texnologiyasi, sanitariya va ovqatlanish fiziologiyasi o'rgatiladi.",
        subjects: ["Oshpazlik san'ati", "Oziq-ovqat texnologiyasi", "Sanitariya", "Menyu ishlab chiqish", "Tovar bilimi", "Restoran menejment"],
        careers: ["Oshpaz", "Texnolog", "Restoran menejeri", "Konditer"] },
    }
  },
  ru: {
    home: "Главная",
    programs: "Направления",
    back: "Назад",
    notFound: "Направление не найдено",
    notFoundDesc: "К сожалению, запрашиваемая вами страница не существует или была удалена.",
    backToPrograms: "Назад к направлениям",
    badge: "Профессиональное направление",
    studyDuration: "Срок обучения:",
    studentsCount: "Количество студентов:",
    applyNow: "Подать заявку сейчас",
    descTitle: "Описание направления",
    descBodyExtra: "Наши выпускники получают знания на уровне современных требований и становятся ведущими специалистами в своей области. В процессе обучения теоретические знания подкрепляются практикой.",
    subjectsTitle: "Основные предметы",
    careerFuture: "Кем вы станете в будущем?",
    demandLevel: "Уровень востребованности",
    demandDesc: "Спрос на выпускников по данной специальности очень высок.",
    applyTitle: "Подача документов",
    applyDesc: "Станьте студентом техникума, подав онлайн-заявку. Необходимые документы:",
    doc1: "Копия паспорта или ID-карты",
    doc2: "Аттестат или диплом",
    doc3: "Фотография 3.5х4.5 (6 штук)",
    doc4: "Медицинская справка (086)",
    fillForm: "Заполнить форму заявки",
    otherTitle: "Другие направления",
    otherDesc: "Другие области, которые могут вас заинтересовать",
    all: "Все",
    programData: {
      1: { name: "Информационные технологии", duration: "3 года", students: 120, icon: "💻",
        desc: "Данное направление дает студентам всесторонние знания и навыки в области современных информационных технологий. Обучают языкам программирования, сетевой инфраструктуре, базам данных и основам кибербезопасности.",
        subjects: ["Программирование на Python", "Веб-технологии", "Базы данных", "Основы сетей", "Кибербезопасность", "Linux/Windows сервер"],
        careers: ["Программист", "Сетевой инженер", "IT-специалист", "Системный администратор", "Веб-разработчик"] },
      2: { name: "Экономика и бухгалтерия", duration: "3 года", students: 95, icon: "📊",
        desc: "Предоставляются глубокие знания по финансовой отчетности, экономическому анализу и бухгалтерскому учету. Обучают программе 1С, налоговому законодательству и основам аудита.",
        subjects: ["Бухгалтерский учет", "Налоги и налогообложение", "1С: Бухгалтерия", "Финансовый анализ", "Аудит", "Экономическая статистика"],
        careers: ["Бухгалтер", "Экономист", "Финансист", "Аудитор", "Налоговый консультант"] },
      3: { name: "Строительство и архитектура", duration: "3 года", students: 80, icon: "🏗️",
        desc: "Обучают проектированию зданий и сооружений, строительным технологиям и основам архитектуры. Формируются навыки работы с AutoCAD и BIM технологиями.",
        subjects: ["Архитектурное проектирование", "AutoCAD", "Строительное материаловедение", "Инженерная графика", "Бетонные конструкции", "Экономика строительства"],
        careers: ["Инженер-строитель", "Архитектор", "Прораб", "Инженер-сметчик", "Руководитель проекта"] },
      4: { name: "Электротехника", duration: "2 года", students: 70, icon: "⚡",
        desc: "Предоставляются навыки проектирования и ремонта электрооборудования, систем автоматики и инфраструктуры электроснабжения.",
        subjects: ["Основы электротехники", "Электрооборудование", "Автоматика", "Программирование ПЛК", "Системы электроснабжения", "Техника безопасности"],
        careers: ["Электрик", "Специалист по автоматике", "Инженер-электрик", "Специалист по техническому обслуживанию"] },
      5: { name: "Автомобилестроение", duration: "2 года", students: 65, icon: "🚗",
        desc: "Формируются практические навыки ремонта, технической диагностики и обслуживания автомобилей.",
        subjects: ["Технология двигателей", "Автомобильная электрика", "Компьютерная диагностика", "Трансмиссия", "Гидравлические системы", "Конструкция автомобиля"],
        careers: ["Мастер-механик", "Диагност", "Сервис-менеджер", "Инженер по ремонту"] },
      6: { name: "Медицинские технологии", duration: "3 года", students: 55, icon: "🏥",
        desc: "Обучают работе с медицинским оборудованием, основам сестринского дела и медицинской лаборатории.",
        subjects: ["Анатомия и физиология", "Медицинское оборудование", "Сестринский уход", "Лабораторные исследования", "Санитария и гигиена", "Первая помощь"],
        careers: ["Медсестра / Медбрат", "Лаборант", "Медицинский инженер", "Санитарный инспектор"] },
      7: { name: "Туризм и гостиничный бизнес", duration: "2 года", students: 60, icon: "✈️",
        desc: "Обучают гостиничному менеджменту, туроператорской деятельности, стандартам обслуживания и иностранным языкам.",
        subjects: ["Основы туризма", "Гостиничный менеджмент", "Стандарты обслуживания", "Английский язык (туризм)", "Маркетинг", "География"],
        careers: ["Менеджер", "Гид-переводчик", "Туроператор", "Управляющий отелем"] },
      8: { name: "Кулинария и питание", duration: "2 года", students: 50, icon: "🍽️",
        desc: "Обучают кулинарному мастерству, пищевым технологиям, санитарии и физиологии питания.",
        subjects: ["Кулинарное искусство", "Технология пищевых продуктов", "Санитария", "Разработка меню", "Товароведение", "Ресторанный менеджмент"],
        careers: ["Повар", "Технолог", "Ресторанный менеджмент", "Кондитер"] },
    }
  },
  en: {
    home: "Home",
    programs: "Programs",
    back: "Back",
    notFound: "Program not found",
    notFoundDesc: "Sorry, the page you are looking for does not exist or has been deleted.",
    backToPrograms: "Back to programs",
    badge: "Vocational Program",
    studyDuration: "Study duration:",
    studentsCount: "Number of students:",
    applyNow: "Apply now",
    descTitle: "Program Description",
    descBodyExtra: "Our graduates receive education at the level of modern requirements and become leading specialists in the field. During the study process, theoretical knowledge is directly reinforced by practice.",
    subjectsTitle: "Core Subjects",
    careerFuture: "Who will you become in the future?",
    demandLevel: "Demand Level",
    demandDesc: "The demand for graduates in this specialty is very high.",
    applyTitle: "How to Apply",
    applyDesc: "Become a student of the technicum by submitting an online application. Required documents:",
    doc1: "Passport or ID card copy",
    doc2: "Diploma or school certificate",
    doc3: "3.5x4.5 photo (6 copies)",
    doc4: "Medical certificate (086)",
    fillForm: "Fill out the application form",
    otherTitle: "Other Programs",
    otherDesc: "Other areas that might interest you",
    all: "All",
    programData: {
      1: { name: "Information Technology", duration: "3 years", students: 120, icon: "💻",
        desc: "This program equips students with comprehensive knowledge and skills in modern information technology. Programming languages, network infrastructure, databases, and cybersecurity basics are taught.",
        subjects: ["Python programming", "Web technologies", "Databases", "Networking basics", "Cybersecurity", "Linux/Windows server"],
        careers: ["Developer", "Network engineer", "IT specialist", "System administrator", "Web developer"] },
      2: { name: "Economics & Accounting", duration: "3 years", students: 95, icon: "📊",
        desc: "Deep knowledge in financial reporting, economic analysis, and accounting is provided. 1C software, tax law, and auditing basics are taught.",
        subjects: ["Accounting", "Taxes and taxation", "1C: Accounting", "Financial analysis", "Audit", "Economic statistics"],
        careers: ["Accountant", "Economist", "Financier", "Auditor", "Tax consultant"] },
      3: { name: "Construction & Architecture", duration: "3 years", students: 80, icon: "🏗️",
        desc: "Building and structure design, construction technologies, and architectural basics are taught. Skills in AutoCAD and BIM technologies are formed.",
        subjects: ["Architectural design", "AutoCAD", "Construction materials science", "Engineering graphics", "Concrete structures", "Construction economics"],
        careers: ["Construction engineer", "Architect", "Foreman", "Estimating engineer", "Project manager"] },
      4: { name: "Electrical Engineering", duration: "2 years", students: 70, icon: "⚡",
        desc: "Skills in designing and repairing electrical equipment, automation systems, and power supply infrastructure are provided.",
        subjects: ["Electrical engineering basics", "Electrical equipment", "Automation", "PLC programming", "Power supply systems", "Safety engineering"],
        careers: ["Electrician", "Automation specialist", "Electrical engineer", "Maintenance technician"] },
      5: { name: "Automotive Engineering", duration: "2 years", students: 65, icon: "🚗",
        desc: "Practical skills in vehicle repair, diagnostics, and maintenance are formed.",
        subjects: ["Engine technology", "Automotive electrical", "Computer diagnostics", "Transmission", "Hydraulic systems", "Vehicle construction"],
        careers: ["Master mechanic", "Diagnostics specialist", "Service manager", "Repair engineer"] },
      6: { name: "Medical Technologies", duration: "3 years", students: 55, icon: "🏥",
        desc: "Training in working with medical equipment, nursing basics, and medical laboratory procedures.",
        subjects: ["Anatomy and physiology", "Medical equipment", "Nursing care", "Laboratory testing", "Sanitation and hygiene", "First aid"],
        careers: ["Nurse", "Lab technician", "Medical engineer", "Sanitary inspector"] },
      7: { name: "Tourism & Hospitality", duration: "2 years", students: 60, icon: "✈️",
        desc: "Hotel management, tour operation, service standards, and foreign languages are taught.",
        subjects: ["Tourism basics", "Hotel management", "Service standards", "English for tourism", "Marketing", "Geography"],
        careers: ["Manager", "Guide-translator", "Tour operator", "Hotel manager"] },
      8: { name: "Culinary Arts & Food", duration: "2 years", students: 50, icon: "🍽️",
        desc: "Culinary mastery, food technology, sanitation, and nutrition physiology are taught.",
        subjects: ["Culinary arts", "Food technology", "Sanitation", "Menu development", "Commodity science", "Restaurant management"],
        careers: ["Chef", "Technologist", "Restaurant manager", "Confectioner"] },
    }
  }
};

const images = {
  1: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
  2: "https://images.unsplash.com/photo-1454165833767-131438966321?auto=format&fit=crop&w=1200&q=80",
  3: "https://images.unsplash.com/photo-1503387762-592dea58ef21?auto=format&fit=crop&w=1200&q=80",
  4: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80",
  5: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80",
  6: "https://images.unsplash.com/photo-1505751172107-57322a304321?auto=format&fit=crop&w=1200&q=80",
  7: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
  8: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80",
};

export default function ProgramDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lang } = useTheme();
  const tr = programDetailsTr[lang] || programDetailsTr.uz;
  const program = tr.programData[id];

  if (!program) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
        <GraduationCap size={48} className="text-gray-300" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{tr.notFound}</h2>
      <p className="text-gray-500 mb-8">{tr.notFoundDesc}</p>
      <Link to="/programs" className="bg-primary-900 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-primary-900/20 active:scale-95 transition-all">
        {tr.backToPrograms}
      </Link>
    </div>
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs & Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-primary-900 transition-colors">{tr.home}</Link>
            <ChevronRight size={14} />
            <Link to="/programs" className="hover:text-primary-900 transition-colors">{tr.programs}</Link>
            <ChevronRight size={14} />
            <span className="text-primary-900 font-bold truncate max-w-[200px] md:max-w-none">{program.name}</span>
          </nav>
          <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-primary-900 transition-colors w-fit">
            <ArrowLeft size={16} /> {tr.back}
          </button>
        </div>
      </div>

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="relative h-[300px] md:h-[450px] rounded-[3rem] overflow-hidden shadow-2xl">
          <img src={images[id]} alt={program.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-900 via-primary-900/40 to-transparent"></div>

          <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-4xl shadow-lg border border-white/20">
                    {program.icon}
                  </div>
                  <span className="px-4 py-1.5 bg-accent text-white rounded-full text-xs font-bold tracking-widest uppercase">
                    {tr.badge}
                  </span>
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                  {program.name}
                </h1>
                <div className="flex flex-wrap gap-6 text-blue-100">
                  <div className="flex items-center gap-2">
                    <Clock size={20} className="text-accent-light" />
                    <span className="font-medium">{tr.studyDuration} <span className="text-white font-bold">{program.duration}</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={20} className="text-accent-light" />
                    <span className="font-medium">{tr.studentsCount} <span className="text-white font-bold">{program.students}+</span></span>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0">
                <Link to="/admission" className="inline-flex items-center gap-3 bg-white hover:bg-accent hover:text-white text-primary-900 px-8 py-4 rounded-2xl font-bold shadow-xl transition-all active:scale-95 group">
                  <FileText size={20} />
                  {tr.applyNow}
                  <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column: Description and Subjects */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-primary-900 mb-6 flex items-center gap-3">
                <BookOpen className="text-accent" /> {tr.descTitle}
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {program.desc}
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                {tr.descBodyExtra}
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-primary-900 mb-8 flex items-center gap-3">
                <GraduationCap className="text-accent" /> {tr.subjectsTitle}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {program.subjects.map((s, i) => (
                  <div key={i} className="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl border border-transparent hover:border-accent/30 hover:bg-white hover:shadow-md transition-all group">
                    <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                      <CheckCircle size={20} />
                    </div>
                    <span className="font-bold text-gray-700">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Careers and Sidebar info */}
          <div className="space-y-8">
            <div className="bg-primary-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full -mr-16 -mt-16 blur-2xl"></div>
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3 relative z-10">
                <Briefcase className="text-accent-light" /> {tr.careerFuture}
              </h2>
              <div className="space-y-4 relative z-10">
                {program.careers.map((c, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-white/10 rounded-2xl border border-white/10 hover:bg-white/20 transition-all">
                    <div className="w-2 h-2 rounded-full bg-accent"></div>
                    <span className="font-bold text-sm">{c}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10 p-6 bg-white/5 rounded-[2rem] border border-white/5 relative z-10">
                <p className="text-xs text-blue-200 uppercase tracking-widest font-bold mb-2">{tr.demandLevel}</p>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-accent w-[95%]"></div>
                  </div>
                  <span className="font-bold text-accent">95%</span>
                </div>
                <p className="text-[10px] text-blue-300 leading-tight">{tr.demandDesc}</p>
              </div>
            </div>

            <div className="card p-8 bg-accent/5 border-dashed border-2 border-accent/20 rounded-[2.5rem]">
              <h3 className="font-bold text-primary-900 mb-4">{tr.applyTitle}</h3>
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                {tr.applyDesc}
              </p>
              <ul className="text-xs text-gray-600 space-y-2 mb-8">
                <li className="flex gap-2">• {tr.doc1}</li>
                <li className="flex gap-2">• {tr.doc2}</li>
                <li className="flex gap-2">• {tr.doc3}</li>
                <li className="flex gap-2">• {tr.doc4}</li>
              </ul>
              <Link to="/admission" className="block text-center bg-accent text-white py-4 rounded-2xl font-bold shadow-lg shadow-accent/20 hover:bg-accent-dark transition-all">
                {tr.fillForm}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Other Programs Slider */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-primary-900 mb-2">{tr.otherTitle}</h2>
              <p className="text-gray-500">{tr.otherDesc}</p>
            </div>
            <Link to="/programs" className="text-primary-900 font-bold hover:underline">{tr.all}</Link>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {Object.keys(tr.programData).filter(k => k !== id).slice(0, 4).map((k) => {
              const otherProg = tr.programData[k];
              return (
                <Link key={k} to={`/programs/${k}`} className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group">
                  <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">{otherProg.icon}</div>
                  <h4 className="font-bold text-primary-900 text-sm mb-1">{otherProg.name}</h4>
                  <p className="text-xs text-gray-400">{otherProg.duration}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
