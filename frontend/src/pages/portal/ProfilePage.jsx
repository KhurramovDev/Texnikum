import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  User, Lock, Save, AlertCircle, CheckCircle,
  Camera, ShieldCheck, Mail, Phone, Hash,
  Book, GraduationCap, MapPin, Calendar
} from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();
  const [tab, setTab] = useState('info');
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
  const [pwMsg, setPwMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePwSubmit = (e) => {
    e.preventDefault();
    setPwMsg(null);
    if (!pwForm.current || !pwForm.newPw) {
      setPwMsg({ type: 'error', text: 'Barcha maydonlarni to\'ldiring.' });
      return;
    }
    if (pwForm.newPw !== pwForm.confirm) {
      setPwMsg({ type: 'error', text: 'Yangi parollar mos kelmadi.' });
      return;
    }
    if (pwForm.newPw.length < 6) {
      setPwMsg({ type: 'error', text: 'Parol kamida 6 belgidan iborat bo\'lishi kerak.' });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPwMsg({ type: 'success', text: 'Parol muvaffaqiyatli o\'zgartirildi.' });
      setPwForm({ current: '', newPw: '', confirm: '' });
    }, 1500);
  };

  const infoGroups = [
    {
      title: "Asosiy ma'lumotlar",
      items: [
        { label: "To'liq ism", value: user?.fullName || 'Abdullayev Asilbek Nematovich', icon: User },
        { label: "Talaba ID", value: user?.studentCode || 'TX-2021-0142', icon: Hash },
        { label: "Elektron pochta", value: user?.email || 'asilbek@texnikum.uz', icon: Mail },
        { label: "Telefon raqam", value: user?.phone || '+998 90 123 45 67', icon: Phone },
      ]
    },
    {
      title: "O'quv ma'lumotlari",
      items: [
        { label: "Yo'nalish", value: 'Axborot texnologiyalari', icon: Book },
        { label: "Guruh", value: user?.group || 'IT-21', icon: GraduationCap },
        { label: "Kurs", value: user?.year || '3-kurs', icon: Calendar },
        { label: "Manzil", value: 'Qashqadaryo viloyati, Sho\'rchi t.', icon: MapPin },
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-primary-900 flex items-center gap-3">
          <User size={32} className="text-accent" /> Shaxsiy profil
        </h1>
        <p className="text-gray-500 text-sm mt-1">Hisobingizni boshqaring va ma'lumotlaringizni kuzatib boring</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left: Identity Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-gray-100 flex flex-col items-center text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-bl-full"></div>

            <div className="relative group mb-6">
              <div className="w-32 h-32 bg-primary-900 rounded-[2.5rem] flex items-center justify-center text-white text-5xl font-black shadow-2xl shadow-primary-900/20 group-hover:bg-accent transition-colors">
                {(user?.fullName || 'A').charAt(0)}
              </div>
              <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-2xl shadow-lg flex items-center justify-center text-gray-500 hover:text-accent transition-colors border border-gray-50">
                <Camera size={18} />
              </button>
            </div>

            <h2 className="text-xl font-bold text-primary-900 mb-1">{user?.fullName || 'Talaba Ismi'}</h2>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Talaba · {user?.group || 'Noma\'lum'}</p>

            <div className="flex gap-2 w-full pt-6 border-t border-gray-50">
              <div className="flex-1 p-3 bg-gray-50 rounded-2xl">
                <p className="text-[10px] font-bold text-gray-400 uppercase">Status</p>
                <p className="text-xs font-bold text-green-600">Faol</p>
              </div>
              <div className="flex-1 p-3 bg-gray-50 rounded-2xl">
                <p className="text-[10px] font-bold text-gray-400 uppercase">ID</p>
                <p className="text-xs font-bold text-primary-900">{user?.studentCode?.split('-').pop() || '0000'}</p>
              </div>
            </div>
          </div>

          {/* Navigation Tabs (Sidebar style) */}
          <div className="bg-white rounded-[2rem] p-4 shadow-sm border border-gray-100 space-y-2">
            {[
              { key: 'info', label: "Shaxsiy ma'lumotlar", icon: User },
              { key: 'password', label: "Xavfsizlik (Parol)", icon: Lock }
            ].map(t => (
              <button
                key={t.key}
                onClick={() => { setTab(t.key); setPwMsg(null); }}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold transition-all ${
                  tab === t.key
                  ? 'bg-primary-900 text-white shadow-lg shadow-primary-900/10'
                  : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                <t.icon size={18} /> {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Content Area */}
        <div className="lg:col-span-8">
          {tab === 'info' && (
            <div className="space-y-6">
              {infoGroups.map((group, idx) => (
                <div key={idx} className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-gray-100 animate-in slide-in-from-right-4 duration-300">
                  <h3 className="text-lg font-bold text-primary-900 mb-8 relative inline-block">
                    {group.title}
                    <span className="absolute -bottom-2 left-0 w-8 h-1 bg-accent rounded-full"></span>
                  </h3>
                  <div className="grid md:grid-cols-2 gap-8">
                    {group.items.map((item, i) => (
                      <div key={i} className="space-y-1 group">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                          <item.icon size={12} className="text-accent" /> {item.label}
                        </p>
                        <p className="text-base font-bold text-gray-800 group-hover:text-primary-900 transition-colors">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Footer Note */}
              <div className="bg-blue-50/50 p-6 rounded-[2rem] border border-blue-100 flex items-start gap-4">
                <ShieldCheck className="text-blue-500 shrink-0" size={24} />
                <p className="text-xs text-blue-700 leading-relaxed font-medium">
                  Ushbu ma'lumotlar texnikum bazasidan avtomatik olingan. Agar xatolik bo'lsa, iltimos o'quv bo'limiga murojaat qiling.
                </p>
              </div>
            </div>
          )}

          {tab === 'password' && (
            <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-gray-100 animate-in slide-in-from-right-4 duration-300 h-full">
              <h3 className="text-lg font-bold text-primary-900 mb-2">Parolni yangilash</h3>
              <p className="text-sm text-gray-500 mb-8">Hisobingiz xavfsizligini ta'minlash uchun kuchli paroldan foydalaning.</p>

              {pwMsg && (
                <div className={`flex items-center gap-3 p-5 rounded-2xl mb-8 text-sm font-bold border animate-shake ${
                  pwMsg.type === 'error' ? 'bg-red-50 border-red-100 text-red-600' : 'bg-green-50 border-green-100 text-green-600'
                }`}>
                  {pwMsg.type === 'error' ? <AlertCircle size={20} /> : <CheckCircle size={20} />}
                  {pwMsg.text}
                </div>
              )}

              <form onSubmit={handlePwSubmit} className="space-y-6 max-w-md">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1">Hozirgi parol</label>
                  <input
                    type="password"
                    value={pwForm.current}
                    onChange={e => setPwForm({ ...pwForm, current: e.target.value })}
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all"
                    placeholder="••••••••"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1">Yangi parol</label>
                  <input
                    type="password"
                    value={pwForm.newPw}
                    onChange={e => setPwForm({ ...pwForm, newPw: e.target.value })}
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all"
                    placeholder="••••••••"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 ml-1">Yangi parolni tasdiqlang</label>
                  <input
                    type="password"
                    value={pwForm.confirm}
                    onChange={e => setPwForm({ ...pwForm, confirm: e.target.value })}
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all"
                    placeholder="••••••••"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary-900 text-white py-5 rounded-[2rem] font-bold shadow-xl flex items-center justify-center gap-3 hover:bg-primary-800 transition-all active:scale-95 disabled:opacity-50"
                >
                  {loading ? "Saqlanmoqda..." : (
                    <><Save size={20} /> Parolni saqlash</>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
