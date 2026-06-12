import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Lock, Save, AlertCircle, CheckCircle } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();
  const [tab, setTab] = useState('info');
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
  const [pwMsg, setPwMsg] = useState(null);

  const handlePwSubmit = (e) => {
    e.preventDefault();
    if (!pwForm.current || !pwForm.newPw) { setPwMsg({ type: 'error', text: 'Barcha maydonlarni to\'ldiring.' }); return; }
    if (pwForm.newPw !== pwForm.confirm) { setPwMsg({ type: 'error', text: 'Yangi parollar mos kelmadi.' }); return; }
    if (pwForm.newPw.length < 6) { setPwMsg({ type: 'error', text: 'Parol kamida 6 belgidan iborat bo\'lishi kerak.' }); return; }
    setPwMsg({ type: 'success', text: 'Parol muvaffaqiyatli o\'zgartirildi.' });
    setPwForm({ current: '', newPw: '', confirm: '' });
  };

  const info = [
    { label: "To'liq ism", value: user?.fullName || 'Abdullayev Asilbek Nematovich' },
    { label: "Talaba ID", value: user?.studentCode || 'TX-2021-0142' },
    { label: "Guruh", value: user?.group || 'IT-21' },
    { label: "O'qish yili", value: user?.year || '3-kurs' },
    { label: "Email", value: user?.email || 'asilbek@texnikum.uz' },
    { label: "Telefon", value: user?.phone || '+998 90 123 45 67' },
    { label: "Qabul yili", value: '2021' },
    { label: "Yo'nalish", value: 'Axborot texnologiyalari' },
  ];

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-1">
          <User size={24} className="text-primary-900" /> Profil
        </h1>
        <p className="text-gray-500 text-sm">Shaxsiy ma'lumotlar va hisob sozlamalari</p>
      </div>

      {/* Avatar Card */}
      <div className="card p-6 flex items-center gap-5">
        <div className="w-20 h-20 bg-primary-900 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
          <span className="text-white font-bold text-3xl">
            {(user?.fullName || 'A').charAt(0)}
          </span>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">{user?.fullName || 'Abdullayev Asilbek'}</h2>
          <p className="text-gray-500 text-sm">{user?.email || 'asilbek@texnikum.uz'}</p>
          <span className="badge bg-primary-50 text-primary-900 mt-2">Talaba</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        {[{ key: 'info', label: "Ma'lumotlar", icon: User }, { key: 'password', label: 'Parol', icon: Lock }].map(t => (
          <button
            key={t.key}
            onClick={() => { setTab(t.key); setPwMsg(null); }}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              tab === t.key ? 'border-primary-900 text-primary-900' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <t.icon size={16} /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'info' && (
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 mb-5">Shaxsiy ma'lumotlar</h2>
          <div className="divide-y divide-gray-50">
            {info.map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between py-3">
                <span className="text-gray-500 text-sm">{label}</span>
                <span className="font-medium text-gray-800 text-sm text-right">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'password' && (
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 mb-5">Parolni o'zgartirish</h2>

          {pwMsg && (
            <div className={`flex items-center gap-2 p-3 rounded-lg mb-5 text-sm border ${
              pwMsg.type === 'error' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-green-50 border-green-200 text-green-700'
            }`}>
              {pwMsg.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
              {pwMsg.text}
            </div>
          )}

          <form onSubmit={handlePwSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Joriy parol</label>
              <input type="password" value={pwForm.current} onChange={e => setPwForm({ ...pwForm, current: e.target.value })} className="input-field" placeholder="••••••••" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Yangi parol</label>
              <input type="password" value={pwForm.newPw} onChange={e => setPwForm({ ...pwForm, newPw: e.target.value })} className="input-field" placeholder="••••••••" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Yangi parolni tasdiqlang</label>
              <input type="password" value={pwForm.confirm} onChange={e => setPwForm({ ...pwForm, confirm: e.target.value })} className="input-field" placeholder="••••••••" />
            </div>
            <button type="submit" className="btn-primary flex items-center gap-2">
              <Save size={16} /> Saqlash
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
