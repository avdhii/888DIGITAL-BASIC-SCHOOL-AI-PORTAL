import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { UserPlus, Save, X } from 'lucide-react';
import { Student } from '../types';

const CLASSES = ['Nursery', 'LKG', 'UKG', '1', '2', '3', '4', '5', '6', '7', '8'];
const CATEGORIES = ['General', 'OBC', 'SC', 'ST', 'EWS'];
const GENDERS = ['Male', 'Female', 'Other'];

export default function AdmissionForm() {
  const { addStudent, currentSchool, students, showNotification } = useAppContext();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<Partial<Student>>({
    name: '', class: '', rollNo: '', attendance: 0, session: new Date().getFullYear().toString(),
    dob: '', gender: '', category: '', fatherName: '', motherName: '', phoneNo: '', address: '',
    aadhar: '', admissionDate: new Date().toISOString().split('T')[0],
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentSchool) return;
    if (!formData.name?.trim() || !formData.class) {
      showNotification('Name and Class are required', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const serialNo = String(students.length + 1).padStart(3, '0');
      await addStudent({
        ...formData,
        schoolId: currentSchool.id,
        serialNo,
        attendance: 0,
      } as Omit<Student, 'id'>);
      setFormData({
        name: '', class: '', rollNo: '', attendance: 0, session: new Date().getFullYear().toString(),
        dob: '', gender: '', category: '', fatherName: '', motherName: '', phoneNo: '', address: '',
        aadhar: '', admissionDate: new Date().toISOString().split('T')[0],
      });
    } catch {
      showNotification('Failed to add student', 'error');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
          <UserPlus className="w-5 h-5 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">New Admission</h2>
          <p className="text-sm text-slate-500">Add a new student to the school records</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="grid md:grid-cols-2 gap-5">
          {/* Basic Info */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-slate-600 uppercase tracking-wider mb-3">Basic Information</h3>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
            <input type="text" value={formData.name} onChange={e => handleChange('name', e.target.value)} required
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" placeholder="Student name" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Class *</label>
            <select value={formData.class} onChange={e => handleChange('class', e.target.value)} required
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all">
              <option value="">Select Class</option>
              {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Roll No</label>
            <input type="text" value={formData.rollNo} onChange={e => handleChange('rollNo', e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" placeholder="Roll number" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth</label>
            <input type="date" value={formData.dob} onChange={e => handleChange('dob', e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Gender</label>
            <select value={formData.gender} onChange={e => handleChange('gender', e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all">
              <option value="">Select</option>
              {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
            <select value={formData.category} onChange={e => handleChange('category', e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all">
              <option value="">Select</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Admission Date</label>
            <input type="date" value={formData.admissionDate} onChange={e => handleChange('admissionDate', e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Aadhar No</label>
            <input type="text" value={formData.aadhar} onChange={e => handleChange('aadhar', e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" placeholder="12-digit Aadhar" maxLength={12} />
          </div>

          {/* Guardian Info */}
          <div className="md:col-span-2 mt-4">
            <h3 className="text-sm font-semibold text-slate-600 uppercase tracking-wider mb-3">Guardian Information</h3>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Father's Name</label>
            <input type="text" value={formData.fatherName} onChange={e => handleChange('fatherName', e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" placeholder="Father's name" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Mother's Name</label>
            <input type="text" value={formData.motherName} onChange={e => handleChange('motherName', e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" placeholder="Mother's name" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
            <input type="tel" value={formData.phoneNo} onChange={e => handleChange('phoneNo', e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" placeholder="Phone number" maxLength={10} />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
            <input type="text" value={formData.address} onChange={e => handleChange('address', e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" placeholder="Full address" />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-slate-100">
          <button type="button" onClick={() => setFormData({ name: '', class: '', rollNo: '', attendance: 0 })}
            className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors flex items-center gap-2">
            <X className="w-4 h-4" /> Clear
          </button>
          <button type="submit" disabled={isSubmitting}
            className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all flex items-center gap-2 disabled:opacity-50">
            <Save className="w-4 h-4" /> {isSubmitting ? 'Saving...' : 'Register Student'}
          </button>
        </div>
      </form>
    </div>
  );
}
