import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Bell, Plus, Edit2, Trash2, X, Save } from 'lucide-react';

interface NoticesProps {
  userRole: string;
}

export default function Notices({ userRole }: NoticesProps) {
  const { notices, addNotice, updateNotice, deleteNotice, currentSchool, showNotification } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ title: '', content: '', category: '' });

  const handleSubmit = async () => {
    if (!currentSchool || !form.title.trim() || !form.content.trim()) {
      showNotification('Title and content are required', 'error');
      return;
    }

    if (editingId) {
      await updateNotice(editingId, { ...form });
      setEditingId(null);
    } else {
      await addNotice({
        schoolId: currentSchool.id,
        title: form.title,
        content: form.content,
        category: form.category,
        date: new Date().toISOString().split('T')[0],
        author: userRole,
      });
    }
    setForm({ title: '', content: '', category: '' });
    setShowForm(false);
  };

  const handleEdit = (notice: typeof notices[0]) => {
    setForm({ title: notice.title, content: notice.content, category: notice.category || '' });
    setEditingId(notice.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this notice?')) {
      await deleteNotice(id);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
            <Bell className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Notices</h2>
            <p className="text-sm text-slate-500">{notices.length} announcements</p>
          </div>
        </div>
        {(userRole === 'admin' || userRole === 'teacher') && (
          <button onClick={() => { setShowForm(true); setEditingId(null); setForm({ title: '', content: '', category: '' }); }}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors">
            <Plus className="w-4 h-4" /> New Notice
          </button>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800">{editingId ? 'Edit Notice' : 'New Notice'}</h3>
              <button onClick={() => setShowForm(false)} className="p-1.5 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <input type="text" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="Notice title"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
              <textarea value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))} placeholder="Notice content" rows={4}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none" />
              <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
                <option value="">Category (optional)</option>
                <option value="General">General</option>
                <option value="Academic">Academic</option>
                <option value="Event">Event</option>
                <option value="Holiday">Holiday</option>
              </select>
              <button onClick={handleSubmit}
                className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium flex items-center justify-center gap-2">
                <Save className="w-4 h-4" /> {editingId ? 'Update' : 'Publish'} Notice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notice Cards */}
      <div className="space-y-4">
        {notices.length > 0 ? notices.map(notice => (
          <div key={notice.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {notice.category && (
                    <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-medium">{notice.category}</span>
                  )}
                  <span className="text-xs text-slate-400">{notice.date}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-1">{notice.title}</h3>
                <p className="text-sm text-slate-600 whitespace-pre-wrap">{notice.content}</p>
                <p className="text-xs text-slate-400 mt-3">By {notice.author}</p>
              </div>
              {userRole === 'admin' && (
                <div className="flex gap-1 ml-4">
                  <button onClick={() => handleEdit(notice)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(notice.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                </div>
              )}
            </div>
          </div>
        )) : (
          <div className="text-center py-12 text-slate-400 bg-white rounded-2xl border border-slate-100">
            <Bell className="w-10 h-10 mx-auto mb-2 opacity-50" />
            <p>No notices posted yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
