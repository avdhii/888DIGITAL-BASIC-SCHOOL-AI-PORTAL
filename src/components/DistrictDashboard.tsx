import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { Building2, Users, UserCog, TrendingUp } from 'lucide-react';
import { School } from '../types';

interface DistrictDashboardProps {
  onSchoolSelect: (school: School) => void;
}

export default function DistrictDashboard({ onSchoolSelect }: DistrictDashboardProps) {
  const { schools, students, staff } = useAppContext();

  const schoolStats = useMemo(() => {
    return schools.map(school => ({
      school,
      studentCount: students.filter(s => s.schoolId === school.id).length,
      staffCount: staff.filter(s => s.schoolId === school.id).length,
    }));
  }, [schools, students, staff]);

  const totalStudents = schoolStats.reduce((sum, s) => sum + s.studentCount, 0);
  const totalStaff = schoolStats.reduce((sum, s) => sum + s.staffCount, 0);

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
          <Building2 className="w-5 h-5 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">District Overview</h2>
          <p className="text-sm text-slate-500">Manage all schools in the district</p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 text-center">
          <Building2 className="w-8 h-8 mx-auto mb-2 text-indigo-500" />
          <p className="text-2xl font-bold text-slate-800">{schools.length}</p>
          <p className="text-sm text-slate-500">Schools</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 text-center">
          <Users className="w-8 h-8 mx-auto mb-2 text-blue-500" />
          <p className="text-2xl font-bold text-slate-800">{totalStudents}</p>
          <p className="text-sm text-slate-500">Total Students</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 text-center">
          <UserCog className="w-8 h-8 mx-auto mb-2 text-emerald-500" />
          <p className="text-2xl font-bold text-slate-800">{totalStaff}</p>
          <p className="text-sm text-slate-500">Total Staff</p>
        </div>
      </div>

      {/* School Cards */}
      <h3 className="text-lg font-bold text-slate-800 mb-4">Schools</h3>
      <div className="grid md:grid-cols-2 gap-4">
        {schoolStats.map(({ school, studentCount, staffCount }) => (
          <button
            key={school.id}
            onClick={() => onSchoolSelect(school)}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg hover:border-indigo-200 transition-all text-left group"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                {school.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 group-hover:text-indigo-700 transition-colors">{school.name}</h4>
                <p className="text-xs text-slate-500">{school.address || 'No address'}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5 text-sm text-slate-600">
                <Users className="w-4 h-4 text-blue-500" />
                <span>{studentCount} students</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-slate-600">
                <UserCog className="w-4 h-4 text-emerald-500" />
                <span>{staffCount} staff</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {schools.length === 0 && (
        <div className="text-center py-12 text-slate-400 bg-white rounded-2xl border border-slate-100">
          <Building2 className="w-10 h-10 mx-auto mb-2 opacity-50" />
          <p>No schools registered yet</p>
        </div>
      )}
    </div>
  );
}
