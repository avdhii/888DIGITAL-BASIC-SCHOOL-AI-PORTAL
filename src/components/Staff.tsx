import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { UserCog, Plus, Edit2, Trash2, X, Save, Phone, Mail } from 'lucide-react';

interface StaffProps {
  userRole: string;
}

export default function Staff({ userRole }: StaffProps) {
  const { staff, addStaff, updateStaff, deleteStaff, currentSchool, showNotification } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', role: '', phone: '', email: '', qualification: '' });

  const handleSubmit = async () => {
    if (!currentSchool || !form.name.trim() || !form.role.trim()) {
      showNotification('Name and role are required', 'error');
      return;
    }

    if (editingId) {
      await updateStaff(editingId, { ...form });
      setEditingId(null);
    } else {
      await addStaff({ schoolId: currentSchool.id, ...form });
    }
    setForm({ name: '', role: '', phone: '', email: '', qualification: '' });
    setShowForm(false);
  };

  const handleEdit = (member: typeof staff[0]) => {
    setForm({ name: member.name, role: member.role, phone: member.phone, email: member.email, qualification: member.qualification || '' });
    setEditingId(member.id);
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
            <UserCog className="w-5 h-5 text-teal-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Staff</h2>
            <p className="text-sm text-slate-500">{staff.length} members</p>
          </div>
        </div>
        {userRole === 'admin' && (
          <button onClick={() => { setShowForm(true); setEditingId(null); setForm({ name: '', role: '', phone: '', email: '', qualification: '' }); }}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors">
            <Plus className="w-4 h-4" /> Add Staff
          </button>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">{editingId ? 'Edit Staff' : 'Add Staff'}</h3>
              <button onClick={() => setShowForm(false)} className="p-1.5 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <input type="text" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Full Name" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
              <select value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value }))} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
                <option value="">Select Role</option>
                <option value="Principal">Principal</option>
                <option value="Teacher">Teacher</option>
                <option value="Clerk">Clerk</option>
                <option value="Peon">Peon</option>
                <option value="Cook">Cook</option>
              </select>
              <input type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="Phone" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
              <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="Email" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
              <input type="text" value={form.qualification} onChange={e => setForm(p => ({ ...p, qualification: e.target.value }))} placeholder="Qualification" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
              <button onClick={handleSubmit} className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium flex items-center justify-center gap-2">
                <Save className="w-4 h-4" /> {editingId ? 'Update' : 'Add'} Staff
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Staff Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {staff.map(member => (
          <div key={member.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                {member.name.charAt(0)}
              </div>
              {userRole === 'admin' && (
                <div className="flex gap-1">
                  <button onClick={() => handleEdit(member)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg"><Edit2 className="w-3.5 h-3.5" /></button>
                  <button onClick={() => deleteStaff(member.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              )}
            </div>
            <h3 className="text-sm font-semibold text-slate-800">{member.name}</h3>
            <p className="text-xs text-indigo-600 font-medium mt-0.5">{member.role}</p>
            {member.qualification && <p className="text-xs text-slate-500 mt-1">{member.qualification}</p>}
            <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5">
              {member.phone && (
                <p className="text-xs text-slate-500 flex items-center gap-1.5"><Phone className="w-3 h-3" />{member.phone}</p>
              )}
              {member.email && (
                <p className="text-xs text-slate-500 flex items-center gap-1.5"><Mail className="w-3 h-3" />{member.email}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {staff.length === 0 && (
        <div className="text-center py-12 text-slate-400 bg-white rounded-2xl border border-slate-100">
          <UserCog className="w-10 h-10 mx-auto mb-2 opacity-50" />
          <p>No staff members added yet</p>
        </div>
      )}
    </div>
  );
}
