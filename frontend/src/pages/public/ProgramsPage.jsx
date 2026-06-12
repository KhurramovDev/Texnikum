import { Link } from 'react-router-dom';
import { Clock, Users, ArrowRight, ChevronRight } from 'lucide-react';

const programs = [
  { id: 1, name: "Axborot texnologiyalari", duration: "3 yil", desc: "Dasturlash, tarmoqlar, ma'lumotlar bazasi va zamonaviy IT sohalari.", students: 120, icon: "💻", careers: ["Dasturchi", "Tarmoq muhandisi", "IT-mutaxassis"] },
  { id: 2, name: "Iqtisodiyot va buxgalteriya", duration: "3 yil", desc: "Moliyaviy hisobot, iqtisodiy tahlil va buxgalteriya hisobi.", students: 95, icon: "📊", careers: ["Buxgalter", "Iqtisodchi", "Moliyachi"] },
  { id: 3, name: "Qurilish va arxitektura", duration: "3 yil", desc: "Binolar loyihalashtirish, qurilish materiallari va konstruksiya.", students: 80, icon: "🏗️", careers: ["Qurilish muhandisi", "Arxitektor", "Prораb"] },
  { id: 4, name: "Elektr texnikasi", duration: "2 yil", desc: "Elektr qurilmalari, avtomatika va elektr ta'minoti tizimlari.", students: 70, icon: "⚡", careers: ["Elektrik", "Avtomatikachi", "Muhandis"] },
  { id: 5, name: "Avtomobilsozlik", duration: "2 yil", desc: "Avtomobil ta'mirlash, diagnostika va texnik xizmat ko'rsatish.", students: 65, icon: "🚗", careers: ["Usta-mexanik", "Diagnostikachi", "Ta'mirlash muhandisi"] },
  { id: 6, name: "Tibbiyot texnologiyalari", duration: "3 yil", desc: "Tibbiy asbob-uskunalar, hamshiralik va tibbiy laboratoriya.", students: 55, icon: "🏥", careers: ["Hamshira", "Lab. texnici", "Tibbiy muhandis"] },
  { id: 7, name: "Turizm va mehmonxona biznesi", duration: "2 yil", desc: "Mehmonxona menejment, tur operatorlik va xizmat ko'rsatish.", students: 60, icon: "✈️", careers: ["Menejer", "Gid", "Operator"] },
  { id: 8, name: "Pazandachilik va oziq-ovqat", duration: "2 yil", desc: "Oshpazlik mahorati, oziq-ovqat texnologiyasi va sanitariya.", students: 50, icon: "🍽️", careers: ["Oshpaz", "Texnolog", "Menejer"] },
];

export default function ProgramsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="mb-10">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Link to="/" className="hover:text-primary-900">Bosh sahifa</Link>
          <ChevronRight size={14} />
          <span className="text-primary-900 font-medium">Yo'nalishlar</span>
        </nav>
        <h1 className="section-title text-3xl md:text-4xl">Ta'lim yo'nalishlari</h1>
        <p className="text-gray-500 max-w-xl">
          Texnikumimizda 8 ta asosiy yo'nalish bo'yicha kasb-hunar ta'limi beriladi. 
          Har bir yo'nalish zamonaviy ish bozori talablariga moslashtirilgan.
        </p>
      </div>

      {/* Programs Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {programs.map((p) => (
          <Link key={p.id} to={`/programs/${p.id}`} className="card p-6 group flex flex-col">
            <div className="text-4xl mb-4">{p.icon}</div>
            <h2 className="font-bold text-gray-800 text-lg group-hover:text-primary-900 transition-colors mb-2">{p.name}</h2>
            <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">{p.desc}</p>
            <div className="flex items-center gap-4 text-xs text-gray-500 border-t border-gray-100 pt-4">
              <span className="flex items-center gap-1.5"><Clock size={13} /> {p.duration}</span>
              <span className="flex items-center gap-1.5"><Users size={13} /> {p.students} talaba</span>
              <span className="ml-auto flex items-center gap-1 font-semibold text-primary-900">
                Batafsil <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
