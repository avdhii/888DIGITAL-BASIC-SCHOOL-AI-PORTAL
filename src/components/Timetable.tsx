import React, { useState } from 'react';
import { Clock } from 'lucide-react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const PERIODS = ['1st (8:00-8:45)', '2nd (8:45-9:30)', '3rd (9:30-10:15)', 'Break (10:15-10:30)', '4th (10:30-11:15)', '5th (11:15-12:00)', '6th (12:00-12:45)', 'Lunch (12:45-1:30)', '7th (1:30-2:15)', '8th (2:15-3:00)'];
const SUBJECTS = ['Hindi', 'English', 'Math', 'Science', 'Social Science', 'Sanskrit', 'Computer', 'Art', 'PT', 'Moral Science', 'GK'];

export default function Timetable() {
  const [selectedClass, setSelectedClass] = useState('1');
  const [timetable, setTimetable] = useState<Record<string, Record<string, string>>>({});

  const handleChange = (day: string, period: string, subject: string) => {
    setTimetable(prev => ({
      ...prev,
      [day]: { ...prev[day], [period]: subject }
    }));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
            <Clock className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Timetable</h2>
            <p className="text-sm text-slate-500">Weekly class schedule</p>
          </div>
        </div>
        <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)}
          className="px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm">
          {['Nursery', 'LKG', 'UKG', '1', '2', '3', '4', '5', '6', '7', '8'].map(c => (
            <option key={c} value={c}>Class {c}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-indigo-50 to-purple-50">
                <th className="px-4 py-3 text-left text-xs font-semibold text-indigo-700 uppercase border-b border-indigo-100">Period</th>
                {DAYS.map(day => (
                  <th key={day} className="px-4 py-3 text-left text-xs font-semibold text-indigo-700 uppercase border-b border-indigo-100">{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERIODS.map(period => {
                const isBreak = period.includes('Break') || period.includes('Lunch');
                return (
                  <tr key={period} className={isBreak ? 'bg-amber-50/50' : 'hover:bg-slate-50'}>
                    <td className={`px-4 py-2.5 text-xs font-medium border-b border-slate-50 ${isBreak ? 'text-amber-700' : 'text-slate-600'}`}>
                      {period}
                    </td>
                    {DAYS.map(day => (
                      <td key={day} className="px-2 py-1.5 border-b border-slate-50">
                        {isBreak ? (
                          <span className="text-xs text-amber-600 italic">{period.includes('Break') ? '☕ Break' : '🍽️ Lunch'}</span>
                        ) : (
                          <select
                            value={timetable[day]?.[period] || ''}
                            onChange={e => handleChange(day, period, e.target.value)}
                            className="w-full px-2 py-1.5 border border-slate-100 rounded-lg text-xs focus:ring-1 focus:ring-indigo-500 outline-none bg-white"
                          >
                            <option value="">-</option>
                            {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
