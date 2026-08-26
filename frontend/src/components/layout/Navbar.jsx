import React, { useState } from 'react';
import {
  Brain,
  Calculator,
  ChevronDown,
  GraduationCap,
  HelpCircle,
  LogOut,
  Sparkles,
  UserCheck,
  Users,
  Search,
  Bell,
  Maximize2,
  MessageSquare,
  Bookmark,
  CheckSquare,
  Grid,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { FormulaExplainerModal } from '../common/FormulaExplainerModal';
import { GuideModal } from '../common/GuideModal';

export const Navbar = ({ onNavigate }) => {
  const { user, role, users, switchUser, switchRole, logout } = useAuth();
  const { showToast } = useToast();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [showFormulaModal, setShowFormulaModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSwitchRole = (newRole) => {
    switchRole(newRole);
    showToast(
      `Switched to ${newRole === 'STUDENT' ? 'Student View' : 'Faculty / Admin Portal'}`,
      'info'
    );
  };

  const handleSwitchUser = (userId, userName) => {
    switchUser(userId);
    setShowProfileMenu(false);
    showToast(`Active profile changed to ${userName}`, 'success');
  };

  const handleLogout = () => {
    logout();
    setShowProfileMenu(false);
    showToast('Signed out successfully', 'info');
  };

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200/80 bg-white px-4 shadow-xs sm:px-6">
        {/* Left Section: Brand Logo & Title */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
              <Brain className="h-5 w-5" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                EduAdmin <span className="text-blue-600 font-semibold text-xs ml-1 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">LearnGap AI</span>
              </span>
            </div>
          </div>

          {/* Quick Utility Icon Buttons (from EduAdmin bar) */}
          <div className="hidden lg:flex items-center gap-1 ml-4 border-l border-slate-200 pl-4">
            <button
              onClick={() => setShowGuideModal(true)}
              className="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition"
              title="How It Works"
            >
              <MessageSquare className="h-4 w-4" />
            </button>
            <button
              onClick={() => setShowFormulaModal(true)}
              className="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition"
              title="Gap Formula Sandbox"
            >
              <Bookmark className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate && onNavigate('assessments')}
              className="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition"
              title="Assessments"
            >
              <CheckSquare className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Center/Right Section: Search Bar & Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Search Input Bar */}
          <div className="relative hidden md:block w-56 lg:w-72">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search subjects, gaps, students..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/80 pl-9 pr-4 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
            />
          </div>

          {/* Role Toggle Switch (Student / Faculty) */}
          <div className="flex items-center rounded-xl border border-slate-200 bg-slate-100 p-1">
            <button
              onClick={() => handleSwitchRole('STUDENT')}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                role === 'STUDENT'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Student</span>
            </button>
            <button
              onClick={() => handleSwitchRole('ADMIN')}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                role === 'ADMIN'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Faculty</span>
            </button>
          </div>

          {/* Header Action Icons */}
          <button className="hidden sm:flex p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition">
            <Maximize2 className="h-4 w-4" />
          </button>

          <button className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition">
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white"></span>
          </button>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/50 p-1.5 text-left transition hover:bg-slate-100"
            >
              <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-blue-100 font-bold text-blue-700">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  user?.name ? user.name.charAt(0) : 'U'
                )}
              </div>
              <div className="hidden text-left md:block">
                <div className="text-xs font-bold text-slate-800">
                  {user ? user.name : 'Sign In Required'}
                </div>
                <div className="text-[10px] font-medium text-slate-500">
                  {user ? (user.role === 'ADMIN' ? 'Faculty Admin' : user.studentId || 'Student') : 'Guest'}
                </div>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl z-50 animate-in fade-in duration-150">
                {/* Logged-in User Profile Header */}
                <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-blue-600 font-extrabold text-white text-sm shadow-md shadow-blue-500/20">
                    {user?.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="h-full w-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      user?.name ? user.name.charAt(0) : 'U'
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-extrabold text-slate-900">
                      {user?.name || 'Logged In User'}
                    </div>
                    <div className="truncate text-[11px] font-semibold text-slate-500">
                      {user?.email || 'user@university.edu'}
                    </div>
                    <div className="mt-1 flex items-center gap-1.5">
                      <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-extrabold text-blue-800 border border-blue-200">
                        {user?.role === 'ADMIN' ? 'Faculty Admin' : 'Student'}
                      </span>
                      {user?.studentId && (
                        <span className="font-mono text-[10px] font-bold text-slate-400">
                          {user.studentId}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Profile Actions */}
                <div className="py-2 space-y-1">
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      if (onNavigate) onNavigate('profile');
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition"
                  >
                    <UserCheck className="h-4 w-4 text-blue-600" />
                    <span>My Profile & Settings</span>
                  </button>
                </div>

                <div className="border-t border-slate-100 px-3 pt-2 text-[11px] text-slate-500">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-blue-600 font-bold">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Random Forest ML Active</span>
                    </div>
                  </div>
                </div>

                {user && (
                  <div className="mt-2 border-t border-slate-100 pt-2">
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-50"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      <GuideModal
        isOpen={showGuideModal}
        onClose={() => setShowGuideModal(false)}
        onNavigate={onNavigate}
      />

      <FormulaExplainerModal
        isOpen={showFormulaModal}
        onClose={() => setShowFormulaModal(false)}
      />
    </>
  );
};
