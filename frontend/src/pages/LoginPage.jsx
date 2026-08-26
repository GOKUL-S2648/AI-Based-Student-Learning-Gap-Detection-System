import React, { useState } from 'react';
import {
  Brain,
  Sparkles,
  Lock,
  Mail,
  User,
  GraduationCap,
  Users,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Target,
  BarChart2,
  ShieldCheck,
  Flame,
  Zap,
  Play,
  Award,
  AlertTriangle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const LoginPage = () => {
  const { login, loginAsDemoUser, register } = useAuth();
  const { showToast } = useToast();

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [selectedRole, setSelectedRole] = useState('STUDENT'); // 'STUDENT' | 'ADMIN'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Registration state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState('STUDENT');
  const [regDept, setRegDept] = useState('Computer Science & Engineering');
  const [regYear, setRegYear] = useState('3');
  const [regSem, setRegSem] = useState('5');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      showToast('Please enter your email address', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const loggedUser = await login(email, selectedRole);
      showToast(`Welcome back, ${loggedUser.name}!`, 'success');
    } catch (err) {
      showToast('Login failed. Please check credentials.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!regName || !regEmail) {
      showToast('Please fill out required fields (Name & Email)', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const newAcc = await register({
        name: regName,
        email: regEmail,
        role: regRole,
        department: regDept,
        year: Number(regYear),
        semester: Number(regSem),
      });
      showToast(`Account created! Logged in as ${newAcc.name}`, 'success');
    } catch (err) {
      showToast('Failed to register user account.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickDemoLogin = (userId, userName, userRole) => {
    loginAsDemoUser(userId);
    showToast(
      `Logged in as ${userName} (${userRole === 'ADMIN' ? 'Faculty Admin' : 'Student'})`,
      'success'
    );
  };

  return (
    <div className="space-y-6 text-slate-800 max-w-6xl mx-auto py-2">
      {/* Hero Welcome Banner (EduAdmin Light Theme Style) */}
      <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-[#EBF2FE] p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-left max-w-xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-bold text-blue-700 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-blue-600 animate-pulse" />
              <span>EduAdmin • Authentication Required</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Welcome to <span className="text-blue-600">EduAdmin LearnGap AI</span>
            </h1>
            <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
              Sign in with your credentials or click any instant demo account below to access student learning gap analytics and AI remediation paths.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <button
              onClick={() => handleQuickDemoLogin('user_student_1', 'Alex Rivera', 'STUDENT')}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition active:scale-95"
            >
              <Play className="h-4 w-4 fill-white" />
              <span>1-Click Student Login</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Auth Form (Left) & Quick Demo Profiles (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Col: Auth Card */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
            {/* Top Mode Selector Tabs */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
              <div className="flex space-x-1.5 rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    mode === 'login'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    mode === 'register'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Register Account
                </button>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <ShieldCheck className="h-4 w-4" />
                <span className="hidden sm:inline">Secure Access</span>
              </div>
            </div>

            {mode === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                {/* Role Switcher */}
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                    Select Access Portal
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedRole('STUDENT')}
                      className={`flex items-center justify-center gap-2 rounded-2xl border p-3 text-xs font-bold transition-all ${
                        selectedRole === 'STUDENT'
                          ? 'border-blue-600 bg-blue-50/80 text-blue-700 shadow-2xs'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <GraduationCap className="h-4 w-4 text-blue-600" />
                      <span>Student Portal</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedRole('ADMIN')}
                      className={`flex items-center justify-center gap-2 rounded-2xl border p-3 text-xs font-bold transition-all ${
                        selectedRole === 'ADMIN'
                          ? 'border-blue-600 bg-blue-50/80 text-blue-700 shadow-2xs'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <Users className="h-4 w-4 text-blue-600" />
                      <span>Faculty / Admin</span>
                    </button>
                  </div>
                </div>

                {/* Email Input */}
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">
                    University Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="h-4 w-4" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={
                        selectedRole === 'ADMIN'
                          ? 'faculty.vance@university.edu'
                          : 'alex.rivera@university.edu'
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all font-medium"
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="h-4 w-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-10 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-xs font-extrabold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-[0.99] disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <span>Sign In to System</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">
                    Account Role
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRegRole('STUDENT')}
                      className={`flex items-center justify-center gap-2 rounded-xl border p-2.5 text-xs font-bold transition-all ${
                        regRole === 'STUDENT'
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-slate-200 bg-slate-50 text-slate-600'
                      }`}
                    >
                      <GraduationCap className="h-4 w-4 text-blue-600" />
                      <span>Student</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRegRole('ADMIN')}
                      className={`flex items-center justify-center gap-2 rounded-xl border p-2.5 text-xs font-bold transition-all ${
                        regRole === 'ADMIN'
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-slate-200 bg-slate-50 text-slate-600'
                      }`}
                    >
                      <Users className="h-4 w-4 text-blue-600" />
                      <span>Faculty / Admin</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">
                      University Email
                    </label>
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="john.doe@university.edu"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">
                      Department
                    </label>
                    <select
                      value={regDept}
                      onChange={(e) => setRegDept(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-2 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
                    >
                      <option value="Computer Science & Engineering">CS & Eng</option>
                      <option value="Information Technology">Info Tech</option>
                      <option value="Data Science & AI">Data Sci & AI</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">Year</label>
                    <select
                      value={regYear}
                      onChange={(e) => setRegYear(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-2 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
                    >
                      <option value="1">1st Year</option>
                      <option value="2">2nd Year</option>
                      <option value="3">3rd Year</option>
                      <option value="4">4th Year</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">Semester</label>
                    <select
                      value={regSem}
                      onChange={(e) => setRegSem(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-2 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
                    >
                      <option value="1">Sem 1</option>
                      <option value="2">Sem 2</option>
                      <option value="3">Sem 3</option>
                      <option value="4">Sem 4</option>
                      <option value="5">Sem 5</option>
                      <option value="6">Sem 6</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-xs font-extrabold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-[0.99] disabled:opacity-50 mt-2"
                >
                  {isSubmitting ? (
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <span>Create Account & Sign In</span>
                      <CheckCircle2 className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right Col: Quick Demo Profiles (Matching EduAdmin Progress Cards style) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                  ⚡ 1-Click Quick Demo Profiles
                </h3>
                <p className="text-[11px] font-semibold text-slate-400">Select any profile for instant access</p>
              </div>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-blue-700 border border-blue-200">
                3 Accounts
              </span>
            </div>

            <div className="space-y-3">
              {/* Profile 1: Alex Rivera (CS Student) */}
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('user_student_1', 'Alex Rivera', 'STUDENT')}
                className="w-full flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3.5 text-left transition hover:border-blue-400 hover:bg-blue-50/40 group"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white text-xs shadow-2xs">
                    A
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                      Alex Rivera
                    </div>
                    <div className="text-[10px] font-semibold text-slate-500">CS & Eng • STU-8492</div>
                    <div className="mt-1 flex items-center gap-1.5">
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-bold text-emerald-800">
                        75% Progress
                      </span>
                      <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[9px] font-bold text-rose-800">
                        Queue Gap (30%)
                      </span>
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
              </button>

              {/* Profile 2: Sarah Chen (IT Student) */}
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('user_student_2', 'Sarah Chen', 'STUDENT')}
                className="w-full flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3.5 text-left transition hover:border-blue-400 hover:bg-blue-50/40 group"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500 font-bold text-white text-xs shadow-2xs">
                    S
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                      Sarah Chen
                    </div>
                    <div className="text-[10px] font-semibold text-slate-500">Information Tech • STU-3910</div>
                    <div className="mt-1 flex items-center gap-1.5">
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-bold text-emerald-800">
                        82% Progress
                      </span>
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-bold text-amber-800">
                        SQL Gap (45%)
                      </span>
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
              </button>

              {/* Profile 3: Prof. Elena Vance */}
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('user_faculty_1', 'Prof. Elena Vance', 'ADMIN')}
                className="w-full flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3.5 text-left transition hover:border-blue-400 hover:bg-blue-50/40 group"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-900 font-bold text-white text-xs shadow-2xs">
                    P
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                      Prof. Elena Vance
                    </div>
                    <div className="text-[10px] font-semibold text-slate-500">Faculty Admin • FAC-9214</div>
                    <div className="mt-1 flex items-center gap-1.5">
                      <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[9px] font-bold text-blue-800">
                        Faculty Overview
                      </span>
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
