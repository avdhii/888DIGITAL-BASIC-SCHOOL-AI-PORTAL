import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { FileText, Printer } from 'lucide-react';

export default function BonafideCertificate() {
  const { students, currentSchool } = useAppContext();
  const [selectedStudent, setSelectedStudent] = useState('');
  const [purpose, setPurpose] = useState('');
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);
  const [certNo, setCertNo] = useState('');

  const student = students.find(s => s.id === selectedStudent);

  return (
    <div>
      <div className="flex items-center justify-between mb-6 print:hidden">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
            <FileText className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Bonafide Certificate</h2>
            <p className="text-sm text-slate-500">Generate bonafide certificates for students</p>
          </div>
        </div>
        {student && (
          <button onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors">
            <Printer className="w-4 h-4" /> Print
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
          <input type="text" value={certNo} onChange={e => setCertNo(e.target.value)} placeholder="Certificate Number"
            className="px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
          <input type="date" value={issueDate} onChange={e => setIssueDate(e.target.value)}
            className="px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
          <input type="text" value={purpose} onChange={e => setPurpose(e.target.value)} placeholder="Purpose (e.g., Bank Account, Scholarship)"
            className="px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
        </div>
      </div>

      {/* Certificate Preview */}
      {student && (
        <div className="bg-white rounded-2xl p-10 shadow-sm border-2 border-slate-200 max-w-3xl mx-auto print:shadow-none print:rounded-none print:border-black">
          {/* Header */}
          <div className="text-center mb-8 pb-4 border-b-2 border-slate-300">
            <h3 className="text-xl font-bold text-slate-800 uppercase">{currentSchool?.name}</h3>
            <p className="text-sm text-slate-500">{currentSchool?.address}</p>
            <p className="text-lg font-bold text-slate-700 mt-4 underline">BONAFIDE CERTIFICATE</p>
            {certNo && <p className="text-sm text-slate-600 mt-1">Certificate No: {certNo}</p>}
          </div>

          {/* Body */}
          <div className="text-sm text-slate-700 leading-8 mb-8">
            <p className="mb-4">
              This is to certify that <strong className="text-slate-900">{student.name}</strong>,
              {student.gender === 'Male' ? ' Son' : student.gender === 'Female' ? ' Daughter' : ' Child'} of
              <strong className="text-slate-900"> {student.fatherName || '___________'}</strong> and
              <strong className="text-slate-900"> {student.motherName || '___________'}</strong>,
              is a bonafide student of this school studying in
              <strong className="text-slate-900"> Class {student.class}</strong> during the academic session
              <strong className="text-slate-900"> {student.session || new Date().getFullYear()}</strong>.
            </p>
            <p className="mb-4">
              {student.dob && (
                <>His/Her date of birth as per our records is <strong className="text-slate-900">{student.dob}</strong>.</>
              )}
            </p>
            {purpose && (
              <p className="mb-4">
                This certificate is issued for the purpose of <strong className="text-slate-900">{purpose}</strong>.
              </p>
            )}
            <p>
              I wish him/her success in all future endeavors.
            </p>
          </div>

          {/* Footer */}
          <div className="flex justify-between items-end mt-16">
            <div className="text-sm text-slate-500">
              <p>Date: {issueDate}</p>
              <p>Place: {currentSchool?.address || '___________'}</p>
            </div>
            <div className="text-center">
              <div className="w-40 border-b border-slate-300 mb-1" />
              <p className="text-sm text-slate-500">Principal / Head Master</p>
              <p className="text-xs text-slate-400">Seal & Signature</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
