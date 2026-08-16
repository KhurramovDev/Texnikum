import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Lock, Mail, ArrowRight, AlertCircle, ShieldCheck, CheckCircle2, ArrowLeft } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    if (result.success) {
      const stored = JSON.parse(localStorage.getItem('user'));
      if (stored?.role === 'ADMIN') navigate('/admin', { replace: true });
      else if (stored?.role === 'TEACHER') navigate('/teacher/dashboard', { replace: true });
      else navigate('/portal/dashboard', { replace: true });


    } else {
      setError(result.message || 'Email yoki parol xato. Iltimos, qaytadan urinib ko\'ring.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full -mr-64 -mt-64 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-900/5 rounded-full -ml-64 -mb-64 blur-3xl"></div>

      <div className="max-w-5xl w-full grid lg:grid-cols-2 bg-white rounded-[3rem] shadow-2xl overflow-hidden relative z-10 border border-gray-100">

        {/* Left Side: Info & Branding */}
        <div className="bg-primary-900 p-10 md:p-16 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
             <div className="absolute inset-0" style={{backgroundImage:'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize:'32px 32px'}} />
          </div>

          <div className="relative z-10">
            <Link to="/" className="flex items-center gap-3 mb-12 group">
              <img
                src="/ministry-logo.png"
                alt="Texnikum logosi"
                className="w-12 h-12 object-contain rounded-2xl"
              />
              <span className="font-black text-xl tracking-tight uppercase">3-SON <br/><span className="text-blue-300 text-xs tracking-widest">Texnikum</span></span>
            </Link>

            <h1 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
              Talabalar va xodimlar <span className="text-accent">portali</span>
            </h1>
            <p className="text-blue-200 text-lg leading-relaxed mb-10">
              O'quv jarayonini raqamli formatda kuzatib boring. Dars jadvali, baholar va e'lonlar endi bitta tizimda.
            </p>

            <div className="space-y-4">
              {[
                "Dars jadvalini onlayn ko'rish",
                "O'zlashtirish ko'rsatkichlari (GPA)",
                "O'quv materiallarini yuklab olish"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm font-medium text-blue-100">
                  <CheckCircle2 size={18} className="text-accent" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-12 pt-8 border-t border-white/10 flex items-center gap-4">
             <img
              src="/ministry-logo.png"
              alt="OTV Logo"
              className="w-12 h-12 object-contain"
            />
            <p className="text-[10px] font-bold text-blue-300 uppercase tracking-widest leading-tight">
              Oliy ta'lim, fan va innovatsiyalar <br/> vazirligi tizimida
            </p>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="p-10 md:p-16 flex flex-col justify-center relative">
          {/* Back button */}
          <button
            onClick={() => {
              if (window.history.length > 1) {
                navigate(-1);
              } else {
                navigate('/');
              }
            }}
            className="absolute top-8 right-8 flex items-center gap-1.5 px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-gray-900 rounded-xl text-xs font-bold transition-all border border-gray-100/50"
          >
            <ArrowLeft size={14} /> Orqaga
          </button>

          <div className="mb-10">
            <h2 className="text-3xl font-black text-primary-900 mb-2">Xush kelibsiz!</h2>
            <p className="text-gray-400 text-sm font-medium">Tizimga kirish uchun ma'lumotlaringizni kiriting</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 px-6 py-4 rounded-2xl flex items-center gap-3 mb-8 text-sm font-bold animate-shake">
              <AlertCircle size={20} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-widest">Elektron pochta</label>
              <div className="relative">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  required
                  className="w-full pl-14 pr-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all"
                  placeholder="misol@texnikum.uz"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-widest">Parol</label>
                <button type="button" className="text-[10px] font-bold text-accent-dark hover:underline">Parolni unutdingizmi?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="password"
                  required
                  className="w-full pl-14 pr-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 ml-1">
              <input type="checkbox" id="remember" className="w-4 h-4 rounded-md border-gray-300 text-accent focus:ring-accent cursor-pointer" />
              <label htmlFor="remember" className="text-xs font-bold text-gray-500 cursor-pointer select-none">Meni eslab qol</label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-900 text-white py-5 rounded-[2rem] font-bold shadow-xl shadow-primary-900/20 flex items-center justify-center gap-3 hover:bg-primary-800 transition-all active:scale-95 disabled:opacity-50"
            >
              {loading ? "Kirilmoqda..." : (
                <>Tizimga kirish <ArrowRight size={20} /></>
              )}
            </button>
          </form>

          <div className="mt-12 text-center">
            <p className="text-xs text-gray-400 font-medium">
              Hisobingiz yo'qmi? <Link to="/contact" className="text-accent-dark font-bold hover:underline">O'quv bo'limiga murojaat qiling</Link>
            </p>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-[10px] text-gray-300 font-bold uppercase tracking-widest">
            <ShieldCheck size={14} />
            Xavfsiz ulanish tasdiqlangan
          </div>
        </div>
      </div>
    </div>
  );
}

