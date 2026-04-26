import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { BookOpen, Plus, Edit2, Trash2, X, Save, Calendar } from 'lucide-react';

interface HomeworkProps {
  userRole: string;
}

export default function Homework({ userRole }: HomeworkProps) {
  const { homework, addHomework, updateHomework, deleteHomework, currentSchool, showNotification } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filterClass, setFilterClass] = useState('');
  const [form, setForm] = useState({ class: '', subject: '', description: '', dueDate: '' });

  const CLASSES = ['Nursery', 'LKG', 'UKG', '1', '2', '3', '4', '5', '6', '7', '8'];
  const SUBJECTS = ['Hindi', 'English', 'Math', 'Science', 'Social Science', 'Sanskrit', 'Computer'];

  const filtered = useMemo(() =>
    homework.filter(h => !filterClass || h.class === filterClass),
    [homework, filterClass]
  );

  const handleSubmit = async () => {
    if (!currentSchool || !form.class || !form.subject || !form.description.trim()) {
      showNotification('Class, subject, and description are required', 'error');
      return;
    }
    if (editingId) {
      await updateHomework(editingId, { ...form });
      setEditingId(null);
    } else {
      await addHomework({
        schoolId: currentSchool.id,
        ...form,
        date: new Date().toISOString().split('T')[0],
      });
    }
    setForm({ class: '', subject: '', description: '', dueDate: '' });
    setShowForm(false);
  };

  const handleEdit = (hw: typeof homework[0]) => {
    setForm({ class: hw.class, subject: hw.subject, description: hw.description, dueDate: hw.dueDate || '' });
    setEditingId(hw.id);
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-rose-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Homework</h2>
            <p className="text-sm text-slate-500">{filtered.length} assignments</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <select value={filterClass} onChange={e => setFilterClass(e.target.value)}
            className="px-3 py-2 border border-slate-200 rounded-xl text-sm outline-none">
            <option value="">All Classes</option>
            {CLASSES.map(c => <option key={c} value={c}>Class {c}</option>)}
          </select>
          {(userRole === 'admin' || userRole === 'teacher') && (
            <button onClick={() => { setShowForm(true); setEditingId(null); setForm({ class: '', subject: '', description: '', dueDate: '' }); }}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors">
              <Plus className="w-4 h-4" /> Assign
            </button>
          )}
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">{editingId ? 'Edit Homework' : 'Assign Homework'}</h3>
              <button onClick={() => setShowForm(false)} className="p-1.5 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <select value={form.class} onChange={e => setForm(p => ({ ...p, class: e.target.value }))}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
                <option value="">Select Class</option>
                {CLASSES.map(c => <option key={c} value={c}>Class {c}</option>)}
              </select>
              <select value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
                <option value="">Select Subject</option>
                {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} placeholder="Homework description" rows={3}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none" />
              <input type="date" value={form.dueDate} onChange={e => setForm(p => ({ ...p, dueDate: e.target.value }))}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
              <button onClick={handleSubmit} className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium flex items-center justify-center gap-2">
                <Save className="w-4 h-4" /> {editingId ? 'Update' : 'Assign'} Homework
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Homework Cards */}
      <div className="space-y-3">
        {filtered.map(hw => (
          <div key={hw.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-medium">Class {hw.class}</span>
                  <span className="px-2.5 py-0.5 bg-purple-50 text-purple-700 rounded-lg text-xs font-medium">{hw.subject}</span>
                </div>
                <p className="text-sm text-slate-700 whitespace-pre-wrap">{hw.description}</p>
                <div className="flex items-center gap-3 mt-3 text-xs text-slate-500">
                  <span>Assigned: {hw.date}</span>
                  {hw.dueDate && <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Due: {hw.dueDate}</span>}
                </div>
              </div>
              {(userRole === 'admin' || userRole === 'teacher') && (
                <div className="flex gap-1 ml-4">
                  <button onClick={() => handleEdit(hw)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => deleteHomework(hw.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-slate-400 bg-white rounded-2xl border border-slate-100">
          <BookOpen className="w-10 h-10 mx-auto mb-2 opacity-50" />
          <p>No homework assigned</p>
        </div>
      )}
    </div>
  );
}
