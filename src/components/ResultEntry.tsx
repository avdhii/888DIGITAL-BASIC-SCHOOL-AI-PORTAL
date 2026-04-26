import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { ClipboardList, Save } from 'lucide-react';

const SUBJECTS = ['Hindi', 'English', 'Math', 'Science', 'Social Science', 'Sanskrit', 'Computer'];

export default function ResultEntry() {
  const { students, addResult, currentSchool, showNotification } = useAppContext();
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [session, setSession] = useState(new Date().getFullYear().toString());
  const [term, setTerm] = useState('Term 1');
  const [maxMarks, setMaxMarks] = useState(100);
  const [marks, setMarks] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const classes = useMemo(() => [...new Set(students.map(s => s.class))].sort(), [students]);
  const classStudents = useMemo(() => students.filter(s => s.class === selectedClass), [students, selectedClass]);

  const totalObtained = Object.values(marks).reduce((sum, m) => sum + (m || 0), 0);
  const totalMax = SUBJECTS.length * maxMarks;
  const percentage = totalMax > 0 ? Math.round((totalObtained / totalMax) * 100) : 0;

  const handleSubmit = async () => {
    if (!currentSchool || !selectedStudent) {
      showNotification('Please select a student', 'error');
      return;
    }
    setIsSubmitting(true);
    try {
      await addResult({
        schoolId: currentSchool.id,
        studentId: selectedStudent,
        session,
        term,
        maxMarks,
        marks,
        totalObtained,
        totalMax,
        percentage,
        remarks: percentage >= 33 ? 'Pass' : 'Fail',
        date: new Date().toISOString().split('T')[0],
      });
      setMarks({});
      setSelectedStudent('');
    } catch {
      showNotification('Failed to save result', 'error');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-cyan-100 flex items-center justify-center">
          <ClipboardList className="w-5 h-5 text-cyan-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Result Entry</h2>
          <p className="text-sm text-slate-500">Enter student examination marks</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <select value={selectedClass} onChange={e => { setSelectedClass(e.target.value); setSelectedStudent(''); }}
            className="px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
            <option value="">Select Class</option>
            {classes.map(c => <option key={c} value={c}>Class {c}</option>)}
          </select>
          <select value={selectedStudent} onChange={e => setSelectedStudent(e.target.value)}
            className="px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
            <option value="">Select Student</option>
            {classStudents.map(s => <option key={s.id} value={s.id}>{s.name} ({s.rollNo || '-'})</option>)}
          </select>
          <select value={term} onChange={e => setTerm(e.target.value)}
            className="px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
            <option value="Term 1">Term 1</option>
            <option value="Term 2">Term 2</option>
            <option value="Annual">Annual</option>
          </select>
          <input type="number" value={maxMarks} onChange={e => setMaxMarks(Number(e.target.value))} placeholder="Max Marks"
            className="px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
        </div>

        {selectedStudent && (
          <>
            <h3 className="text-sm font-semibold text-slate-600 uppercase tracking-wider mb-3">Subject Marks</h3>
            <div className="space-y-3">
              {SUBJECTS.map(subject => (
                <div key={subject} className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl">
                  <span className="text-sm font-medium text-slate-700 w-36">{subject}</span>
                  <input
                    type="number"
                    value={marks[subject] || ''}
                    onChange={e => setMarks(p => ({ ...p, [subject]: Math.min(Number(e.target.value), maxMarks) }))}
                    max={maxMarks}
                    min={0}
                    placeholder={`/ ${maxMarks}`}
                    className="flex-1 px-3 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  />
                  <span className="text-sm text-slate-500 w-12 text-right">/ {maxMarks}</span>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-xs text-slate-500">Total</p>
                <p className="text-lg font-bold text-slate-800">{totalObtained}/{totalMax}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Percentage</p>
                <p className="text-lg font-bold text-indigo-600">{percentage}%</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Result</p>
                <p className={`text-lg font-bold ${percentage >= 33 ? 'text-emerald-600' : 'text-red-600'}`}>
                  {percentage >= 33 ? 'PASS' : 'FAIL'}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button onClick={handleSubmit} disabled={isSubmitting}
                className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium shadow-lg shadow-indigo-500/25 flex items-center gap-2 disabled:opacity-50">
                <Save className="w-4 h-4" /> {isSubmitting ? 'Saving...' : 'Save Result'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
