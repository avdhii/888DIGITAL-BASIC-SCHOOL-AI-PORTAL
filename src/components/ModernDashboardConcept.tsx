import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Palette, Users, BookOpen, CalendarCheck, Award, TrendingUp, Bell, Zap } from 'lucide-react';

export default function ModernDashboardConcept() {
  const { students, staff, homework, results, notices } = useAppContext();

  const stats = [
    { label: 'Students', value: students.length, change: '+12%', icon: Users, gradient: 'from-blue-500 to-cyan-400' },
    { label: 'Homework', value: homework.length, change: '+5%', icon: BookOpen, gradient: 'from-purple-500 to-pink-400' },
    { label: 'Results', value: results.length, change: '+8%', icon: Award, gradient: 'from-amber-500 to-orange-400' },
    { label: 'Notices', value: notices.length, change: '+3%', icon: Bell, gradient: 'from-emerald-500 to-teal-400' },
  ];

  // Generate class distribution for a simple chart
  const classData = students.reduce((acc, s) => {
    acc[s.class] = (acc[s.class] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const maxStudents = Math.max(...Object.values(classData), 1);

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
          <Palette className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Design Lab</h2>
          <p className="text-sm text-slate-500">Modern analytics dashboard concept</p>
        </div>
      </div>

      {/* Modern Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="relative overflow-hidden bg-white rounded-2xl p-5 shadow-sm border border-slate-100 group hover:shadow-lg transition-all duration-300">
              <div className={`absolute -top-4 -right-4 w-20 h-20 rounded-full bg-gradient-to-br ${stat.gradient} opacity-10 group-hover:opacity-20 transition-opacity`} />
              <div className="relative">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-3 shadow-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs text-slate-500">{stat.label}</p>
                  <span className="text-xs font-medium text-emerald-600 flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> {stat.change}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Class Distribution Bar Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Student Distribution</h3>
          {Object.keys(classData).length > 0 ? (
            <div className="flex items-end gap-3 h-48">
              {Object.entries(classData).sort().map(([cls, count], i) => {
                const height = (count / maxStudents) * 100;
                const colors = ['bg-blue-500', 'bg-indigo-500', 'bg-violet-500', 'bg-purple-500', 'bg-pink-500', 'bg-rose-500', 'bg-amber-500', 'bg-emerald-500'];
                return (
                  <div key={cls} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-xs font-medium text-slate-700">{count}</span>
                    <div className="w-full rounded-t-lg transition-all duration-500 hover:opacity-80"
                      style={{ height: `${height}%`, minHeight: '8px' }}>
                      <div className={`w-full h-full rounded-t-lg ${colors[i % colors.length]}`} />
                    </div>
                    <span className="text-xs text-slate-500 mt-1 truncate w-full text-center">{cls}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-slate-400 py-12">No data available</p>
          )}
        </div>

        {/* Activity Feed */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { icon: Zap, text: `${students.length} students enrolled`, color: 'text-blue-500 bg-blue-50', time: 'Active' },
              { icon: BookOpen, text: `${homework.length} homework assignments`, color: 'text-purple-500 bg-purple-50', time: 'Recent' },
              { icon: Award, text: `${results.length} results recorded`, color: 'text-amber-500 bg-amber-50', time: 'Recent' },
              { icon: Bell, text: `${notices.length} notices published`, color: 'text-emerald-500 bg-emerald-50', time: 'Recent' },
              { icon: Users, text: `${staff.length} staff members`, color: 'text-cyan-500 bg-cyan-50', time: 'Active' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className={`w-8 h-8 rounded-lg ${item.color} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-700 truncate">{item.text}</p>
                  </div>
                  <span className="text-xs text-slate-400 flex-shrink-0">{item.time}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
