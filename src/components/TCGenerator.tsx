import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { FileText, Printer } from 'lucide-react';

export default function TCGenerator() {
  const { students, currentSchool } = useAppContext();
  const [selectedStudent, setSelectedStudent] = useState('');
  const [tcNumber, setTcNumber] = useState('');
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);
  const [reason, setReason] = useState('');

  const student = students.find(s => s.id === selectedStudent);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 print:hidden">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
            <FileText className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Transfer Certificate</h2>
            <p className="text-sm text-slate-500">Generate TC for students</p>
          </div>
        </div>
        {student && (
          <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors">
            <Printer className="w-4 h-4" /> Print TC
          </button>
        )}
      </div>

      {/* Config */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-6 print:hidden">
        <div className="grid md:grid-cols-2 gap-4">
          <select value={selectedStudent} onChange={e => setSelectedStudent(e.target.value)}
            className="px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
            <option value="">Select Student</option>
            {students.map(s => <option key={s.id} value={s.id}>{s.name} — Class {s.class}</option>)}
          </select>
          <input type="text" value={tcNumber} onChange={e => setTcNumber(e.target.value)} placeholder="TC Number"
            className="px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
          <input type="date" value={issueDate} onChange={e => setIssueDate(e.target.value)}
            className="px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
          <input type="text" value={reason} onChange={e => setReason(e.target.value)} placeholder="Reason for leaving"
            className="px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
        </div>
      </div>

      {/* TC Preview */}
      {student && (
        <div className="bg-white rounded-2xl p-8 shadow-sm border-2 border-slate-200 print:shadow-none print:rounded-none print:border-black max-w-3xl mx-auto">
          <div className="text-center mb-6 pb-4 border-b-2 border-slate-300">
            <h3 className="text-xl font-bold text-slate-800 uppercase">{currentSchool?.name}</h3>
            <p className="text-sm text-slate-500">{currentSchool?.address}</p>
            <p className="text-lg font-bold text-slate-700 mt-3 underline">TRANSFER CERTIFICATE</p>
            {tcNumber && <p className="text-sm text-slate-600 mt-1">TC No: {tcNumber}</p>}
          </div>

          <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
            {[
              ['Name of Student', student.name],
              ['Father\'s Name', student.fatherName || '-'],
              ['Mother\'s Name', student.motherName || '-'],
              ['Date of Birth', student.dob || '-'],
              ['Class', student.class],
              ['Roll No', student.rollNo || '-'],
              ['Aadhar No', student.aadhar || '-'],
              ['Date of Admission', student.admissionDate || '-'],
              ['Session', student.session || '-'],
              ['Category', student.category || '-'],
              ['Reason for Leaving', reason || '-'],
              ['Date of Issue', issueDate],
              ['Conduct', student.tcConduct || 'Good'],
              ['Remarks', student.tcRemarks || '-'],
            ].map(([label, value], i) => (
              <div key={i} className="flex">
                <span className="w-48 font-medium text-slate-600">{`${i + 1}. ${label}`}</span>
                <span className="flex-1 border-b border-dotted border-slate-300 pb-1">{value}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between mt-16 pt-6 text-sm text-slate-500">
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
      )}
    </div>
  );
}
