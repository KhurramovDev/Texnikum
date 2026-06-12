import { useState } from 'react';
import { Link, ChevronRight, MapPin, Phone, Mail, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.message) { setError('Iltimos, ism va xabar maydonlarini to\'ldiring.'); return; }
    setSubmitted(true);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 to-blue-800 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-300 mb-5">
            <Link to="/" className="hover:text-white">Bosh sahifa</Link>
            <ChevronRight size={14} />
            <span className="text-white">Aloqa</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold mb-3">Aloqa</h1>
          <p className="text-blue-200 text-lg">Bizga savollaringizni yuboring yoki kelishadigan bo'lsa tashrif buyuring.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h2 className="section-title">Bog'lanish ma'lumotlari</h2>
              <p className="text-gray-500">Quyidagi kanallar orqali biz bilan bog'laning.</p>
            </div>

            <div className="space-y-4">
              {[
                { icon: MapPin, label: "Manzil", value: "O'zbekiston, Qashqadaryo viloyati, Sho'rchi tumani, Markaziy ko'cha 45", color: "bg-blue-50 text-blue-600" },
                { icon: Phone, label: "Telefon", value: "+998 75 234-00-00\n+998 75 234-00-01", color: "bg-green-50 text-green-600" },
                { icon: Mail, label: "Email", value: "info@texnikum.uz\nqabul@texnikum.uz", color: "bg-purple-50 text-purple-600" },
                { icon: Clock, label: "Ish vaqti", value: "Dushanba – Juma: 8:00 – 17:00\nShanba: 9:00 – 13:00", color: "bg-yellow-50 text-yellow-600" },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="card p-5 flex items-start gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{label}</p>
                    {value.split('\n').map(v => <p key={v} className="text-gray-700 text-sm">{v}</p>)}
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="card overflow-hidden">
              <iframe
                title="Texnikum joylashuvi"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d191.85!2d65.7!3d38.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDUxJzA2LjAiTiA2NcKwNDInMDAuMCJF!5e0!3m2!1suz!2suz!4v1620000000000!5m2!1suz!2suz"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="card p-8">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle size={40} className="text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Xabar yuborildi!</h3>
                <p className="text-gray-500 mb-5">Tez orada siz bilan bog'lanamiz.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }} className="btn-outline">
                  Yangi xabar
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-gray-800 mb-1">Xabar yuborish</h2>
                <p className="text-gray-500 text-sm mb-6">Savollaringizni yuboring, javob beramiz.</p>

                {error && (
                  <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-5 text-sm">
                    <AlertCircle size={15} /> {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Ismingiz <span className="text-red-500">*</span></label>
                      <input type="text" placeholder="Ism Familiya" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                      <input type="email" placeholder="email@mail.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="input-field" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Mavzu</label>
                    <input type="text" placeholder="Xabar mavzusi" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Xabar <span className="text-red-500">*</span></label>
                    <textarea rows={5} placeholder="Xabaringizni yozing..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="input-field resize-none" />
                  </div>
                  <button type="submit" className="btn-primary w-full">Yuborish</button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
