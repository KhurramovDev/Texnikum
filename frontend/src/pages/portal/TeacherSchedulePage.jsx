import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, BookOpen, Users } from 'lucide-react';
import api from '../../api/client';

const daysOrder = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];

export default function TeacherSchedulePage() {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/teacher/my-lessons')
      .then(res => setLessons(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const groupedByDay = daysOrder.reduce((acc, day) => {
    acc[day] = lessons.filter(l => 
      l.dayOfWeek?.toLowerCase() === day.toLowerCase() || 
      translateDayToEng(day).toLowerCase() === l.dayOfWeek?.toLowerCase()
    );
    return acc;
  }, {});

  function translateDayToEng(day) {
    switch (day) {
      case "Dushanba": return "MONDAY";
      case "Seshanba": return "TUESDAY";
      case "Chorshanba": return "WEDNESDAY";
      case "Payshanba": return "THURSDAY";
      case "Juma": return "FRIDAY";
      case "Shanba": return "SATURDAY";
      default: return "SUNDAY";
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
          <Calendar className="text-amber-500" size={32} />
          Shaxsiy Dars Jadvalim
        </h1>
        <p className="text-sm font-medium text-gray-500 mt-1">
          Haftalik dars jadvalingiz va xonalar ma'lumotlari
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(n => <div key={n} className="h-48 bg-white rounded-[2.5rem] animate-pulse border border-gray-100" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {daysOrder.map(day => {
            const dayLessons = groupedByDay[day] || [];
            return (
              <div key={day} className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-4">
                    <h3 className="font-extrabold text-slate-900 text-base">{day}</h3>
                    <span className="text-xs font-black text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg">
                      {dayLessons.length} ta dars
                    </span>
                  </div>

                  {dayLessons.length === 0 ? (
                    <p className="text-xs text-gray-400 text-center py-8 font-medium">Dars yo'q</p>
                  ) : (
                    <div className="space-y-3">
                      {dayLessons.map(lesson => (
                        <div key={lesson.id} className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                              {lesson.teacherAssignment?.group?.name}
                            </span>
                            <span className="text-[11px] font-bold text-gray-500 flex items-center gap-1">
                              <Clock size={12} /> {lesson.startTime} - {lesson.endTime}
                            </span>
                          </div>
                          <h4 className="font-extrabold text-slate-900 text-sm">
                            {lesson.teacherAssignment?.subject?.name}
                          </h4>
                          <p className="text-[11px] text-gray-400 font-semibold flex items-center gap-1">
                            <MapPin size={12} /> {lesson.room || "Xona kiritilmagan"}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
