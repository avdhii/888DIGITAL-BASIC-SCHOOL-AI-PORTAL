import React from 'react';
import { useAppContext } from '../context/AppContext';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

export default function Notification() {
  const { notification, showNotification } = useAppContext();

  if (!notification) return null;

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-400" />,
    error: <XCircle className="w-5 h-5 text-red-400" />,
    info: <Info className="w-5 h-5 text-blue-400" />,
  };

  const bgColors = {
    success: 'bg-emerald-500/10 border-emerald-500/30',
    error: 'bg-red-500/10 border-red-500/30',
    info: 'bg-blue-500/10 border-blue-500/30',
  };

  return (
    <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-2">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-sm shadow-lg ${bgColors[notification.type]}`}>
        {icons[notification.type]}
        <span className="text-white text-sm font-medium">{notification.message}</span>
        <button onClick={() => showNotification('', 'info')} className="ml-2 text-slate-400 hover:text-white transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
