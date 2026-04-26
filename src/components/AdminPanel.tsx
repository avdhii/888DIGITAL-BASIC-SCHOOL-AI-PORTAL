import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Settings, Plus, Edit2, Trash2, X, Save, School, Key } from 'lucide-react';

interface AdminPanelProps {
  onNavigate: (view: string) => void;
}

export default function AdminPanel({ onNavigate }: AdminPanelProps) {
  const { schools, addSchool, updateSchool, deleteSchool, currentSchool, showNotification } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '', address: '', block: '',
    adminUsername: 'admin', adminPassword: 'admin123',
    teacherUsername: 'teacher', teacherPassword: 'teacher123',
    parentUsername: 'parent', parentPassword: 'parent123',
  });

  const handleSubmit = async () => {
    if (!form.name.trim()) {
      showNotification('School name is required', 'error');
      return;
    }
    if (editingId) {
      await updateSchool(editingId, { ...form });
      setEditingId(null);
    } else {
      await addSchool({ ...form });
    }
    setForm({ name: '', address: '', block: '', adminUsername: 'admin', adminPassword: 'admin123', teacherUsername: 'teacher', teacherPassword: 'teacher123', parentUsername: 'parent', parentPassword: 'parent123' });
    setShowForm(false);
  };

  const handleEdit = (school: typeof schools[0]) => {
    setForm({
      name: school.name, address: school.address || '', block: school.block || '',
      adminUsername: school.adminUsername || 'admin', adminPassword: school.adminPassword || 'admin123',
      teacherUsername: school.teacherUsername || 'teacher', teacherPassword: school.teacherPassword || 'teacher123',
      parentUsername: school.parentUsername || 'parent', parentPassword: school.parentPassword || 'parent123',
    });
    setEditingId(school.id);
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-200 flex items-center justify-center">
            <Settings className="w-5 h-5 text-slate-700" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Admin Panel</h2>
            <p className="text-sm text-slate-500">Manage schools and settings</p>
          </div>
        </div>
        <button onClick={() => { setShowForm(true); setEditingId(null); }}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors">
          <Plus className="w-4 h-4" /> Add School
        </button>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'TC Generator', view: 'tc-generate' },
          { label: 'Bonafide Certificate', view: 'bonafide' },
          { label: 'Result Entry', view: 'results' },
          { label: 'Report Cards', view: 'report-card' },
        ].map(link => (
          <button key={link.view} onClick={() => onNavigate(link.view)}
            className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all text-sm font-medium text-slate-700">
            {link.label}
          </button>
        ))}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">{editingId ? 'Edit School' : 'Add School'}</h3>
              <button onClick={() => setShowForm(false)} className="p-1.5 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <input type="text" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="School Name"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
              <input type="text" value={form.address} onChange={e => setForm(p => ({ ...p, address: e.target.value }))} placeholder="Address"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
              <input type="text" value={form.block} onChange={e => setForm(p => ({ ...p, block: e.target.value }))} placeholder="Block"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />

              <div className="pt-4 border-t border-slate-100">
                <h4 className="text-sm font-semibold text-slate-600 mb-3 flex items-center gap-1.5"><Key className="w-4 h-4" /> Credentials</h4>
                <div className="grid grid-cols-2 gap-3">
                  <input value={form.adminUsername} onChange={e => setForm(p => ({ ...p, adminUsername: e.target.value }))} placeholder="Admin User" className="px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none" />
                  <input value={form.adminPassword} onChange={e => setForm(p => ({ ...p, adminPassword: e.target.value }))} placeholder="Admin Pass" className="px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none" />
                  <input value={form.teacherUsername} onChange={e => setForm(p => ({ ...p, teacherUsername: e.target.value }))} placeholder="Teacher User" className="px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none" />
                  <input value={form.teacherPassword} onChange={e => setForm(p => ({ ...p, teacherPassword: e.target.value }))} placeholder="Teacher Pass" className="px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none" />
                  <input value={form.parentUsername} onChange={e => setForm(p => ({ ...p, parentUsername: e.target.value }))} placeholder="Parent User" className="px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none" />
                  <input value={form.parentPassword} onChange={e => setForm(p => ({ ...p, parentPassword: e.target.value }))} placeholder="Parent Pass" className="px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none" />
                </div>
              </div>

              <button onClick={handleSubmit} className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium flex items-center justify-center gap-2">
                <Save className="w-4 h-4" /> {editingId ? 'Update' : 'Create'} School
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Schools List */}
      <div className="space-y-4">
        {schools.map(school => (
          <div key={school.id} className={`bg-white rounded-2xl p-5 shadow-sm border transition-all ${currentSchool?.id === school.id ? 'border-indigo-300 ring-2 ring-indigo-100' : 'border-slate-100 hover:shadow-md'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
                  <School className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">{school.name}</h3>
                  <p className="text-xs text-slate-500">{school.address || 'No address'} {school.block ? `· ${school.block}` : ''}</p>
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => handleEdit(school)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => { if (window.confirm('Delete this school?')) deleteSchool(school.id); }}
                  className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
