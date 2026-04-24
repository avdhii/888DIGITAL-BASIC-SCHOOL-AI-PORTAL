import React, { useState, useEffect } from 'react';
import { useAppContext } from './context/AppContext';
import Login from './components/Login';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import AdmissionForm from './components/AdmissionForm';
import StudentRecords from './components/StudentRecords';
import Gallery from './components/Gallery';
import Attendance from './components/Attendance';
import Notices from './components/Notices';
import Timetable from './components/Timetable';
import Staff from './components/Staff';
import AdminPanel from './components/AdminPanel';
import ResultEntry from './components/ResultEntry';
import ReportCard from './components/ReportCard';
import TCGenerator from './components/TCGenerator';
import Homework from './components/Homework';
import DistrictDashboard from './components/DistrictDashboard';
import Notification from './components/Notification';
import ModernDashboardConcept from './components/ModernDashboardConcept';

import BonafideCertificate from './components/BonafideCertificate';

type View = 'dashboard' | 'admission' | 'students' | 'attendance' | 'timetable' | 'notices' | 'staff' | 'gallery' | 'admin' | 'results' | 'report-card' | 'tc-generate' | 'bonafide' | 'homework' | 'district-view' | 'design-concept';

export default function App() {
  const { schools, setCurrentSchool, currentSchool, isAuthReady } = useAppContext();
  const [userRole, setUserRole] = useState<'admin' | 'teacher' | 'parent' | 'district-admin' | null>(null);
  const [currentView, setCurrentView] = useState<View>('dashboard');

  useEffect(() => {
    document.title = "School Management System";
    
    // Check for URL parameters for auto-login
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id') || params.get('schoolId');
    const roleParam = params.get('role');
    
    if (idParam && roleParam && (roleParam === 'admin' || roleParam === 'teacher' || roleParam === 'parent')) {
      const normalize = (id: string) => id.toLowerCase().replace(/[^a-z0-9]/g, '');
      const normalizedTarget = normalize(idParam);
      const school = schools.find(s => normalize(s.id) === normalizedTarget || normalize(s.name) === normalizedTarget);
      
      if (school) {
        setCurrentSchool(school);
        setUserRole(roleParam as 'admin' | 'teacher' | 'parent');
        setCurrentView('dashboard');
      }
    }
  }, [schools, setCurrentSchool]);

  const handleLogin = (role: 'admin' | 'teacher' | 'parent' | 'district-admin', schoolId?: string) => {
    if (role === 'district-admin') {
      setUserRole('district-admin');
      setCurrentView('district-view');
      // Set to first school as default but district view will handle multi-school data
      if (schools.length > 0) setCurrentSchool(schools[0]);
      return;
    }

    if (schoolId) {
      const normalize = (id: string) => id.toLowerCase().replace(/[^a-z0-9]/g, '');
      const normalizedTarget = normalize(schoolId);
      const school = schools.find(s => normalize(s.id) === normalizedTarget);
      if (school) {
        setCurrentSchool(school);
        setUserRole(role);
        setCurrentView('dashboard');
      }
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentSchool(null);
    setCurrentView('dashboard');
  };

  if (!isAuthReady) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!userRole || !currentSchool) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Layout 
      currentView={currentView} 
      onNavigate={(v: string) => setCurrentView(v as View)}
      onLogout={handleLogout}
      userRole={userRole}
    >
      <Notification />
      {currentView === 'dashboard' && <Dashboard onNavigate={(v: string) => setCurrentView(v as View)} userRole={userRole} />}
      {currentView === 'district-view' && <DistrictDashboard onSchoolSelect={(school) => {
        setCurrentSchool(school);
        setCurrentView('dashboard');
      }} />}
      {currentView === 'admission' && <AdmissionForm />}
      {currentView === 'students' && <StudentRecords onNavigate={(v: string) => setCurrentView(v as View)} userRole={userRole} />}
      {currentView === 'attendance' && <Attendance />}
      {currentView === 'timetable' && <Timetable />}
      {currentView === 'notices' && <Notices userRole={userRole} />}
      {currentView === 'staff' && <Staff userRole={userRole} />}
      {currentView === 'gallery' && <Gallery />}
      {currentView === 'admin' && userRole === 'admin' && <AdminPanel onNavigate={(v: string) => setCurrentView(v as View)} />}
      {currentView === 'tc-generate' && userRole === 'admin' && <TCGenerator />}
      {currentView === 'bonafide' && userRole === 'admin' && <BonafideCertificate />}
      {currentView === 'results' && <ResultEntry />}
      {currentView === 'report-card' && <ReportCard />}
      {currentView === 'homework' && userRole && <Homework userRole={userRole} />}
      {currentView === 'design-concept' && <ModernDashboardConcept />}
    </Layout>
  );
}
