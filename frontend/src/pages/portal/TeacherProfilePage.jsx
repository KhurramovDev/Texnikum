import { useState, useEffect } from 'react';
import { User, Mail, Phone, BookOpen, Award, GraduationCap, Briefcase } from 'lucide-react';
import api from '../../api/client';

export default function TeacherProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/teacher/me')
      .then(res => setProfile(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="h-64 bg-white rounded-[2.5rem] animate-pulse border border-gray-100" />;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
          <User className="text-amber-500" size={32} />
          Mening Profilim
        </h1>
        <p className="text-sm font-medium text-gray-500 mt-1">
          O'qituvchi shaxsiy ma'lumotlari
        </p>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-8 space-y-8">
        <div className="flex flex-col md:flex-row items-center gap-6 pb-8 border-b border-gray-100">
          <div className="w-24 h-24 rounded-3xl bg-amber-500 text-slate-950 font-black text-3xl flex items-center justify-center shadow-xl shadow-amber-500/20 overflow-hidden">
            {profile?.photoUrl ? (
              <img src={profile.photoUrl} alt={profile.fullName} className="w-full h-full object-cover" />
            ) : (
              profile?.fullName?.charAt(0) || "O"
            )}
          </div>
          <div className="text-center md:text-left space-y-1">
            <h2 className="text-2xl font-black text-slate-900">{profile?.fullName}</h2>
            <p className="text-sm font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-xl w-fit mx-auto md:mx-0">
              {profile?.position || "O'qituvchi"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Mail size={20} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-gray-400">Email Manzil</p>
              <p className="font-extrabold text-slate-900 text-sm">{profile?.email || "Kiritilmagan"}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-gray-400">Telefon Raqam</p>
              <p className="font-extrabold text-slate-900 text-sm">{profile?.phone || "Kiritilmagan"}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <BookOpen size={20} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-gray-400">Asosiy Fan</p>
              <p className="font-extrabold text-slate-900 text-sm">{profile?.subject || "Kiritilmagan"}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Award size={20} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-gray-400">Holati</p>
              <p className="font-extrabold text-emerald-600 text-sm">{profile?.status || "ACTIVE"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
