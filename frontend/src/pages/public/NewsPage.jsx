import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Calendar, Tag, Search, ArrowRight, Bell, X, ExternalLink } from 'lucide-react';
import api from '../../api/client';
import Carousel from '../../components/Carousel';
import { useTheme } from '../../context/ThemeContext';

const newsTr = {
  uz: {
    home: "Bosh sahifa", page: "Yangiliklar",
    title: "Yangiliklar va ", titleAccent: "E'lonlar",
    desc: "Texnikum hayotidagi eng so'nggi voqealar, muhim e'lonlar va yutuqlar bilan tanishib boring.",
    searchPlaceholder: "Yangiliklardan qidirish...",
    categories: ["Barchasi", "Qabul", "Tadbirlar", "Yutuqlar", "Yangiliklar", "E'lonlar"],
    defaultCategory: "E'lon",
    notFoundTitle: "Hech narsa topilmadi",
    notFoundDesc: "Qidiruv mezonlarini o'zgartirib ko'ring yoki boshqa kategoriyani tanlang.",
    showAll: "Barchasini ko'rsatish",
    readMore: "Batafsil",
    stayInfo: "Yangiliklardan xabardor bo'ling!",
    stayInfoDesc: "Muhim e'lonlar va qabul jarayonlari haqida birinchilardan bo'lib bilish uchun bizning ijtimoiy tarmoqlarga a'zo bo'ling.",
    telegramBtn: "Telegram kanal",
    close: "Yopish",
    source: "Sho'rchi 3-son Texnikumi",
    locale: "uz-UZ",
  },
  ru: {
    home: "Главная", page: "Новости",
    title: "Новости и ", titleAccent: "Объявления",
    desc: "Ознакомьтесь с последними событиями, важными объявлениями и достижениями техникума.",
    searchPlaceholder: "Поиск новостей...",
    categories: ["Все", "Приём", "Мероприятия", "Достижения", "Новости", "Объявления"],
    defaultCategory: "Объявление",
    notFoundTitle: "Ничего не найдено",
    notFoundDesc: "Попробуйте изменить критерии поиска или выбрать другую категорию.",
    showAll: "Показать все",
    readMore: "Подробнее",
    stayInfo: "Будьте в курсе новостей!",
    stayInfoDesc: "Подпишитесь на наши социальные сети, чтобы первыми узнавать о важных объявлениях и процессе приёма.",
    telegramBtn: "Telegram канал",
    close: "Закрыть",
    source: "Техникум №3 г. Шурчи",
    locale: "ru-RU",
  },
  en: {
    home: "Home", page: "News",
    title: "News & ", titleAccent: "Announcements",
    desc: "Stay updated with the latest events, important announcements and achievements at the technicum.",
    searchPlaceholder: "Search news...",
    categories: ["All", "Admission", "Events", "Achievements", "News", "Announcements"],
    defaultCategory: "Announcement",
    notFoundTitle: "Nothing found",
    notFoundDesc: "Try changing your search criteria or select another category.",
    showAll: "Show all",
    readMore: "Read more",
    stayInfo: "Stay informed!",
    stayInfoDesc: "Follow our social networks to be the first to know about important announcements and the admission process.",
    telegramBtn: "Telegram channel",
    close: "Close",
    source: "Sho'rchi Technicum No. 3",
    locale: "en-US",
  }
};

export default function NewsPage() {
  const { lang } = useTheme();
  const tr = newsTr[lang] || newsTr.uz;
  const [activeCategory, setActiveCategory] = useState("Barchasi");
  const [searchTerm, setSearchTerm]         = useState("");
  const [newsData,    setNewsData]           = useState([]);
  const [loading,     setLoading]            = useState(true);
  const [selected,    setSelected]           = useState(null);   // for modal
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    api.get('/announcements').then(res => {
      setNewsData(res.data);
      setLoading(false);
      setTimeout(() => {
        if (location.hash) {
          const id = location.hash.replace('#news-', '');
          const el = document.getElementById(`news-${id}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.classList.add('ring-4', 'ring-accent/30', 'ring-offset-4');
            setTimeout(() => el.classList.remove('ring-4', 'ring-accent/30', 'ring-offset-4'), 3000);
          }
        }
      }, 500);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [location.hash]);

  const filtered = newsData.filter(n => {
    const matchesCategory = activeCategory === tr.categories[0] || n.category === activeCategory;
    const matchesSearch   = n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            n.body.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Reset category to 'All' when language changes
  useEffect(() => {
    setActiveCategory(tr.categories[0]);
  }, [lang]);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header */}
      <section className="bg-primary-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full -mr-48 -mt-48 blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="flex items-center gap-2 text-sm text-blue-300 mb-6">
            <Link to="/" className="hover:text-white transition-colors">{tr.home}</Link>
            <ChevronRight size={14} />
            <span className="text-white font-medium">{tr.page}</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">{tr.title}<span className="text-accent">{tr.titleAccent}</span></h1>
            <p className="text-blue-100 text-lg leading-relaxed">
              {tr.desc}
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-6 justify-between items-center">
            <div className="flex gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 no-scrollbar">
              {tr.categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-3 rounded-2xl text-sm font-bold whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? 'bg-accent text-white shadow-lg shadow-accent/20'
                      : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder={tr.searchPlaceholder}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none text-sm transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {loading ? (
          <div className="grid md:grid-cols-3 gap-8">
            {[1,2,3].map(i => (
              <div key={i} className="animate-pulse bg-white rounded-3xl h-96"></div>
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map(n => (
              <article
                id={`news-${n.id}`}
                key={n.id}
                className="group bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col h-full cursor-pointer"
                onClick={() => setSelected(n)}
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  {(() => {
                    const urls = n.imageUrl ? n.imageUrl.split(',').map(url => url.trim()).filter(Boolean) : [];
                    const firstImage = urls[0] || '';
                    return firstImage ? (
                      <img src={firstImage} alt={n.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-accent/20">
                        <Bell size={64} />
                      </div>
                    );
                  })()}
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md text-primary-900 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
                      {n.category || tr.defaultCategory}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-gray-400 text-xs font-medium mb-4">
                    <Calendar size={14} className="text-accent" />
                    {new Date(n.publishedAt).toLocaleDateString(tr.locale, { day: 'numeric', month: 'long', year: 'numeric' })}
                  </div>
                  <h2 className="text-xl font-bold text-primary-900 mb-4 group-hover:text-accent-dark transition-colors leading-tight line-clamp-2">
                    {n.title}
                  </h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3 whitespace-pre-line">
                    {n.body}
                  </p>
                  <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                    <span className="text-[10px] text-gray-400 flex items-center gap-1">
                      <Tag size={12} /> {tr.source}
                    </span>
                    <span className="flex items-center gap-2 text-sm font-bold text-primary-900 group-hover:text-accent-dark transition-all">
                      {tr.readMore} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-[3rem] border border-dashed border-gray-200">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
              <Search size={40} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{tr.notFoundTitle}</h3>
            <p className="text-gray-500">{tr.notFoundDesc}</p>
            <button
              onClick={() => { setActiveCategory(tr.categories[0]); setSearchTerm(""); }}
              className="mt-8 px-8 py-3 bg-primary-900 text-white rounded-full font-bold shadow-lg active:scale-95 transition-all"
            >
              {tr.showAll}
            </button>
          </div>
        )}
      </section>

      {/* Subscription CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-accent rounded-[3rem] p-8 md:p-12 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10 max-w-xl text-center md:text-left">
            <h2 className="text-3xl font-extrabold mb-4">{tr.stayInfo}</h2>
            <p className="text-white/90">{tr.stayInfoDesc}</p>
          </div>
          <div className="relative z-10 flex flex-wrap gap-3 justify-center md:justify-start">
            <a href="https://t.me/shurchi3sontexnikumi" target="_blank" rel="noreferrer" className="bg-primary-900 text-white px-6 py-4 rounded-2xl font-bold shadow-xl flex items-center gap-2 hover:bg-primary-800 transition-all active:scale-95">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.932z"/></svg>
              {tr.telegramBtn}
            </a>
            <a href="https://t.me/texnikum_kutubxonachilarimiz" target="_blank" rel="noreferrer" className="bg-white/20 hover:bg-white/30 text-white px-6 py-4 rounded-2xl font-bold shadow-xl flex items-center gap-2 transition-all active:scale-95 border border-white/30">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              Elektron kutubxona
            </a>
          </div>
        </div>
      </section>

      {/* ═══ NEWS DETAIL MODAL ═══ */}
      {selected && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto no-scrollbar relative"
            onClick={e => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setSelected(null)}
              className="absolute top-6 right-6 z-10 w-10 h-10 bg-gray-100 hover:bg-red-50 hover:text-red-500 rounded-full flex items-center justify-center transition-all"
            >
              <X size={20} />
            </button>

            {/* Image / Carousel */}
            {(() => {
              const urls = selected.imageUrl ? selected.imageUrl.split(',').map(url => url.trim()).filter(Boolean) : [];
              if (urls.length > 1) {
                return (
                  <div className="max-h-[480px] bg-slate-900/5 dark:bg-slate-950 flex items-center justify-center overflow-hidden rounded-t-[2.5rem]">
                    <Carousel images={urls} />
                  </div>
                );
              } else if (urls.length === 1) {
                return (
                  <div className="max-h-[500px] bg-slate-900/5 dark:bg-slate-950 flex items-center justify-center overflow-hidden rounded-t-[2.5rem] p-2">
                    <img
                      src={urls[0]}
                      alt={selected.title}
                      className="max-h-[460px] w-full object-contain rounded-2xl shadow-sm"
                    />
                  </div>
                );
              }
              return null;
            })()}

            <div className="p-8 md:p-10">
              {/* Meta */}
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-accent/10 text-accent-dark rounded-full text-[10px] font-bold uppercase tracking-widest">
                  {selected.category || tr.defaultCategory}
                </span>
                <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                  <Calendar size={13} />
                  {new Date(selected.publishedAt).toLocaleDateString(tr.locale, { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-2xl md:text-3xl font-black text-primary-900 mb-6 leading-tight">
                {selected.title}
              </h2>

              {/* Body — render HTML if present */}
              {selected.body?.includes('<') ? (
                <div
                  className="text-gray-600 text-base leading-relaxed mb-8 prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: selected.body }}
                />
              ) : (
                <div className="text-gray-600 text-base leading-relaxed whitespace-pre-line mb-8">
                  {selected.body}
                </div>
              )}

              {/* Footer */}
              <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                  <Tag size={13} /> {tr.source}
                </span>
                <button
                  onClick={() => setSelected(null)}
                  className="px-6 py-2.5 bg-primary-900 text-white rounded-xl text-sm font-bold hover:bg-primary-800 transition-all active:scale-95"
                >
                  {tr.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
