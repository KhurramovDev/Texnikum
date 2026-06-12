import { Link } from 'react-router-dom';
import { GraduationCap, MapPin, Phone, Mail, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-lg leading-tight">Sho'rchi 3-son Texnikumi</p>
                <p className="text-blue-200 text-xs mt-0.5">Oliy ta'lim, fan va innovatsiyalar vazirligi tizimida</p>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed max-w-sm">
              Sifatli kasb-hunar ta'limi orqali yosh mutaxassislarni zamonaviy iqtisodiyot uchun tayyorlaymiz.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-blue-200">Sahifalar</h3>
            <ul className="space-y-2">
              {[
                { label: "Bosh sahifa", to: "/" },
                { label: "Texnikum haqida", to: "/about" },
                { label: "Yo'nalishlar", to: "/programs" },
                { label: "Qabul", to: "/admission" },
                { label: "Yangiliklar", to: "/news" },
                { label: "Aloqa", to: "/contact" },
              ].map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-blue-200 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-blue-200">Aloqa</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-blue-200 text-sm">
                <MapPin size={15} className="mt-0.5 flex-shrink-0" />
                <span>Qashqadaryo viloyati, Sho'rchi tumani</span>
              </li>
              <li className="flex items-center gap-2 text-blue-200 text-sm">
                <Phone size={15} className="flex-shrink-0" />
                <a href="tel:+998752340000" className="hover:text-white transition-colors">+998 75 234-00-00</a>
              </li>
              <li className="flex items-center gap-2 text-blue-200 text-sm">
                <Mail size={15} className="flex-shrink-0" />
                <a href="mailto:info@texnikum.uz" className="hover:text-white transition-colors">info@texnikum.uz</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-blue-300 text-xs">
            © {new Date().getFullYear()} Sho'rchi 3-son Texnikumi. Barcha huquqlar himoyalangan.
          </p>
          <p className="text-blue-300 text-xs">
            O'zbekiston Respublikasi Oliy ta'lim, fan va innovatsiyalar vazirligi
          </p>
        </div>
      </div>
    </footer>
  );
}
