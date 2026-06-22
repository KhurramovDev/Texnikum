import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, ArrowRight, ChevronRight, Search, BookOpen, GraduationCap, Briefcase } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const programsTr = {
  uz: {
    home: "Bosh sahifa", page: "Yo'nalishlar",
    heroTitle: "Ta'lim yo'nalishlari",
    heroDesc: "Kelajagingizni belgilaydigan eng zamonaviy va talab yuqori bo'lgan kasblarni tanlang. Bizda nazariya va amaliyot uyg'unligi kafolatlanadi.",
    searchPlaceholder: "Yo'nalish nomini qidiring...",
    categories: ["Barchasi", "Texnologiya", "Iqtisodiyot", "Sanoat", "Tibbiyot", "Xizmat ko'rsatish"],
    notFoundTitle: "Hech narsa topilmadi",
    notFoundDesc: "Qidiruv so'rovini o'zgartirib ko'ring yoki boshqa kategoriyani tanlang.",
    showAll: "Barcha yo'nalishlarni ko'rsatish",
    readMore: "Batafsil",
    studentsLabel: "talaba",
    studyDuration: "O'qish muddati",
    programCode: "Yo'nalish kodi",
    careerTitle: "Bitirgandan so'ng qayerda ishlash mumkin?",
    careerDesc: "Bizning o'quv dasturlarimiz bitiruvchilarning 100% bandligini ta'minlashga qaratilgan. Talabalarimiz nufuzli davlat tashkilotlari va xususiy korxonalarda o'z o'rinlarini topishmoqda.",
    avgSalary: "O'rtacha ish haqi",
    employRate: "Bandlik darajasi",
    programNames: {
      1: "Axborot texnologiyalari", 2: "Iqtisodiyot va buxgalteriya",
      3: "Qurilish va arxitektura", 4: "Elektr texnikasi",
      5: "Avtomobilsozlik", 6: "Tibbiyot texnologiyalari",
      7: "Turizm va mehmonxona biznesi", 8: "Pazandachilik va oziq-ovqat",
    },
    programCategories: { 1: "Texnologiya", 2: "Iqtisodiyot", 3: "Sanoat", 4: "Sanoat", 5: "Sanoat", 6: "Tibbiyot", 7: "Xizmat ko'rsatish", 8: "Xizmat ko'rsatish" },
    durations: { 3: "3 yil", 2: "2 yil" },
    careers: { Dasturchi: "Dasturchi", Muhandis: "Muhandis", Menejer: "Menejer", Tadbirkor: "Tadbirkor" },
  },
  ru: {
    home: "Главная", page: "Направления",
    heroTitle: "Образовательные направления",
    heroDesc: "Выберите самые современные и востребованные профессии, определяющие ваше будущее. Мы гарантируем сочетание теории и практики.",
    searchPlaceholder: "Поиск направлений...",
    categories: ["Все", "Технологии", "Экономика", "Промышленность", "Медицина", "Услуги"],
    notFoundTitle: "Ничего не найдено",
    notFoundDesc: "Попробуйте изменить поисковый запрос или выбрать другую категорию.",
    showAll: "Показать все направления",
    readMore: "Подробнее",
    studentsLabel: "студентов",
    studyDuration: "Срок обучения",
    programCode: "Код направления",
    careerTitle: "Где работать после окончания?",
    careerDesc: "Наши учебные программы направлены на обеспечение 100% трудоустройства выпускников. Наши студенты находят достойное место в государственных организациях и частных компаниях.",
    avgSalary: "Средняя зарплата",
    employRate: "Уровень трудоустройства",
    programNames: {
      1: "Информационные технологии", 2: "Экономика и бухгалтерия",
      3: "Строительство и архитектура", 4: "Электротехника",
      5: "Автомобилестроение", 6: "Медицинские технологии",
      7: "Туризм и гостиничный бизнес", 8: "Кулинария и питание",
    },
    programCategories: { 1: "Технологии", 2: "Экономика", 3: "Промышленность", 4: "Промышленность", 5: "Промышленность", 6: "Медицина", 7: "Услуги", 8: "Услуги" },
    durations: { 3: "3 года", 2: "2 года" },
    careers: { Dasturchi: "Программист", Muhandis: "Инженер", Menejer: "Менеджер", Tadbirkor: "Предприниматель" },
  },
  en: {
    home: "Home", page: "Programs",
    heroTitle: "Educational Programs",
    heroDesc: "Choose the most modern and in-demand professions that define your future. We guarantee a combination of theory and practice.",
    searchPlaceholder: "Search programs...",
    categories: ["All", "Technology", "Economics", "Industry", "Medicine", "Services"],
    notFoundTitle: "Nothing found",
    notFoundDesc: "Try changing your search query or select another category.",
    showAll: "Show all programs",
    readMore: "Details",
    studentsLabel: "students",
    studyDuration: "Study Duration",
    programCode: "Program Code",
    careerTitle: "Where to work after graduation?",
    careerDesc: "Our programs are aimed at ensuring 100% employment of graduates. Our students find their place in government organizations and private companies.",
    avgSalary: "Average Salary",
    employRate: "Employment Rate",
    programNames: {
      1: "Information Technology", 2: "Economics & Accounting",
      3: "Construction & Architecture", 4: "Electrical Engineering",
      5: "Automotive Engineering", 6: "Medical Technologies",
      7: "Tourism & Hospitality", 8: "Culinary Arts & Food",
    },
    programCategories: { 1: "Technology", 2: "Economics", 3: "Industry", 4: "Industry", 5: "Industry", 6: "Medicine", 7: "Services", 8: "Services" },
    durations: { 3: "3 years", 2: "2 years" },
    careers: { Dasturchi: "Developer", Muhandis: "Engineer", Menejer: "Manager", Tadbirkor: "Entrepreneur" },
  }
};

const programIcons = ["💻","📊","🏗️","⚡","🚗","🏥","✈️","🍽️"];
const programDurYears = [3,3,3,2,2,3,2,2];

export default function ProgramsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(0); // index
  const { lang } = useTheme();
  const tr = programsTr[lang] || programsTr.uz;

  const programs = [1,2,3,4,5,6,7,8].map(id => ({
    id,
    name: tr.programNames[id],
    category: tr.programCategories[id],
    duration: tr.durations[programDurYears[id-1]],
    icon: programIcons[id-1],
    students: [120,95,80,70,65,55,60,50][id-1],
  }));

  const filteredPrograms = programs.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 0 || p.category === tr.categories[selectedCategory];
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header */}
      <section className="bg-primary-900 text-white pt-16 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/10 -skew-x-12 translate-x-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="flex items-center gap-2 text-sm text-blue-300 mb-6">
            <Link to="/" className="hover:text-white transition-colors">{tr.home}</Link>
            <ChevronRight size={14} />
            <span className="text-white font-medium">{tr.page}</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">{tr.heroTitle}</h1>
            <p className="text-blue-100 text-lg leading-relaxed">{tr.heroDesc}</p>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="bg-white p-4 md:p-6 rounded-3xl shadow-xl border border-gray-100 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={tr.searchPlaceholder}
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent text-gray-800 placeholder-gray-400 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-hide">
            {tr.categories.map((cat, idx) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(idx)}
                className={`px-5 py-3 rounded-2xl text-sm font-bold whitespace-nowrap transition-all ${
                  selectedCategory === idx
                  ? 'bg-accent text-white shadow-lg shadow-accent/20'
                  : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {filteredPrograms.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPrograms.map((p) => (
              <Link
                key={p.id}
                to={`/programs/${p.id}`}
                className="group bg-white rounded-[2.5rem] p-8 shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-[3rem] -z-0 group-hover:bg-accent/10 transition-colors"></div>
                <div className="text-5xl mb-6 relative z-10 group-hover:scale-110 transition-transform duration-300">{p.icon}</div>

                <div className="mb-4">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-accent-dark bg-accent/10 px-3 py-1 rounded-full">
                    {p.category}
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-primary-900 group-hover:text-accent-dark transition-colors mb-3">
                  {p.name}
                </h2>

                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                    <Clock size={18} className="text-accent" />
                    {tr.studyDuration}: <span className="text-primary-900 font-bold">{p.duration}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                    <GraduationCap size={18} className="text-accent" />
                    {tr.programCode}: <span className="text-primary-900 font-bold">30{p.id}200{p.id}</span>
                  </div>
                </div>

                <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[1,2,3].map(i => (
                        <img key={i} src={`https://i.pravatar.cc/100?u=${p.id}${i}`} className="w-6 h-6 rounded-full border-2 border-white shadow-sm" alt="student" />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-gray-400">+{p.students} {tr.studentsLabel}</span>
                  </div>
                  <span className="flex items-center gap-2 text-sm font-bold text-primary-900 group-hover:text-accent-dark transition-colors">
                    {tr.readMore} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={32} className="text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{tr.notFoundTitle}</h3>
            <p className="text-gray-500">{tr.notFoundDesc}</p>
            <button
              onClick={() => {setSearchTerm(""); setSelectedCategory(0);}}
              className="mt-6 text-accent font-bold hover:underline"
            >
              {tr.showAll}
            </button>
          </div>
        )}
      </section>

      {/* Careers Preview Section */}
      <section className="bg-primary-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                {tr.careerTitle}
              </h2>
              <p className="text-blue-100 mb-8 leading-relaxed">
                {tr.careerDesc}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: tr.avgSalary, value: "4M - 15M" },
                  { label: tr.employRate, value: "92%" },
                ].map((item, i) => (
                  <div key={i} className="bg-white/10 p-4 rounded-2xl border border-white/5">
                    <div className="text-accent font-bold text-lg">{item.value}</div>
                    <div className="text-blue-200 text-xs">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4 w-full">
              {(['Dasturchi', 'Muhandis', 'Menejer', 'Tadbirkor']).map((key, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl flex items-center gap-4 shadow-xl">
                  <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
                    <Briefcase size={20} />
                  </div>
                  <span className="font-bold text-primary-900 text-sm">{tr.careers[key]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
