import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight, MapPin, Phone, Mail, Clock, CheckCircle,
  AlertCircle, Send, MessageSquare, Headphones, Globe
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import api from '../../api/client';

const contactTr = {
  uz: {
    home: "Bosh sahifa", page: "Aloqa",
    heroTitle: "Biz bilan ", heroAccent: "bog'laning",
    heroDesc: "Savollaringiz bormi? Taklif yoki mulohazalaringizni yuboring. Bizning jamoamiz sizga yordam berishga doim tayyor.",
    infoTitle: "Ma'lumotlar",
    labelAddress: "Manzilimiz", valAddress: "O'zbekiston, Surxondaryo viloyati, Sho'rchi tumani, Markaziy ko'cha 45",
    labelPhone: "Telefon raqamlar", valPhone: "+998 75 234-00-00\n+998 75 234-00-01",
    labelEmail: "Elektron pochta", valEmail: "info@texnikum.uz\nqabul@texnikum.uz",
    labelHours: "Ish tartibi", valHours: "Du – Ju: 08:00 – 17:00\nShanba: 09:00 – 13:00",
    social: "Ijtimoiy tarmoqlar:",
    formLabel: "Xabar yuborish",
    formTitle: "Bizga yozing",
    formDesc: "Barcha maydonlarni to'ldiring, biz albatta javob beramiz.",
    nameLabel: "To'liq ismingiz", namePlaceholder: "Ism Familiya",
    emailLabel: "Email manzilingiz",
    subjectLabel: "Mavzu", subjectPlaceholder: "Murojaat mazmuni",
    msgLabel: "Xabar matni", msgPlaceholder: "Savollaringiz yoki takliflaringizni batafsil yozing...",
    sendBtn: "Xabarni yuborish", sending: "Yuborilmoqda...",
    errorMsg: "Iltimos, ism va xabar maydonlarini to'ldiring.",
    successTitle: "Xabaringiz yuborildi!",
    successDesc: "Murojaatingiz uchun rahmat. Tez orada mas'ul xodimlarimiz siz bilan bog'lanishadi.",
    newMsgBtn: "Yangi xabar yuborish",
    mapTitle: "Xaritada bizning joylashuvimiz", mapDesc: "Sho'rchi tumani markazida joylashganmiz",
    openMaps: "Google Maps orqali ochish",
  },
  ru: {
    home: "Главная", page: "Контакты",
    heroTitle: "Свяжитесь ", heroAccent: "с нами",
    heroDesc: "Есть вопросы? Отправьте свои предложения или комментарии. Наша команда всегда готова помочь вам.",
    infoTitle: "Информация",
    labelAddress: "Наш адрес", valAddress: "Узбекистан, Сурхандарьинская область, Шурчинский район, Центральная улица 45",
    labelPhone: "Телефоны", valPhone: "+998 75 234-00-00\n+998 75 234-00-01",
    labelEmail: "Электронная почта", valEmail: "info@texnikum.uz\nqabul@texnikum.uz",
    labelHours: "Режим работы", valHours: "Пн – Пт: 08:00 – 17:00\nСб: 09:00 – 13:00",
    social: "Социальные сети:",
    formLabel: "Написать сообщение",
    formTitle: "Напишите нам",
    formDesc: "Заполните все поля, и мы обязательно ответим.",
    nameLabel: "Полное имя", namePlaceholder: "Имя Фамилия",
    emailLabel: "Email адрес",
    subjectLabel: "Тема", subjectPlaceholder: "Тема обращения",
    msgLabel: "Текст сообщения", msgPlaceholder: "Подробно опишите ваши вопросы или предложения...",
    sendBtn: "Отправить сообщение", sending: "Отправка...",
    errorMsg: "Пожалуйста, заполните поля имени и сообщения.",
    successTitle: "Сообщение отправлено!",
    successDesc: "Спасибо за обращение. Наши ответственные сотрудники свяжутся с вами в ближайшее время.",
    newMsgBtn: "Новое сообщение",
    mapTitle: "Наше местоположение на карте", mapDesc: "Мы находимся в центре Шурчинского района",
    openMaps: "Открыть в Google Maps",
  },
  en: {
    home: "Home", page: "Contact",
    heroTitle: "Get in ", heroAccent: "touch with us",
    heroDesc: "Have questions? Send your suggestions or feedback. Our team is always ready to help you.",
    infoTitle: "Information",
    labelAddress: "Our Address", valAddress: "Uzbekistan, Surxondaryo region, Sho'rchi district, Central Street 45",
    labelPhone: "Phone Numbers", valPhone: "+998 75 234-00-00\n+998 75 234-00-01",
    labelEmail: "Email", valEmail: "info@texnikum.uz\nqabul@texnikum.uz",
    labelHours: "Working Hours", valHours: "Mon – Fri: 08:00 – 17:00\nSat: 09:00 – 13:00",
    social: "Social networks:",
    formLabel: "Send a message",
    formTitle: "Write to us",
    formDesc: "Fill in all fields and we will definitely reply.",
    nameLabel: "Full Name", namePlaceholder: "First Last Name",
    emailLabel: "Email Address",
    subjectLabel: "Subject", subjectPlaceholder: "Topic of inquiry",
    msgLabel: "Message", msgPlaceholder: "Describe your questions or suggestions in detail...",
    sendBtn: "Send Message", sending: "Sending...",
    errorMsg: "Please fill in the name and message fields.",
    successTitle: "Message Sent!",
    successDesc: "Thank you for your inquiry. Our staff will contact you shortly.",
    newMsgBtn: "New Message",
    mapTitle: "Our location on the map", mapDesc: "We are located in the center of Sho'rchi district",
    openMaps: "Open in Google Maps",
  }
};

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { lang } = useTheme();
  const tr = contactTr[lang] || contactTr.uz;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.message) {
      setError(tr.errorMsg);
      return;
    }

    setLoading(true);
    try {
      await api.post('/inquiries', form);
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err.response?.data?.message || 'Xatolik yuz berdi. Qaytadan urinib ko\'ring.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-primary-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full -ml-48 -mt-48 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500 rounded-full -mr-32 -mb-32 blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
          <nav className="flex items-center justify-center md:justify-start gap-2 text-sm text-blue-300 mb-6">
            <Link to="/" className="hover:text-white transition-colors">{tr.home}</Link>
            <ChevronRight size={14} />
            <span className="text-white font-medium">{tr.page}</span>
          </nav>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            {tr.heroTitle}<span className="text-accent">{tr.heroAccent}</span>
          </h1>
          <p className="text-blue-100 max-w-2xl text-lg md:text-xl leading-relaxed mx-auto md:mx-0">
            {tr.heroDesc}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-20 relative z-20">
        <div className="grid lg:grid-cols-12 gap-12">

          {/* Left: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-gray-100 h-full">
              <h2 className="text-2xl font-bold text-primary-900 mb-8 flex items-center gap-3">
                <Headphones className="text-accent" /> {tr.infoTitle}
              </h2>

              <div className="grid gap-6">
                {[
                  { icon: MapPin, label: tr.labelAddress, value: tr.valAddress, color: "text-blue-600 bg-blue-50" },
                  { icon: Phone, label: tr.labelPhone, value: tr.valPhone, color: "text-green-600 bg-green-50" },
                  { icon: Mail, label: tr.labelEmail, value: tr.valEmail, color: "text-purple-600 bg-purple-50" },
                  { icon: Clock, label: tr.labelHours, value: tr.valHours, color: "text-accent-dark bg-accent/10" },
                ].map(({ icon: Icon, label, value, color }) => (
                  <div key={label} className="flex gap-5 group">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm transition-transform group-hover:scale-110 ${color}`}>
                      <Icon size={22} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
                      {value.split('\n').map(v => <p key={v} className="text-gray-800 font-bold text-sm md:text-base">{v}</p>)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Connect */}
              <div className="mt-12 pt-8 border-t border-gray-50">
                <h3 className="font-bold text-primary-900 mb-4">{tr.social}</h3>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://t.me/shurchi3sontexnikumi"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 bg-sky-50 text-sky-700 hover:bg-sky-600 hover:text-white rounded-xl text-xs font-bold transition-all shadow-sm group"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.932z"/></svg>
                    Telegram Kanal
                  </a>
                  <a
                    href="https://t.me/shorchi3_bot"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white rounded-xl text-xs font-bold transition-all shadow-sm"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.932z"/></svg>
                    Telegram Bot (@shorchi3_bot)
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 bg-pink-50 text-pink-700 hover:bg-pink-600 hover:text-white rounded-xl text-xs font-bold transition-all shadow-sm"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    Instagram
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 bg-red-50 text-red-700 hover:bg-red-600 hover:text-white rounded-xl text-xs font-bold transition-all shadow-sm"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Modern Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-gray-100 relative overflow-hidden h-full">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full -z-0"></div>

              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-12 h-full">
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8 animate-bounce">
                    <CheckCircle size={48} className="text-green-500" />
                  </div>
                  <h2 className="text-3xl font-extrabold text-gray-800 mb-4">{tr.successTitle}</h2>
                  <p className="text-gray-500 max-w-sm mx-auto mb-10 leading-relaxed">
                    {tr.successDesc}
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                    className="bg-primary-900 text-white px-10 py-4 rounded-2xl font-bold shadow-lg active:scale-95 transition-all"
                  >
                    {tr.newMsgBtn}
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-10 relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                      <MessageSquare className="text-accent" />
                      <span className="text-accent-dark font-bold text-xs uppercase tracking-widest">{tr.formLabel}</span>
                    </div>
                    <h2 className="text-3xl font-extrabold text-primary-900">{tr.formTitle}</h2>
                    <p className="text-gray-400 text-sm mt-2">{tr.formDesc}</p>
                  </div>

                  {error && (
                    <div className="flex items-center gap-3 bg-red-50 border border-red-100 text-red-600 rounded-2xl px-6 py-4 mb-8 text-sm font-bold animate-shake relative z-10">
                      <AlertCircle size={20} /> {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 ml-1">{tr.nameLabel} <span className="text-accent">*</span></label>
                        <input
                          type="text"
                          placeholder={tr.namePlaceholder}
                          value={form.name}
                          onChange={e => setForm({ ...form, name: e.target.value })}
                          className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 ml-1">{tr.emailLabel}</label>
                        <input
                          type="email"
                          placeholder="misol@mail.com"
                          value={form.email}
                          onChange={e => setForm({ ...form, email: e.target.value })}
                          className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 ml-1">{tr.subjectLabel}</label>
                      <input
                        type="text"
                        placeholder={tr.subjectPlaceholder}
                        value={form.subject}
                        onChange={e => setForm({ ...form, subject: e.target.value })}
                        className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 ml-1">{tr.msgLabel} <span className="text-accent">*</span></label>
                      <textarea
                        rows={5}
                        placeholder={tr.msgPlaceholder}
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-primary-900 text-white py-5 rounded-[2rem] font-bold shadow-xl flex items-center justify-center gap-3 hover:bg-primary-800 transition-all active:scale-95 disabled:opacity-50"
                    >
                      {loading ? tr.sending : <>{tr.sendBtn} <Send size={20} /></>}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-gray-100 p-4">
          <div className="flex flex-col md:flex-row gap-4 items-center mb-4 px-4 pt-4">
            <div className="p-3 bg-accent/10 rounded-2xl text-accent-dark">
              <Globe size={24} />
            </div>
            <div>
              <h3 className="font-bold text-primary-900">{tr.mapTitle}</h3>
              <p className="text-xs text-gray-500">{tr.mapDesc}</p>
            </div>
            <a
              href="https://goo.gl/maps/..."
              target="_blank"
              rel="noreferrer"
              className="md:ml-auto px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold transition-all"
            >
              {tr.openMaps}
            </a>
          </div>
          <div className="h-[450px] w-full rounded-[2.5rem] overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
            <iframe
              title="Texnikum joylashuvi"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d191.85!2d65.7!3d38.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDUxJzA2LjAiTiA2NcKwNDInMDAuMCJF!5e0!3m2!1suz!2suz!4v1620000000000!5m2!1suz!2suz"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
