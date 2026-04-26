import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Users, UserCog, Bell, Image, CalendarCheck, BookOpen, TrendingUp, Award, ClipboardList } from 'lucide-react';

interface DashboardProps {
  onNavigate: (view: string) => void;
  userRole: 'admin' | 'teacher' | 'parent' | 'district-admin';
}

export default function Dashboard({ onNavigate, userRole }: DashboardProps) {
  const { students, staff, notices, gallery, homework, results, currentSchool } = useAppContext();

  const stats = [
    { label: 'Total Students', value: students.length, icon: Users, color: 'from-blue-500 to-indigo-600', bg: 'bg-blue-500/10', link: 'students' },
    { label: 'Staff Members', value: staff.length, icon: UserCog, color: 'from-emerald-500 to-teal-600', bg: 'bg-emerald-500/10', link: 'staff' },
    { label: 'Notices', value: notices.length, icon: Bell, color: 'from-amber-500 to-orange-600', bg: 'bg-amber-500/10', link: 'notices' },
    { label: 'Gallery', value: gallery.length, icon: Image, color: 'from-purple-500 to-pink-600', bg: 'bg-purple-500/10', link: 'gallery' },
    { label: 'Homework', value: homework.length, icon: BookOpen, color: 'from-rose-500 to-red-600', bg: 'bg-rose-500/10', link: 'homework' },
    { label: 'Results', value: results.length, icon: ClipboardList, color: 'from-cyan-500 to-blue-600', bg: 'bg-cyan-500/10', link: 'results' },
  ];

  const quickActions = [
    { label: 'Mark Attendance', icon: CalendarCheck, view: 'attendance', roles: ['admin', 'teacher'] },
    { label: 'Add Student', icon: Users, view: 'admission', roles: ['admin'] },
    { label: 'View Results', icon: Award, view: 'report-card', roles: ['admin', 'teacher', 'parent'] },
    { label: 'Assign Homework', icon: BookOpen, view: 'homework', roles: ['admin', 'teacher'] },
    { label: 'View Analytics', icon: TrendingUp, view: 'design-concept', roles: ['admin'] },
  ].filter(a => a.roles.includes(userRole));

  // Class distribution
  const classDistribution = students.reduce((acc, s) => {
    acc[s.class] = (acc[s.class] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 p-8 text-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Welcome Back! 👋</h1>
          <p className="text-indigo-100/80 text-lg">{currentSchool?.name || 'School Management Portal'}</p>
          <p className="text-indigo-200/60 text-sm mt-1 capitalize">Logged in as {userRole}</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <button
              key={stat.label}
              onClick={() => onNavigate(stat.link)}
              className="group bg-white rounded-2xl p-5 shadow-sm hover:shadow-md border border-slate-100 transition-all duration-300 hover:-translate-y-1 text-left"
            >
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                <Icon className="w-5 h-5 text-slate-700" />
              </div>
              <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
              <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  onClick={() => onNavigate(action.view)}
                  className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-200 transition-all duration-200 text-left group"
                >
                  <Icon className="w-5 h-5 text-slate-500 group-hover:text-indigo-600 transition-colors" />
                  <span className="text-sm font-medium text-slate-700 group-hover:text-indigo-700">{action.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Class Distribution */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Class Distribution</h3>
          {Object.keys(classDistribution).length > 0 ? (
            <div className="space-y-3">
              {Object.entries(classDistribution).sort().map(([cls, count]) => {
                const maxCount = Math.max(...Object.values(classDistribution));
                const percentage = maxCount > 0 ? (count / maxCount) * 100 : 0;
                return (
                  <div key={cls} className="flex items-center gap-3">
                    <span className="text-sm font-medium text-slate-600 w-20 truncate">Class {cls}</span>
                    <div className="flex-1 bg-slate-100 rounded-full h-2.5">
                      <div
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-sm font-bold text-slate-700 w-8 text-right">{count}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-slate-400 text-sm">No students enrolled yet</p>
          )}
        </div>
      </div>

      {/* Recent Notices */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Recent Notices</h3>
        {notices.length > 0 ? (
          <div className="space-y-3">
            {notices.slice(0, 5).map(notice => (
              <div key={notice.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="w-2 h-2 mt-2 rounded-full bg-indigo-500 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-slate-800">{notice.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{notice.date} · {notice.author}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-400 text-sm">No notices posted yet</p>
        )}
      </div>
    </div>
  );
}
