import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { AdminAssessmentsPage } from './pages/admin/AdminAssessmentsPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminQuestionsPage } from './pages/admin/AdminQuestionsPage';
import { AdminStudentsPage } from './pages/admin/AdminStudentsPage';
import { AssessmentsPage } from './pages/AssessmentsPage';
import { DashboardPage } from './pages/DashboardPage';
import { LearningGapsPage } from './pages/LearningGapsPage';
import { LoginPage } from './pages/LoginPage';
import { MlLabPage } from './pages/MlLabPage';
import { ProfilePage } from './pages/ProfilePage';
import { ProgressPage } from './pages/ProgressPage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import { ResultAnalysisPage } from './pages/ResultAnalysisPage';
import { SubjectsPage } from './pages/SubjectsPage';
import { TakeAssessmentPage } from './pages/TakeAssessmentPage';

function AppContent() {
  const { user, role } = useAuth();
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [routeParams, setRouteParams] = useState({});

  const handleNavigate = (tab, params) => {
    setCurrentTab(tab);
    if (params) {
      setRouteParams(params);
    } else {
      setRouteParams({});
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActiveView = () => {
    if (!user) {
      return <LoginPage />;
    }
    // Assessment Test Taking runner
    if (currentTab === 'take-assessment') {
      return (
        <TakeAssessmentPage
          assessmentId={routeParams.assessmentId || 'asmt_ds_midterm'}
          onNavigate={handleNavigate}
        />
      );
    }

    // Assessment Result Analysis view
    if (currentTab === 'results') {
      return (
        <ResultAnalysisPage
          attemptId={routeParams.attemptId || 'att_alex_1'}
          onNavigate={handleNavigate}
        />
      );
    }

    // Role-dependent views
    switch (currentTab) {
      case 'dashboard':
        return <DashboardPage onNavigate={handleNavigate} />;
      case 'subjects':
        return <SubjectsPage onNavigate={handleNavigate} />;
      case 'assessments':
        return <AssessmentsPage onNavigate={handleNavigate} />;
      case 'learning-gaps':
        return <LearningGapsPage onNavigate={handleNavigate} />;
      case 'recommendations':
        return <RecommendationsPage onNavigate={handleNavigate} />;
      case 'progress':
        return <ProgressPage onNavigate={handleNavigate} />;
      case 'ml-lab':
        return <MlLabPage />;
      case 'profile':
        return <ProfilePage />;

      // Faculty / Admin views
      case 'admin-dashboard':
        return <AdminDashboardPage onNavigate={handleNavigate} />;
      case 'admin-analytics':
        return <AdminDashboardPage onNavigate={handleNavigate} />;
      case 'admin-students':
        return <AdminStudentsPage onNavigate={handleNavigate} />;
      case 'admin-questions':
        return <AdminQuestionsPage />;
      case 'admin-assessments':
        return <AdminAssessmentsPage onNavigate={handleNavigate} />;

      default:
        return <DashboardPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F6F9] text-slate-800 antialiased selection:bg-blue-600 selection:text-white font-sans">
      <Navbar onNavigate={handleNavigate} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar only when user is logged in and not inside active test runner */}
        {Boolean(user) && currentTab !== 'take-assessment' && (
          <Sidebar
            currentTab={
              currentTab === 'take-assessment' || currentTab === 'results'
                ? 'dashboard'
                : currentTab
            }
            onSelectTab={(tab) => handleNavigate(tab)}
          />
        )}

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">{renderActiveView()}</div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ToastProvider>
  );
}
