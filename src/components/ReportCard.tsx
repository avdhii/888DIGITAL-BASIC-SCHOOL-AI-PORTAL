import React, { useState, useMemo, useRef } from 'react';
import { useAppContext } from '../context/AppContext';
import { Award, Printer, Search } from 'lucide-react';

export default function ReportCard() {
  const { students, results, currentSchool } = useAppContext();
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedTerm, setSelectedTerm] = useState('');
  const printRef = useRef<HTMLDivElement>(null);

  const classes = useMemo(() => [...new Set(students.map(s => s.class))].sort(), [students]);
  const classStudents = useMemo(() => students.filter(s => s.class === selectedClass), [students, selectedClass]);
  const student = students.find(s => s.id === selectedStudent);
  const studentResults = useMemo(() =>
    results.filter(r => r.studentId === selectedStudent && (!selectedTerm || r.term === selectedTerm)),
    [results, selectedStudent, selectedTerm]
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 print:hidden">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center">
            <Award className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Report Card</h2>
            <p className="text-sm text-slate-500">View and print student report cards</p>
          </div>
        </div>
        {student && studentResults.length > 0 && (
          <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors">
            <Printer className="w-4 h-4" /> Print
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6 print:hidden">
        <select value={selectedClass} onChange={e => { setSelectedClass(e.target.value); setSelectedStudent(''); }}
          className="px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
          <option value="">Select Class</option>
          {classes.map(c => <option key={c} value={c}>Class {c}</option>)}
        </select>
        <select value={selectedStudent} onChange={e => setSelectedStudent(e.target.value)}
          className="px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
          <option value="">Select Student</option>
          {classStudents.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <select value={selectedTerm} onChange={e => setSelectedTerm(e.target.value)}
          className="px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
          <option value="">All Terms</option>
          <option value="Term 1">Term 1</option>
          <option value="Term 2">Term 2</option>
          <option value="Annual">Annual</option>
        </select>
      </div>

      {/* Report Card */}
      {student && studentResults.length > 0 ? (
        <div ref={printRef} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 print:shadow-none print:border-2 print:border-black">
          {/* Header */}
          <div className="text-center mb-6 pb-4 border-b-2 border-slate-200">
            <h3 className="text-xl font-bold text-slate-800">{currentSchool?.name}</h3>
            <p className="text-sm text-slate-500">{currentSchool?.address}</p>
            <p className="text-lg font-semibold text-indigo-600 mt-2">REPORT CARD</p>
          </div>

          {/* Student Info */}
          <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
            <div><span className="text-slate-500">Name:</span> <span className="font-medium text-slate-800">{student.name}</span></div>
            <div><span className="text-slate-500">Class:</span> <span className="font-medium text-slate-800">{student.class}</span></div>
            <div><span className="text-slate-500">Roll No:</span> <span className="font-medium text-slate-800">{student.rollNo || '-'}</span></div>
            <div><span className="text-slate-500">Father:</span> <span className="font-medium text-slate-800">{student.fatherName || '-'}</span></div>
          </div>

          {/* Results Table */}
          {studentResults.map(result => (
            <div key={result.id} className="mb-6">
              <h4 className="text-sm font-semibold text-indigo-600 mb-3">{result.term} — {result.session}</h4>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="border border-slate-200 px-4 py-2 text-left text-xs font-semibold text-slate-600">Subject</th>
                    <th className="border border-slate-200 px-4 py-2 text-center text-xs font-semibold text-slate-600">Max Marks</th>
                    <th className="border border-slate-200 px-4 py-2 text-center text-xs font-semibold text-slate-600">Obtained</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(result.marks).map(([subject, obtained]) => (
                    <tr key={subject}>
                      <td className="border border-slate-200 px-4 py-2 text-sm text-slate-700">{subject}</td>
                      <td className="border border-slate-200 px-4 py-2 text-sm text-slate-600 text-center">{result.maxMarks}</td>
                      <td className="border border-slate-200 px-4 py-2 text-sm font-medium text-center">{obtained}</td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50 font-semibold">
                    <td className="border border-slate-200 px-4 py-2 text-sm">Total</td>
                    <td className="border border-slate-200 px-4 py-2 text-sm text-center">{result.totalMax}</td>
                    <td className="border border-slate-200 px-4 py-2 text-sm text-center">{result.totalObtained}</td>
                  </tr>
                </tbody>
              </table>
              <div className="flex justify-between mt-3 text-sm">
                <span className="text-slate-600">Percentage: <span className="font-bold text-indigo-600">{result.percentage}%</span></span>
                <span className={`font-bold ${result.percentage >= 33 ? 'text-emerald-600' : 'text-red-600'}`}>{result.remarks}</span>
              </div>
            </div>
          ))}

          {/* Signatures */}
          <div className="flex justify-between mt-12 pt-6 border-t border-slate-200 text-sm text-slate-500">
            <div className="text-center">
              <div className="w-32 border-b border-slate-300 mb-1" />
              <p>Class Teacher</p>
            </div>
            <div className="text-center">
              <div className="w-32 border-b border-slate-300 mb-1" />
              <p>Principal</p>
            </div>
          </div>
        </div>
      ) : student ? (
        <div className="text-center py-12 text-slate-400 bg-white rounded-2xl border border-slate-100">
          <Search className="w-10 h-10 mx-auto mb-2 opacity-50" />
          <p>No results found for this student</p>
        </div>
      ) : null}
    </div>
  );
}
