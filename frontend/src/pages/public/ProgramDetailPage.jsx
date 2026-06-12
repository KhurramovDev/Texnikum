import { useParams, Link, useNavigate } from 'react-router-dom';
import { Clock, Users, ChevronRight, ArrowLeft, CheckCircle } from 'lucide-react';

const programs = {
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
    careers: ["Qurilish muhandisi", "Arxitektor", "Prораb", "Smeta muhandisi", "Loyiha menejeri"] },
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
    careers: ["Hamshira", "Lab. texnici", "Tibbiy muhandis", "Sanitariya nazoratchi"] },
  7: { name: "Turizm va mehmonxona biznesi", duration: "2 yil", students: 60, icon: "✈️",
    desc: "Mehmonxona menejment, tur operatorlik, xizmat ko'rsatish standartlari va xorijiy tillar o'rgatiladi.",
    subjects: ["Turizm asoslari", "Mehmonxona menejment", "Xizmat ko'rsatish standartlari", "Ingliz tili (turizm)", "Marketing", "Geografiya"],
    careers: ["Menejer", "Gid-tarjimon", "Tur operator", "Mehmonxona menejeri"] },
  8: { name: "Pazandachilik va oziq-ovqat", duration: "2 yil", students: 50, icon: "🍽️",
    desc: "Oshpazlik mahorati, oziq-ovqat texnologiyasi, sanitariya va ovqatlanish fiziologiyasi o'rgatiladi.",
    subjects: ["Oshpazlik san'ati", "Oziq-ovqat texnologiyasi", "Sanitariya", "Menyu ishlab chiqish", "Tovar bilimi", "Restoran menejment"],
    careers: ["Oshpaz", "Texnolog", "Restoran menejeri", "Konditer"] },
};

export default function ProgramDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const program = programs[id];

  if (!program) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <p className="text-gray-500">Yo'nalish topilmadi.</p>
      <Link to="/programs" className="btn-primary mt-4">Orqaga</Link>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-primary-900">Bosh sahifa</Link>
        <ChevronRight size={14} />
        <Link to="/programs" className="hover:text-primary-900">Yo'nalishlar</Link>
        <ChevronRight size={14} />
        <span className="text-primary-900 font-medium truncate">{program.name}</span>
      </nav>

      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary-900 mb-6 transition-colors">
        <ArrowLeft size={16} /> Orqaga
      </button>

      {/* Header Card */}
      <div className="card p-8 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-5">
          <div className="text-6xl">{program.icon}</div>
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-primary-900 mb-2">{program.name}</h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
              <span className="flex items-center gap-1.5 badge bg-blue-50 text-blue-700"><Clock size={13} /> Muddat: {program.duration}</span>
              <span className="flex items-center gap-1.5 badge bg-green-50 text-green-700"><Users size={13} /> {program.students} talaba</span>
            </div>
            <p className="text-gray-600 leading-relaxed">{program.desc}</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Subjects */}
        <div className="card p-6">
          <h2 className="font-bold text-lg text-gray-800 mb-4">O'quv fanlari</h2>
          <ul className="space-y-2.5">
            {program.subjects.map((s) => (
              <li key={s} className="flex items-center gap-2.5 text-gray-600 text-sm">
                <CheckCircle size={15} className="text-green-500 flex-shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Careers */}
        <div className="card p-6">
          <h2 className="font-bold text-lg text-gray-800 mb-4">Kasb imkoniyatlari</h2>
          <ul className="space-y-2.5">
            {program.careers.map((c) => (
              <li key={c} className="flex items-center gap-2.5 text-gray-600 text-sm">
                <CheckCircle size={15} className="text-primary-500 flex-shrink-0" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-primary-900 to-blue-800 rounded-2xl p-8 text-white text-center">
        <h3 className="text-xl font-bold mb-2">Ushbu yo'nalishga qiziqasizmi?</h3>
        <p className="text-blue-200 mb-5">Hoziroq ariza topshiring va kelajagingizni qurishni boshlang!</p>
        <Link to="/admission" className="btn-white">
          Ariza topshirish <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  );
}
