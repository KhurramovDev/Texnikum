import { Link } from 'react-router-dom';
import { ChevronRight, Target, Eye, Award, Users } from 'lucide-react';

const leaders = [
  { name: "Mirzayev Jahongir Salimovich", role: "Direktor", exp: "20 yillik pedagogik tajriba" },
  { name: "Toshmatova Dilnoza Raximovna", role: "O'quv ishlari bo'yicha direktor o'rinbosari", exp: "15 yillik tajriba" },
  { name: "Qodirov Bahodir Xasanovich", role: "Tarbiya ishlari bo'yicha direktor o'rinbosari", exp: "12 yillik tajriba" },
  { name: "Xoliqova Mavluda Umarovna", role: "Bosh buxgalter", exp: "18 yillik tajriba" },
];

const partners = [
  "Qashqadaryo viloyat hokimligi", "«Shurtan Gaz» MChJ", "«Qashqadaryo neft» AJ",
  "«Muborak» EPZ", "Viloyat ish bilan ta'minlash markazi", "«Uzbekistan Railways»",
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-300 mb-5">
            <Link to="/" className="hover:text-white">Bosh sahifa</Link>
            <ChevronRight size={14} />
            <span className="text-white">Texnikum haqida</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Texnikum haqida</h1>
          <p className="text-blue-200 max-w-2xl text-lg">
            Sho'rchi 3-son Texnikumi — Qashqadaryo viloyatidagi yetakchi kasb-hunar ta'lim muassasasi.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="section-title">Muassasa haqida</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Sho'rchi 3-son Texnikumi 1999-yilda asoslangan bo'lib, O'zbekiston Respublikasi Oliy ta'lim, 
              fan va innovatsiyalar vazirligi tizimida faoliyat yuritadi. Muassasa Qashqadaryo viloyati, 
              Sho'rchi tumanida joylashgan.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Texnikumda 8 ta asosiy yo'nalish bo'yicha ta'lim beriladi. Hozirgi kunda 1200 dan ortiq talaba 
              tahsil olmoqda. 80 dan ziyod malakali o'qituvchi va master tomonidan dars olib borilmoqda.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Zamonaviy o'quv binolari, laboratoriyalar, sport zalig va yotoqxona bilan jihozlangan 
              texnikumimiz yosh mutaxassislarni ish bozori talablariga muvofiq tayyorlamoqda.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Tashkil topgan yil", value: "1999" },
              { label: "Talabalar soni", value: "1 200+" },
              { label: "O'qituvchilar", value: "80+" },
              { label: "Bitiruvchilar", value: "5 000+" },
              { label: "Yo'nalishlar", value: "8" },
              { label: "Hamkorlar", value: "30+" },
            ].map(item => (
              <div key={item.label} className="card p-5 text-center">
                <div className="text-2xl font-bold text-primary-900">{item.value}</div>
                <div className="text-gray-500 text-xs mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-10">Missiya va Maqsad</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card p-8">
              <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-5">
                <Target className="w-6 h-6 text-primary-900" />
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-3">Missiyamiz</h3>
              <p className="text-gray-600 leading-relaxed">
                Zamonaviy ish bozori talablariga javob beradigan, raqobatbardosh, bilimli va ko'nikmali 
                mutaxassislar tayyorlash. Har bir talabani kasbiy va shaxsiy jihatdan rivojlantirish, 
                ularning hayotda munosib o'rin egallashiga ko'maklashish.
              </p>
            </div>
            <div className="card p-8">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-5">
                <Eye className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-3">Maqsadimiz</h3>
              <p className="text-gray-600 leading-relaxed">
                Mintaqada kasb-hunar ta'limining sifat standarti bo'lish. Innovatsion o'quv dasturlari, 
                zamonaviy texnologiyalar va xalqaro hamkorlik orqali ta'lim sifatini doimo oshirib borish. 
                Sanoat va biznes bilan mustahkam aloqa o'rnatish.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="section-title">Rahbariyat</h2>
        <p className="section-subtitle">Muassasamiz rahbar xodimlari</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {leaders.map((l) => (
            <div key={l.name} className="card p-6 text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-900 font-bold text-xl">{l.name.charAt(0)}</span>
              </div>
              <h3 className="font-bold text-gray-800 text-sm mb-1">{l.name}</h3>
              <p className="text-primary-900 font-semibold text-xs mb-2">{l.role}</p>
              <p className="text-gray-400 text-xs">{l.exp}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section className="bg-gray-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center">Hamkorlarimiz</h2>
          <p className="text-gray-500 text-center mb-10">Biznes va davlat tashkilotlari bilan yaqin hamkorlik</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {partners.map((p) => (
              <div key={p} className="card p-5 flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award size={18} className="text-primary-900" />
                </div>
                <span className="text-gray-700 text-sm font-medium">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
