import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { Users, Search, Edit2, Trash2, Eye, Download, X } from 'lucide-react';
import * as XLSX from 'xlsx';

interface StudentRecordsProps {
  onNavigate: (view: string) => void;
  userRole: string;
}

export default function StudentRecords({ onNavigate, userRole }: StudentRecordsProps) {
  const { students, deleteStudent, updateStudent, currentSchool, showNotification } = useAppContext();
  const [search, setSearch] = useState('');
  const [filterClass, setFilterClass] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Record<string, string>>({});
  const [viewStudent, setViewStudent] = useState<typeof students[0] | null>(null);

  const classes = useMemo(() => [...new Set(students.map(s => s.class))].sort(), [students]);

  const filtered = useMemo(() => {
    return students.filter(s => {
      const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.rollNo?.toLowerCase().includes(search.toLowerCase()) ||
        s.fatherName?.toLowerCase().includes(search.toLowerCase());
      const matchClass = !filterClass || s.class === filterClass;
      return matchSearch && matchClass;
    });
  }, [students, search, filterClass]);

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      await deleteStudent(id);
    }
  };

  const handleEdit = (student: typeof students[0]) => {
    setEditingId(student.id);
    setEditData({ name: student.name, class: student.class, rollNo: student.rollNo || '', phoneNo: student.phoneNo || '' });
  };

  const handleSaveEdit = async () => {
    if (editingId) {
      await updateStudent(editingId, editData);
      setEditingId(null);
    }
  };

  const exportToExcel = () => {
    const data = filtered.map(s => ({
      Name: s.name, Class: s.class, 'Roll No': s.rollNo, Gender: s.gender,
      'Father Name': s.fatherName, 'Mother Name': s.motherName, Phone: s.phoneNo,
      DOB: s.dob, Aadhar: s.aadhar, Address: s.address,
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Students');
    XLSX.writeFile(wb, `${currentSchool?.name || 'school'}_students.xlsx`);
    showNotification('Excel exported successfully', 'success');
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Student Records</h2>
            <p className="text-sm text-slate-500">{filtered.length} students</p>
          </div>
        </div>
        <button onClick={exportToExcel} className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 transition-colors">
          <Download className="w-4 h-4" /> Export Excel
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, roll no, father name..."
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm" />
        </div>
        <select value={filterClass} onChange={e => setFilterClass(e.target.value)}
          className="px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm">
          <option value="">All Classes</option>
          {classes.map(c => <option key={c} value={c}>Class {c}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">#</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Name</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Class</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Roll No</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Father</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Phone</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((student, i) => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 text-sm text-slate-500">{i + 1}</td>
                  <td className="px-4 py-3">
                    {editingId === student.id ? (
                      <input value={editData.name} onChange={e => setEditData(p => ({ ...p, name: e.target.value }))}
                        className="px-2 py-1 border rounded-lg text-sm w-full" />
                    ) : (
                      <span className="text-sm font-medium text-slate-800">{student.name}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {editingId === student.id ? (
                      <input value={editData.class} onChange={e => setEditData(p => ({ ...p, class: e.target.value }))}
                        className="px-2 py-1 border rounded-lg text-sm w-20" />
                    ) : (
                      <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-medium">{student.class}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600">{student.rollNo || '-'}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{student.fatherName || '-'}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{student.phoneNo || '-'}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      {editingId === student.id ? (
                        <>
                          <button onClick={handleSaveEdit} className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg text-xs font-medium">Save</button>
                          <button onClick={() => setEditingId(null)} className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-lg text-xs">Cancel</button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => setViewStudent(student)} className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                          {userRole === 'admin' && (
                            <>
                              <button onClick={() => handleEdit(student)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button onClick={() => handleDelete(student.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            <Users className="w-10 h-10 mx-auto mb-2 opacity-50" />
            <p>No students found</p>
          </div>
        )}
      </div>

      {/* View Modal */}
      {viewStudent && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setViewStudent(null)}>
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800">{viewStudent.name}</h3>
              <button onClick={() => setViewStudent(null)} className="p-1.5 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                ['Class', viewStudent.class], ['Roll No', viewStudent.rollNo], ['Gender', viewStudent.gender],
                ['DOB', viewStudent.dob], ['Category', viewStudent.category], ['Aadhar', viewStudent.aadhar],
                ['Father', viewStudent.fatherName], ['Mother', viewStudent.motherName],
                ['Phone', viewStudent.phoneNo], ['Address', viewStudent.address],
                ['Session', viewStudent.session], ['Admission Date', viewStudent.admissionDate],
              ].map(([label, value]) => (
                <div key={label as string}>
                  <p className="text-slate-500 text-xs">{label}</p>
                  <p className="text-slate-800 font-medium">{value || '-'}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
