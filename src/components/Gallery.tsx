import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Image as ImageIcon, Plus, Trash2, X } from 'lucide-react';

export default function Gallery() {
  const { gallery, addGalleryImage, deleteGalleryImage, currentSchool, showNotification } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ url: '', title: '', category: '' });
  const [selectedImage, setSelectedImage] = useState<typeof gallery[0] | null>(null);

  const handleAdd = async () => {
    if (!currentSchool || !form.url.trim() || !form.title.trim()) {
      showNotification('URL and title are required', 'error');
      return;
    }
    await addGalleryImage({
      schoolId: currentSchool.id,
      url: form.url,
      title: form.title,
      category: form.category,
      date: new Date().toISOString().split('T')[0],
    });
    setForm({ url: '', title: '', category: '' });
    setShowForm(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
            <ImageIcon className="w-5 h-5 text-pink-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Gallery</h2>
            <p className="text-sm text-slate-500">{gallery.length} photos</p>
          </div>
        </div>
        <button onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors">
          <Plus className="w-4 h-4" /> Add Photo
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Add Photo</h3>
              <button onClick={() => setShowForm(false)} className="p-1.5 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <input type="url" value={form.url} onChange={e => setForm(p => ({ ...p, url: e.target.value }))} placeholder="Image URL"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
              <input type="text" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="Title"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
              <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
                <option value="">Category</option>
                <option value="Events">Events</option>
                <option value="Sports">Sports</option>
                <option value="Classroom">Classroom</option>
                <option value="General">General</option>
              </select>
              <button onClick={handleAdd} className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium">
                Upload Photo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Image Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {gallery.map(img => (
          <div key={img.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer"
            onClick={() => setSelectedImage(img)}>
            <div className="aspect-square bg-slate-100">
              <img src={img.url} alt={img.title} className="w-full h-full object-cover" onError={(e) => {
                (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23cbd5e1"%3E%3Cpath d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/%3E%3C/svg%3E';
              }} />
            </div>
            <div className="p-3">
              <p className="text-sm font-medium text-slate-800 truncate">{img.title}</p>
              <p className="text-xs text-slate-500">{img.date}</p>
            </div>
            <button onClick={(e) => { e.stopPropagation(); deleteGalleryImage(img.id); }}
              className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {gallery.length === 0 && (
        <div className="text-center py-12 text-slate-400 bg-white rounded-2xl border border-slate-100">
          <ImageIcon className="w-10 h-10 mx-auto mb-2 opacity-50" />
          <p>No photos in gallery</p>
        </div>
      )}

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <button onClick={() => setSelectedImage(null)} className="absolute top-4 right-4 p-2 text-white/60 hover:text-white"><X className="w-8 h-8" /></button>
          <img src={selectedImage.url} alt={selectedImage.title} className="max-w-full max-h-[85vh] object-contain rounded-lg" />
          <div className="absolute bottom-6 text-center text-white">
            <p className="font-medium">{selectedImage.title}</p>
            <p className="text-sm text-white/60">{selectedImage.date}</p>
          </div>
        </div>
      )}
    </div>
  );
}
