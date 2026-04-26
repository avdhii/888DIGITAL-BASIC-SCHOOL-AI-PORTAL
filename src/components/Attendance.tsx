import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { CalendarCheck, Save, Check, X as XIcon } from 'lucide-react';

export default function Attendance() {
  const { students, updateStudent, showNotification } = useAppContext();
  const [selectedClass, setSelectedClass] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent'>>({});

  const classes = useMemo(() => [...new Set(students.map(s => s.class))].sort(), [students]);
  const classStudents = useMemo(() => students.filter(s => s.class === selectedClass), [students, selectedClass]);

  const handleMark = (studentId: string, status: 'present' | 'absent') => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  const handleMarkAll = (status: 'present' | 'absent') => {
    const all: Record<string, 'present' | 'absent'> = {};
    classStudents.forEach(s => { all[s.id] = status; });
    setAttendance(all);
  };

  const handleSave = async () => {
    try {
      for (const student of classStudents) {
        if (attendance[student.id] === 'present') {
          await updateStudent(student.id, { attendance: (student.attendance || 0) + 1 });
        }
      }
      showNotification(`Attendance saved for ${date}`, 'success');
      setAttendance({});
    } catch {
      showNotification('Failed to save attendance', 'error');
    }
  };

  const presentCount = Object.values(attendance).filter(v => v === 'present').length;
  const absentCount = Object.values(attendance).filter(v => v === 'absent').length;

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
          <CalendarCheck className="w-5 h-5 text-green-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Attendance</h2>
          <p className="text-sm text-slate-500">Mark daily attendance for each class</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <select value={selectedClass} onChange={e => { setSelectedClass(e.target.value); setAttendance({}); }}
            className="px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm">
            <option value="">Select Class</option>
            {classes.map(c => <option key={c} value={c}>Class {c}</option>)}
          </select>
          <input type="date" value={date} onChange={e => setDate(e.target.value)}
            className="px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm" />
        </div>

        {selectedClass && classStudents.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-3 text-sm">
                <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg font-medium">Present: {presentCount}</span>
                <span className="px-3 py-1 bg-red-50 text-red-700 rounded-lg font-medium">Absent: {absentCount}</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleMarkAll('present')} className="px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-medium hover:bg-emerald-200 transition-colors">All Present</button>
                <button onClick={() => handleMarkAll('absent')} className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-xs font-medium hover:bg-red-200 transition-colors">All Absent</button>
              </div>
            </div>

            <div className="space-y-2">
              {classStudents.map((student, i) => (
                <div key={student.id} className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${
                  attendance[student.id] === 'present' ? 'bg-emerald-50 border-emerald-200' :
                  attendance[student.id] === 'absent' ? 'bg-red-50 border-red-200' :
                  'bg-slate-50 border-slate-100'
                }`}>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-500 w-6">{i + 1}</span>
                    <div>
                      <p className="text-sm font-medium text-slate-800">{student.name}</p>
                      <p className="text-xs text-slate-500">Roll: {student.rollNo || '-'}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleMark(student.id, 'present')}
                      className={`p-2 rounded-lg transition-all ${attendance[student.id] === 'present' ? 'bg-emerald-500 text-white' : 'bg-white border border-slate-200 text-slate-500 hover:border-emerald-300'}`}>
                      <Check className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleMark(student.id, 'absent')}
                      className={`p-2 rounded-lg transition-all ${attendance[student.id] === 'absent' ? 'bg-red-500 text-white' : 'bg-white border border-slate-200 text-slate-500 hover:border-red-300'}`}>
                      <XIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button onClick={handleSave} disabled={Object.keys(attendance).length === 0}
                className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium shadow-lg shadow-indigo-500/25 flex items-center gap-2 disabled:opacity-50 transition-all">
                <Save className="w-4 h-4" /> Save Attendance
              </button>
            </div>
          </>
        )}

        {selectedClass && classStudents.length === 0 && (
          <p className="text-center text-slate-400 py-8">No students in this class</p>
        )}
      </div>
    </div>
  );
}
