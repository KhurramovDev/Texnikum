import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckSquare, Calendar, Users, Save, CheckCircle2, XCircle, Clock, ShieldAlert, AlertCircle
} from 'lucide-react';
import api from '../../api/client';

export default function TeacherAttendancePage() {
  const [searchParams] = useSearchParams();
  const initialLessonId = searchParams.get('lessonId');

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [lessons, setLessons] = useState([]);
  const [selectedLessonId, setSelectedLessonId] = useState(initialLessonId || '');
  const [students, setStudents] = useState([]);
  const [attendanceMap, setAttendanceMap] = useState({}); // { studentId: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED' }
  
  const [loadingLessons, setLoadingLessons] = useState(false);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  // Fetch teacher's lessons when date changes
  useEffect(() => {
    setLoadingLessons(true);
    api.get(`/teacher/my-lessons?date=${date}`)
      .then(res => {
        setLessons(res.data);
        if (res.data.length > 0 && !selectedLessonId) {
          setSelectedLessonId(res.data[0].id.toString());
        }
      })
      .catch(console.error)
      .finally(() => setLoadingLessons(false));
  }, [date]);

  // Fetch group students and existing attendance when selected lesson changes
  useEffect(() => {
    if (!selectedLessonId) {
      setStudents([]);
      return;
    }

    const currentLesson = lessons.find(l => l.id.toString() === selectedLessonId.toString());
    if (!currentLesson) return;

    const groupId = currentLesson.teacherAssignment?.group?.id;
    if (!groupId) return;

    setLoadingStudents(true);
    setErrorMessage(null);

    Promise.all([
      api.get(`/teacher/groups/${groupId}/students`),
      api.get(`/teacher/attendance?groupId=${groupId}&fromDate=${date}&toDate=${date}`)
    ]).then(([studentsRes, attendanceRes]) => {
      setStudents(studentsRes.data);

      // Map existing attendance or default to PRESENT
      const map = {};
      const existingAttendance = attendanceRes.data || [];
      
      studentsRes.data.forEach(st => {
        const found = existingAttendance.find(
          a => a.lesson?.id?.toString() === selectedLessonId.toString() && a.student?.id === st.id
        );
        map[st.id] = found ? found.status : 'PRESENT';
      });

      setAttendanceMap(map);
    }).catch(err => {
      console.error(err);
      setErrorMessage(err.response?.data?.message || "Talabalar ro'yxatini yuklashda xatolik");
    }).finally(() => setLoadingStudents(false));
  }, [selectedLessonId, date, lessons]);

  const handleStatusChange = (studentId, status) => {
    setAttendanceMap(prev => ({ ...prev, [studentId]: status }));
  };

  const handleMarkAll = (status) => {
    const map = {};
    students.forEach(st => { map[st.id] = status; });
    setAttendanceMap(map);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedLessonId) return;

    setSaving(true);
    setMessage(null);
    setErrorMessage(null);

    const records = Object.entries(attendanceMap).map(([studentId, status]) => ({
      studentId: Long(studentId),
      status: status
    }));

    api.post('/teacher/attendance', {
      lessonId: Number(selectedLessonId),
      date: date,
      records: records
    }).then(res => {
      setMessage("Davomat muvaffaqiyatli saqlandi! ✅");
      setTimeout(() => setMessage(null), 4000);
    }).catch(err => {
      console.error(err);
      setErrorMessage(err.response?.data?.message || "Davomat saqlashda xatolik yuz berdi");
    }).finally(() => setSaving(false));
  };

  const currentSelectedLesson = lessons.find(l => l.id.toString() === selectedLessonId.toString());

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
            <CheckSquare className="text-amber-500" size={32} />
            Davomat Olish
          </h1>
          <p className="text-sm font-medium text-gray-500 mt-1">
            Guruh talabalarining darsga qatnashganlik holatini belgilang
          </p>
        </div>
      </div>

      {/* Control Card */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-bold uppercase text-gray-400 mb-2">
            Sana Tanlang
          </label>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:border-amber-500 font-bold text-slate-900 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-400 mb-2">
            Dars va Guruh Tanlang
          </label>
          {loadingLessons ? (
            <div className="h-12 bg-gray-50 rounded-2xl animate-pulse" />
          ) : (
            <select
              value={selectedLessonId}
              onChange={e => setSelectedLessonId(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:border-amber-500 font-bold text-slate-900 text-sm"
            >
              <option value="">-- Darsni tanlang --</option>
              {lessons.map(lesson => (
                <option key={lesson.id} value={lesson.id}>
                  {lesson.teacherAssignment?.group?.name} — {lesson.teacherAssignment?.subject?.name} ({lesson.startTime}-{lesson.endTime})
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Feedback Alerts */}
      {message && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold rounded-2xl flex items-center gap-3 animate-in fade-in">
          <CheckCircle2 size={20} className="text-emerald-600" />
          {message}
        </div>
      )}

      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 font-bold rounded-2xl flex items-center gap-3 animate-in fade-in">
          <ShieldAlert size={20} className="text-red-600" />
          {errorMessage}
        </div>
      )}

      {/* Student Checklist Table */}
      {selectedLessonId && currentSelectedLesson && (
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden space-y-6">
          <div className="p-6 border-b border-gray-50 bg-slate-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-lg">
                {currentSelectedLesson.teacherAssignment?.group?.name} guruh
              </span>
              <h3 className="text-lg font-bold mt-2">
                {currentSelectedLesson.teacherAssignment?.subject?.name}
              </h3>
            </div>

            {/* Quick All Select */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-slate-400">Barchasini belgilash:</span>
              <button
                type="button"
                onClick={() => handleMarkAll('PRESENT')}
                className="text-xs font-bold bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 px-3 py-1.5 rounded-xl transition-colors"
              >
                Kirdi
              </button>
              <button
                type="button"
                onClick={() => handleMarkAll('ABSENT')}
                className="text-xs font-bold bg-red-500/20 text-red-300 hover:bg-red-500/30 px-3 py-1.5 rounded-xl transition-colors"
              >
                Kirmadi
              </button>
            </div>
          </div>

          <div className="p-6">
            {loadingStudents ? (
              <div className="space-y-3">
                {[1, 2, 3, 4].map(n => <div key={n} className="h-14 bg-gray-50 rounded-2xl animate-pulse" />)}
              </div>
            ) : students.length === 0 ? (
              <div className="text-center py-12 text-gray-400 font-medium text-sm">
                Ushbu guruhda talabalar topilmadi
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  {students.map((student, idx) => {
                    const currentStatus = attendanceMap[student.id] || 'PRESENT';
                    return (
                      <div
                        key={student.id}
                        className="p-4 rounded-2xl border border-gray-100 hover:bg-gray-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4">
                          <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <div>
                            <p className="font-extrabold text-slate-900 text-sm">
                              {student.user?.fullName || "Talaba"}
                            </p>
                            <p className="text-xs text-gray-400 font-medium">
                              ID: {student.studentCode || "—"}
                            </p>
                          </div>
                        </div>

                        {/* Status Radio Buttons */}
                        <div className="flex items-center gap-2 flex-wrap">
                          <StatusBadge
                            label="Kirdi"
                            active={currentStatus === 'PRESENT'}
                            color="bg-emerald-500 text-white"
                            onClick={() => handleStatusChange(student.id, 'PRESENT')}
                          />
                          <StatusBadge
                            label="Kirmadi"
                            active={currentStatus === 'ABSENT'}
                            color="bg-red-500 text-white"
                            onClick={() => handleStatusChange(student.id, 'ABSENT')}
                          />
                          <StatusBadge
                            label="Kechikdi"
                            active={currentStatus === 'LATE'}
                            color="bg-amber-500 text-white"
                            onClick={() => handleStatusChange(student.id, 'LATE')}
                          />
                          <StatusBadge
                            label="Sababli"
                            active={currentStatus === 'EXCUSED'}
                            color="bg-blue-500 text-white"
                            onClick={() => handleStatusChange(student.id, 'EXCUSED')}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-8 py-4 rounded-2xl shadow-lg shadow-amber-500/20 transition-all text-sm disabled:opacity-50"
                  >
                    <Save size={20} />
                    {saving ? "Saqlanmoqda..." : "Davomatni Saqlash"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ label, active, color, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all border ${
        active
          ? `${color} shadow-md border-transparent`
          : 'bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-200'
      }`}
    >
      {label}
    </button>
  );
}

function Long(val) {
  return Number(val);
}
