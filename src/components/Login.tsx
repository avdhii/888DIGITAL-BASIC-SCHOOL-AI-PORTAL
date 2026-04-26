import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { GraduationCap, Lock, User, Building2, Shield } from 'lucide-react';

interface LoginProps {
  onLogin: (role: 'admin' | 'teacher' | 'parent' | 'district-admin', schoolId?: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const { schools } = useAppContext();
  const [selectedSchool, setSelectedSchool] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // District admin login
    if (username === 'district' && password === 'admin123') {
      onLogin('district-admin');
      return;
    }

    if (!selectedSchool) {
      setError('Please select a school');
      setIsLoading(false);
      return;
    }

    const school = schools.find(s => s.id === selectedSchool);
    if (!school) {
      setError('School not found');
      setIsLoading(false);
      return;
    }

    // Check credentials
    if (username === (school.adminUsername || 'admin') && password === (school.adminPassword || 'admin123')) {
      onLogin('admin', school.id);
    } else if (username === (school.teacherUsername || 'teacher') && password === (school.teacherPassword || 'teacher123')) {
      onLogin('teacher', school.id);
    } else if (username === (school.parentUsername || 'parent') && password === (school.parentPassword || 'parent123')) {
      onLogin('parent', school.id);
    } else {
      setError('Invalid username or password');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30 mb-4">
            <GraduationCap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-1">Digital Basic School</h1>
          <p className="text-indigo-300/80 text-sm">AI-Powered School Management Portal</p>
        </div>

        {/* Login Card */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* School Select */}
            <div>
              <label className="block text-sm font-medium text-indigo-200 mb-1.5">
                <Building2 className="w-4 h-4 inline mr-1.5" />
                Select School
              </label>
              <select
                value={selectedSchool}
                onChange={(e) => setSelectedSchool(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none cursor-pointer"
              >
                <option value="" className="bg-slate-800">Choose a school...</option>
                {schools.map(s => (
                  <option key={s.id} value={s.id} className="bg-slate-800">{s.name}</option>
                ))}
              </select>
            </div>

            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-indigo-200 mb-1.5">
                <User className="w-4 h-4 inline mr-1.5" />
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                placeholder="Enter your username"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-indigo-200 mb-1.5">
                <Lock className="w-4 h-4 inline mr-1.5" />
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                placeholder="Enter your password"
                required
              />
            </div>

            {/* Error */}
            {error && (
              <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:from-indigo-500 hover:to-purple-500 transition-all duration-300 disabled:opacity-50"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Roles Info */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <p className="text-xs text-indigo-300/60 text-center mb-3">Available Roles</p>
            <div className="flex justify-center gap-4 text-xs text-indigo-200/50">
              <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> Admin</span>
              <span className="flex items-center gap-1"><User className="w-3 h-3" /> Teacher</span>
              <span className="flex items-center gap-1"><User className="w-3 h-3" /> Parent</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-indigo-300/40 mt-6">
          Powered by 888 Digital · Built with AI
        </p>
      </div>
    </div>
  );
}
