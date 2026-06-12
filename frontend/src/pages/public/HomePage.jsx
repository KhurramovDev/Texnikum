import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText, Megaphone, Phone, ChevronRight, Users, Award, Clock } from 'lucide-react';
import api from '../../api/client';

const programs = [
  { id: 1, name: "Axborot texnologiyalari", duration: "3 yil", students: 120, icon: "💻" },
  { id: 2, name: "Iqtisodiyot va buxgalteriya", duration: "3 yil", students: 95, icon: "📊" },
  { id: 3, name: "Qurilish va arxitektura", duration: "3 yil", students: 80, icon: "🏗️" },
  { id: 4, name: "Elektr texnikasi", duration: "2 yil", students: 70, icon: "⚡" },
  { id: 5, name: "Avtomobilsozlik", duration: "2 yil", students: 65, icon: "🚗" },
  { id: 6, name: "Tibbiyot texnologiyalari", duration: "3 yil", students: 55, icon: "🏥" },
];

const quickCards = [
  { label: "Qabul", desc: "2024–2025 o'quv yili qabuli", icon: FileText, to: "/admission", color: "bg-blue-50 text-blue-700" },
  { label: "Onlayn ariza", desc: "Hujjatlarni onlayn topshiring", icon: BookOpen, to: "/admission#form", color: "bg-green-50 text-green-700" },
  { label: "E'lonlar", desc: "Muhim xabarlar va yangiliklar", icon: Megaphone, to: "/news", color: "bg-yellow-50 text-yellow-700" },
  { label: "Aloqa", desc: "Biz bilan bog'laning", icon: Phone, to: "/contact", color: "bg-purple-50 text-purple-700" },
];

const stats = [
  { label: "Talabalar", value: "1 200+", icon: Users },
  { label: "Yo'nalishlar", value: "12", icon: Award },
  { label: "Yillik tajriba", value: "25+", icon: Clock },
];

export default function HomePage() {
  const [news, setNews] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    api.get('/announcements')
      .then(res => setNews(res.data))
      .catch(err => console.error(err));
  }, []);

  const slideNews = news.filter(n => n.imageUrl);

  useEffect(() => {
    if (slideNews.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slideNews.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slideNews.length]);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{backgroundImage:'radial-gradient(circle at 25% 50%, white 1px, transparent 1px)',backgroundSize:'40px 40px'}}/>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Texts */}
            <div className="max-w-3xl">
              <span className="inline-block bg-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-white/20">
                Oliy ta'lim, fan va innovatsiyalar vazirligi tizimida
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Sho'rchi 3-son<br />
                <span className="text-blue-300">Texnikumi</span>
              </h1>
              <p className="text-blue-100 text-lg md:text-xl mb-8 max-w-xl leading-relaxed">
                Zamonaviy kasb-hunar ta'limi orqali kelajak mutaxassislarini tayyorlaymiz. 
                Sifatli bilim, amaliy ko'nikma va keng imkoniyatlar.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/admission" className="btn-white">
                  Qabul uchun ariza <ArrowRight size={17} />
                </Link>
                <Link to="/programs" className="btn-outline border-white text-white hover:bg-white hover:text-primary-900">
                  Yo'nalishlarni ko'rish
                </Link>
              </div>
            </div>

            {/* Right Slideshow */}
            <div className="relative hidden lg:block h-96 bg-white/5 border border-white/20 rounded-3xl overflow-hidden backdrop-blur-sm shadow-2xl">
              {slideNews.length > 0 ? (
                <div className="w-full h-full relative group">
                  {slideNews.map((n, i) => (
                    <div 
                      key={n.id} 
                      className={`absolute inset-0 transition-opacity duration-1000 ${i === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                    >
                      <img 
                        src={n.imageUrl} 
                        alt={n.title} 
                        className="w-full h-[65%] object-cover"
                      />
                      <div className="p-5 h-[35%] bg-white/10 backdrop-blur-md flex flex-col justify-center">
                        <span className="text-xs font-semibold text-blue-300 mb-1">{n.category || "Yangilik"}</span>
                        <Link to={`/news#news-${n.id}`} className="hover:underline">
                          <h3 className="font-bold text-white leading-tight line-clamp-2">{n.title}</h3>
                        </Link>
                        <p className="text-sm text-blue-100 mt-2 line-clamp-1">{n.body}</p>
                      </div>
                    </div>
                  ))}
                  {/* Indicators */}
                  <div className="absolute bottom-3 right-5 flex gap-1 z-20">
                    {slideNews.map((_, i) => (
                      <div key={i} className={`h-1.5 rounded-full transition-all ${i === currentSlide ? 'w-6 bg-white' : 'w-2 bg-white/50'}`} />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-blue-200">
                  Yangiliklar qo'shilmagan
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Stats bar */}
        <div className="relative bg-white/10 backdrop-blur-sm border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-wrap gap-8 justify-center md:justify-start">
              {stats.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                    <Icon size={20} className="text-blue-200" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{value}</div>
                    <div className="text-blue-200 text-xs">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickCards.map(({ label, desc, icon: Icon, to, color }) => (
            <Link key={label} to={to} className="card p-5 group cursor-pointer">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${color}`}>
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-gray-800 group-hover:text-primary-900 transition-colors">{label}</h3>
              <p className="text-gray-500 text-xs mt-1 leading-snug">{desc}</p>
              <ChevronRight size={16} className="mt-3 text-gray-400 group-hover:text-primary-900 group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </section>

      {/* Programs Preview */}
      <section className="bg-gray-50 py-14">
        ... (keeping similar from before)
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="section-title">Yo'nalishlar</h2>
              <p className="section-subtitle mb-0">Kasbiy yo'nalishlarimiz bilan tanishing</p>
            </div>
            <Link to="/programs" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-primary-900 hover:underline">
              Barchasi <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {programs.map((p) => (
              <Link key={p.id} to={`/programs/${p.id}`} className="card p-5 group">
                <div className="text-3xl mb-3">{p.icon}</div>
                <h3 className="font-bold text-gray-800 group-hover:text-primary-900 transition-colors text-sm md:text-base">{p.name}</h3>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Clock size={12} /> {p.duration}</span>
                  <span className="flex items-center gap-1"><Users size={12} /> {p.students} talaba</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="section-title">Yangiliklar</h2>
            <p className="section-subtitle mb-0">So'nggi xabarlar va e'lonlar</p>
          </div>
          <Link to="/news" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-primary-900 hover:underline">
            Barchasi <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {news.slice(0, 3).map((n) => (
            <Link key={n.id} to={`/news#news-${n.id}`} className="card overflow-hidden group flex flex-col">
              {n.imageUrl && (
                <div className="h-40 w-full bg-gray-100 overflow-hidden">
                  <img src={n.imageUrl} alt={n.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              )}
              <div className="p-5 flex-1 flex flex-col">
                <span className="badge bg-primary-50 text-primary-900 mb-3 self-start">{n.category || "Yangilik"}</span>
                <h3 className="font-semibold text-gray-800 group-hover:text-primary-900 transition-colors leading-snug">{n.title}</h3>
                <p className="text-gray-400 text-xs mt-auto pt-4">
                  {new Date(n.publishedAt).toLocaleDateString('uz-UZ', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </Link>
          ))}
          {news.length === 0 && (
            <p className="text-gray-500 col-span-3 text-center py-8">Yangiliklar hozircha yo'q.</p>
          )}
        </div>
      </section>

      {/* About Snippet */}
      <section className="bg-primary-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-block bg-white/10 text-blue-200 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">Texnikum haqida</span>
              <h2 className="text-3xl font-bold mb-4">25 yildan ortiq sifatli ta'lim</h2>
              <p className="text-blue-200 leading-relaxed mb-6">
                Sho'rchi 3-son Texnikumi Qashqadaryo viloyatidagi yetakchi kasb-hunar ta'lim muassasasi sifatida 
                o'z faoliyatini olib bormoqda. Zamonaviy o'quv dasturlari va malakali o'qituvchilar jamoasi 
                bilan har yili yuzlab bitiruvchilar ish bozorida munosib o'rin egallashmoqda.
              </p>
              <Link to="/about" className="btn-white text-sm">
                Batafsil <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Bitiruvchilar", value: "5 000+", desc: "Muvaffaqiyatli bitiruvchilar" },
                { label: "O'qituvchilar", value: "80+", desc: "Malakali pedagoglar" },
                { label: "Hamkorlar", value: "30+", desc: "Korxona hamkorlari" },
                { label: "Laboratoriya", value: "15+", desc: "Zamonaviy xonalar" },
              ].map(item => (
                <div key={item.label} className="bg-white/10 rounded-xl p-4 border border-white/10">
                  <div className="text-2xl font-bold text-white">{item.value}</div>
                  <div className="text-blue-200 text-xs mt-1">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
