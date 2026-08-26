import React from 'react';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Brain,
  Cpu,
  FileCheck,
  HelpCircle,
  LayoutDashboard,
  Layers,
  Sparkles,
  TrendingUp,
  User,
  Users,
  Lock,
  ChevronRight,
  Settings,
  Mail,
  Bell,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Sidebar = ({ currentTab, onSelectTab }) => {
  const { role, user } = useAuth();

  const mainApps = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'subjects', label: 'Subjects & Topics', icon: BookOpen },
    { id: 'assessments', label: 'Assessments', icon: FileCheck },
    { id: 'learning-gaps', label: 'Learning Gaps', icon: AlertTriangle },
    { id: 'recommendations', label: 'AI Recommendations', icon: Sparkles },
    { id: 'progress', label: 'Learning Progress', icon: TrendingUp },
  ];

  const adminComponents = [
    { id: 'admin-dashboard', label: 'Faculty Overview', icon: LayoutDashboard },
    { id: 'admin-analytics', label: 'Cohort Analytics', icon: BarChart3 },
    { id: 'admin-students', label: 'Student Directory', icon: Users },
    { id: 'admin-questions', label: 'Question Bank', icon: HelpCircle },
    { id: 'admin-assessments', label: 'Assessment Studio', icon: FileCheck },
    { id: 'ml-lab', label: 'ML Model & Metrics', icon: Cpu },
  ];

  const pagesItems = [
    { id: 'profile', label: 'Profile Settings', icon: User },
    { id: 'ml-lab', label: 'ML Diagnostic Engine', icon: Cpu },
  ];

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200/80 bg-white shadow-xs">
      {/* Top Banner Card (Matching EduAdmin Header style) */}
      <div className="p-3.5">
        <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/80 to-indigo-50/50 p-3 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold text-blue-900">
            <Brain className="h-4 w-4 text-blue-600" />
            <span>{role === 'ADMIN' ? 'Faculty Portal' : 'Student Workspace'}</span>
          </div>
          <p className="mt-1 text-[11px] font-medium text-blue-700/80 leading-snug">
            {role === 'ADMIN'
              ? 'Topic-level gap monitoring & test management'
              : 'AI concept diagnosis & targeted remediation'}
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-4 px-3 py-1 overflow-y-auto">
        {/* Category 1: DASHBOARD & APPS */}
        <div>
          <div className="px-3 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
            DASHBOARD & APPS
          </div>
          <div className="space-y-0.5">
            {mainApps.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs transition-all ${
                    isActive
                      ? 'border-l-4 border-blue-600 bg-blue-50/80 text-blue-700 font-bold shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`h-4 w-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="h-3.5 w-3.5 text-blue-600" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category 2: COMPONENTS & ANALYTICS */}
        <div>
          <div className="px-3 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
            COMPONENTS & UI
          </div>
          <div className="space-y-0.5">
            {adminComponents.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs transition-all ${
                    isActive
                      ? 'border-l-4 border-blue-600 bg-blue-50/80 text-blue-700 font-bold shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`h-4 w-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="h-3.5 w-3.5 text-blue-600" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category 3: AUTHENTICATION & PAGES */}
        <div>
          <div className="px-3 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
            AUTHENTICATION & PAGES
          </div>
          <div className="space-y-0.5">
            {pagesItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs transition-all ${
                    isActive
                      ? 'border-l-4 border-blue-600 bg-blue-50/80 text-blue-700 font-bold shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`h-4 w-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="h-3.5 w-3.5 text-blue-600" />}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Footer Bottom Bar (Matching EduAdmin bottom icon toolbar) */}
      <div className="border-t border-slate-200/80 p-3 bg-slate-50/50">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-1">
            <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-white rounded-lg transition" title="Settings">
              <Settings className="h-4 w-4" />
            </button>
            <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-white rounded-lg transition" title="Messages">
              <Mail className="h-4 w-4" />
            </button>
            <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-white rounded-lg transition" title="Notifications">
              <Bell className="h-4 w-4" />
            </button>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span>Online</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
