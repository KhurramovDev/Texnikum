import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, CheckSquare, Calendar, Clock, ChevronRight, BookOpen, UserCheck, AlertCircle
} from 'lucide-react';
import api from '../../api/client';

export default function TeacherDashboardPage() {
  const [profile, setProfile] = useState(null);
  const [groups, setGroups]   = useState([]);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    Promise.all([
      api.get('/teacher/me'),
      api.get('/teacher/my-groups'),
      api.get(`/teacher/my-lessons?date=${todayStr}`),
    ]).then(([profileRes, groupsRes, lessonsRes]) => {
      setProfile(profileRes.data);
      setGroups(groupsRes.data);
      setLessons(lessonsRes.data);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-black text-amber-400 bg-amber-400/10 px-3 py-1 rounded-lg uppercase tracking-wider">
              O'qituvchi Kabineti
            </span>
            <h1 className="text-3xl font-extrabold mt-3">
              Xush kelibsiz, {profile?.fullName || "O'qituvchi"}!
            </h1>
            <p className="text-slate-300 text-sm mt-1 font-medium">
              Bugun darslar va guruhlaringiz davomatini qulay tarzda yuriting.
            </p>
          </div>
          <Link
            to="/teacher/attendance"
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-6 py-4 rounded-2xl transition-all shadow-lg shadow-amber-500/20 w-fit"
          >
            <CheckSquare size={20} />
            Davomat Olish
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-black">
            <Users size={28} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Biriktirilgan Guruhlar</p>
            <h3 className="text-3xl font-black text-slate-900 mt-1">{groups.length} ta</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-black">
            <Calendar size={28} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Bugungi Darslar</p>
            <h3 className="text-3xl font-black text-slate-900 mt-1">{lessons.length} ta</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black">
            <UserCheck size={28} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Fan</p>
            <h3 className="text-xl font-bold text-slate-900 mt-1 truncate">{profile?.subject || "Asosiy fan"}</h3>
          </div>
        </div>
      </div>

      {/* Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Today's Lessons */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Clock className="text-amber-500" size={22} />
                Bugungi Darslar
              </h2>
              <span className="text-xs font-bold text-gray-400">{new Date().toLocaleDateString('uz-UZ')}</span>
            </div>

            {loading ? (
              <div className="space-y-3">
                {[1, 2].map(n => <div key={n} className="h-20 bg-gray-50 rounded-2xl animate-pulse" />)}
              </div>
            ) : lessons.length === 0 ? (
              <div className="text-center py-12 text-gray-400 text-sm font-medium">
                Bugun uchun dars jadvali topilmadi.
              </div>
            ) : (
              <div className="space-y-3">
                {lessons.map((lesson) => (
                  <div key={lesson.id} className="p-5 rounded-2xl border border-gray-100 hover:border-amber-200 bg-gray-50/50 hover:bg-white transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center font-black text-sm">
                        {lesson.teacherAssignment?.group?.name}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-slate-900">{lesson.teacherAssignment?.subject?.name}</h4>
                        <p className="text-xs text-gray-500 font-medium">
                          {lesson.startTime} - {lesson.endTime} • {lesson.room || "Xona kiritilmagan"}
                        </p>
                      </div>
                    </div>
                    <Link
                      to={`/teacher/attendance?lessonId=${lesson.id}`}
                      className="flex items-center gap-1 text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2.5 rounded-xl transition-colors w-fit"
                    >
                      <CheckSquare size={16} /> Davomat olish
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Assigned Groups */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Users className="text-indigo-600" size={22} />
              Mening Guruhlarim
            </h2>

            {loading ? (
              <div className="space-y-2">
                {[1, 2, 3].map(n => <div key={n} className="h-12 bg-gray-50 rounded-xl animate-pulse" />)}
              </div>
            ) : groups.length === 0 ? (
              <p className="text-gray-400 text-xs font-medium text-center py-6">Biriktirilgan guruhlar yo'q</p>
            ) : (
              <div className="space-y-3">
                {groups.map((group) => (
                  <div key={group.id} className="p-4 rounded-2xl border border-gray-100 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-sm">{group.name}</h4>
                      <p className="text-[11px] text-gray-400 font-semibold">{group.specialty || "Kasb kiritilmagan"}</p>
                    </div>
                    <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                      {group.course}-kurs
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
