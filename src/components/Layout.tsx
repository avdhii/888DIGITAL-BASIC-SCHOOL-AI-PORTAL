import React, { useState, ReactNode } from 'react';
import { useAppContext } from '../context/AppContext';
import {
  LayoutDashboard, UserPlus, Users, CalendarCheck, Clock, Bell, UserCog,
  Image, Settings, FileText, ClipboardList, Award, BookOpen, Building2,
  LogOut, Menu, X, ChevronRight, GraduationCap, Palette
} from 'lucide-react';

interface LayoutProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onLogout: () => void;
  userRole: 'admin' | 'teacher' | 'parent' | 'district-admin';
  children: ReactNode;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'teacher', 'parent', 'district-admin'] },
  { id: 'district-view', label: 'District Overview', icon: Building2, roles: ['district-admin'] },
  { id: 'admission', label: 'Admission', icon: UserPlus, roles: ['admin'] },
  { id: 'students', label: 'Students', icon: Users, roles: ['admin', 'teacher', 'parent'] },
  { id: 'attendance', label: 'Attendance', icon: CalendarCheck, roles: ['admin', 'teacher'] },
  { id: 'timetable', label: 'Timetable', icon: Clock, roles: ['admin', 'teacher', 'parent'] },
  { id: 'results', label: 'Result Entry', icon: ClipboardList, roles: ['admin', 'teacher'] },
  { id: 'report-card', label: 'Report Card', icon: Award, roles: ['admin', 'teacher', 'parent'] },
  { id: 'homework', label: 'Homework', icon: BookOpen, roles: ['admin', 'teacher', 'parent'] },
  { id: 'notices', label: 'Notices', icon: Bell, roles: ['admin', 'teacher', 'parent'] },
  { id: 'staff', label: 'Staff', icon: UserCog, roles: ['admin'] },
  { id: 'gallery', label: 'Gallery', icon: Image, roles: ['admin', 'teacher', 'parent'] },
  { id: 'tc-generate', label: 'TC Generator', icon: FileText, roles: ['admin'] },
  { id: 'bonafide', label: 'Bonafide', icon: FileText, roles: ['admin'] },
  { id: 'admin', label: 'Admin Panel', icon: Settings, roles: ['admin'] },
  { id: 'design-concept', label: 'Design Lab', icon: Palette, roles: ['admin'] },
];

export default function Layout({ currentView, onNavigate, onLogout, userRole, children }: LayoutProps) {
  const { currentSchool } = useAppContext();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredItems = navItems.filter(item => item.roles.includes(userRole));

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 h-screen w-72 bg-gradient-to-b from-slate-900 to-indigo-950 z-50 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        {/* Header */}
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-white font-bold text-sm leading-tight truncate max-w-[160px]">{currentSchool?.name || 'School Portal'}</h2>
                <span className="text-indigo-300/60 text-xs capitalize">{userRole}</span>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white/60 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { onNavigate(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-indigo-500/20 text-indigo-200 shadow-lg shadow-indigo-500/10'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4.5 h-4.5 flex-shrink-0 ${isActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-indigo-400'}`} />
                <span className="truncate">{item.label}</span>
                {isActive && <ChevronRight className="w-4 h-4 ml-auto text-indigo-400" />}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all"
          >
            <LogOut className="w-4.5 h-4.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-lg hover:bg-slate-100 transition-colors">
            <Menu className="w-5 h-5 text-slate-700" />
          </button>
          <h1 className="font-bold text-slate-800 text-sm truncate">{currentSchool?.name || 'School Portal'}</h1>
          <div className="w-9" />
        </header>

        <div className="p-4 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
