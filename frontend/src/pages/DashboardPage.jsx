import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  MoreHorizontal,
  Play,
  Plus,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
  Zap,
} from 'lucide-react';
import { QuickPracticeModal } from '../components/common/QuickPracticeModal';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../services/api';

export const DashboardPage = ({ onNavigate }) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);
  const [showPracticeModal, setShowPracticeModal] = useState(false);
  const [practiceTopic, setPracticeTopic] = useState('Queue Data Structure');

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    setLoading(false);
    if (!user) return;
    try {
      const dashRes = await apiClient.getStudentDashboard(user.id);
      setDashboardData(dashRes);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    }
  };

  const handleLaunchPractice = (topicName) => {
    setPracticeTopic(topicName);
    setShowPracticeModal(true);
  };

  const userName = user?.name ? user.name.split(' ')[0] : 'John';

  return (
    <div className="space-y-6 text-slate-800">
      {/* 3-Column Grid Layout (Matching EduAdmin Picture) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 Columns: Main Dashboard Widgets */}
        <div className="lg:col-span-8 space-y-6">
          {/* 1. Hero Welcome Card (Matching EduAdmin Light Blue Banner) */}
          <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-[#EBF2FE] p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-left max-w-md">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Welcome back, <span className="text-blue-600">{userName}!</span>
                </h1>
                <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                  Your students completed <span className="font-bold text-slate-900">80%</span> of the tasks. Progress is <span className="font-bold text-emerald-600">very good!</span>
                </p>
                <div className="pt-2 flex items-center gap-3">
                  <button
                    onClick={() => onNavigate && onNavigate('take-assessment')}
                    className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
                  >
                    <Play className="h-3.5 w-3.5 fill-white" />
                    <span>Start New Assessment</span>
                  </button>
                  <button
                    onClick={() => handleLaunchPractice('Queue Data Structure')}
                    className="rounded-xl border border-blue-200 bg-white px-3.5 py-2 text-xs font-bold text-blue-700 shadow-2xs hover:bg-blue-50 transition"
                  >
                    Quick Practice
                  </button>
                </div>
              </div>

              {/* Vector Illustration Graphic */}
              <div className="relative shrink-0 flex items-center justify-center">
                <div className="h-32 w-32 sm:h-36 sm:w-36 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center p-4 text-white shadow-lg">
                  <div className="text-center space-y-1">
                    <Sparkles className="h-8 w-8 mx-auto text-amber-300 animate-bounce" />
                    <div className="text-xs font-extrabold uppercase tracking-wider">AI Gap Engine</div>
                    <div className="text-[10px] font-medium text-blue-100">80% Calibration</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Middle Row: Students Progress & Working Hours Donut Chart */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Students Progress Card */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-extrabold text-slate-900">Students Progress</h3>
                <button
                  onClick={() => onNavigate && onNavigate('admin-students')}
                  className="rounded-lg bg-blue-600 px-3 py-1 text-[11px] font-bold text-white shadow-2xs hover:bg-blue-700 transition"
                >
                  View List
                </button>
              </div>

              <div className="space-y-3.5">
                {/* Student 1 */}
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700 text-xs">
                    A
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-1">
                      <span>Amelia</span>
                      <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] text-white">75%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: '75%' }} />
                    </div>
                  </div>
                </div>

                {/* Student 2 */}
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700 text-xs">
                    J
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-1">
                      <span>Johen</span>
                      <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[10px] text-white">64%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full" style={{ width: '64%' }} />
                    </div>
                  </div>
                </div>

                {/* Student 3 */}
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-100 font-bold text-cyan-700 text-xs">
                    M
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-1">
                      <span>Micheal</span>
                      <span className="rounded-full bg-cyan-500 px-2 py-0.5 text-[10px] text-white">59%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-cyan-500 rounded-full" style={{ width: '59%' }} />
                    </div>
                  </div>
                </div>

                {/* Student 4 */}
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-100 font-bold text-rose-700 text-xs">
                    A
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-1">
                      <span>Amanda</span>
                      <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[10px] text-white">45%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-rose-500 rounded-full" style={{ width: '45%' }} />
                    </div>
                  </div>
                </div>

                {/* Student 5 */}
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 font-bold text-slate-700 text-xs">
                    T
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-1">
                      <span>Tyler</span>
                      <span className="rounded-full bg-blue-900 px-2 py-0.5 text-[10px] text-white">20%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-blue-900 rounded-full" style={{ width: '20%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Working Hours Donut Chart Card */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-extrabold text-slate-900">Working Hours</h3>
                <select className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-600 focus:outline-none">
                  <option>Today</option>
                  <option>This Week</option>
                  <option>This Month</option>
                </select>
              </div>

              {/* Central SVG Donut Ring */}
              <div className="relative py-4 flex items-center justify-center">
                <svg className="h-44 w-44 -rotate-90" viewBox="0 0 36 36">
                  {/* Background Circle */}
                  <path
                    className="text-slate-100"
                    strokeWidth="3.8"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  {/* Blue Arc (Done - 77%) */}
                  <path
                    className="text-blue-600"
                    strokeDasharray="77, 100"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  {/* Orange Accent Arc */}
                  <path
                    className="text-amber-500"
                    strokeDasharray="23, 100"
                    strokeDashoffset="-77"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>

                {/* Donut Center Percentage Text */}
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-3xl font-extrabold text-slate-900">77%</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mastery</span>
                </div>
              </div>

              {/* Donut Legend */}
              <div className="flex items-center justify-center gap-6 pt-2 border-t border-slate-100 text-xs font-bold text-slate-600">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-amber-500" />
                  <span>Progress</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-blue-600" />
                  <span>Done</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Bottom Row: Coral & Blue Feature Highlight Cards (Matching Picture) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Coral Red Card */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FF5B37] to-[#FF724C] p-6 text-white shadow-md">
              <div className="space-y-2 max-w-[200px]">
                <h3 className="text-lg font-extrabold">User Activity</h3>
                <p className="text-xs text-white/90 leading-relaxed font-medium">
                  Grow marketing & sales through product.
                </p>
                <div className="pt-3">
                  <button
                    onClick={() => handleLaunchPractice('Data Structures')}
                    className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#FF5B37] shadow-sm hover:bg-slate-50 transition"
                  >
                    Read More
                  </button>
                </div>
              </div>
              {/* Illustration graphic */}
              <div className="absolute right-4 bottom-2 opacity-90">
                <div className="h-28 w-28 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-4xl">
                  📚
                </div>
              </div>
            </div>

            {/* Card 2: Deep Blue Card */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0264E3] to-[#1D4ED8] p-6 text-white shadow-md">
              <div className="space-y-2 max-w-[200px]">
                <h3 className="text-lg font-extrabold">Based On</h3>
                <ul className="space-y-1 text-xs text-white/90 font-medium">
                  <li className="flex items-center gap-1.5">
                    <span>➔</span> Activities
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span>➔</span> Sales
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span>➔</span> Releases
                  </li>
                </ul>
              </div>
              {/* Illustration graphic */}
              <div className="absolute right-4 bottom-2 opacity-90">
                <div className="h-28 w-28 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-4xl">
                  🚀
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 4 Columns: Calendar & Lessons Sidebar Panel (Matching Picture) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Calendar Widget */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-extrabold text-slate-900">November 2022</h3>
              <div className="flex items-center gap-1">
                <button className="p-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button className="p-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Calendar Days Table Header */}
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400 mb-2">
              <div>Sun</div>
              <div>Mon</div>
              <div>Tue</div>
              <div>Wed</div>
              <div>Thu</div>
              <div>Fri</div>
              <div>Sat</div>
            </div>

            {/* Calendar Date Grid */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-700">
              <div className="py-1.5 text-slate-300">30</div>
              <div className="py-1.5 text-slate-300">31</div>
              <div className="py-1.5">1</div>
              <div className="py-1.5">2</div>
              <div className="py-1.5">3</div>
              <div className="py-1.5">4</div>
              <div className="py-1.5">5</div>

              <div className="py-1.5">6</div>
              <div className="py-1.5">7</div>
              <div className="py-1.5">8</div>
              <div className="py-1.5">9</div>
              <div className="py-1.5">10</div>
              <div className="py-1.5">11</div>
              <div className="py-1.5">12</div>

              <div className="py-1.5">13</div>
              <div className="py-1.5">14</div>
              <div className="py-1.5">15</div>
              <div className="py-1.5">16</div>
              <div className="py-1.5">17</div>
              <div className="py-1.5">18</div>
              <div className="py-1.5">19</div>

              <div className="py-1.5">20</div>
              <div className="py-1.5">21</div>
              <div className="py-1.5">22</div>

              {/* Highlighted Active Day 23 */}
              <div className="relative py-1.5 bg-blue-50 text-blue-700 font-extrabold rounded-lg border border-blue-200">
                23
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-rose-500 text-[8px] text-white px-1 rounded-sm font-bold">
                  11:56s
                </span>
              </div>

              <div className="py-1.5">24</div>
              <div className="py-1.5">25</div>
              <div className="py-1.5">26</div>

              <div className="py-1.5">27</div>
              <div className="py-1.5">28</div>
              <div className="py-1.5">29</div>
              <div className="py-1.5">30</div>
              <div className="py-1.5 bg-emerald-100 text-emerald-800 font-bold rounded-lg">
                1
              </div>
              <div className="py-1.5 text-slate-300">2</div>
              <div className="py-1.5 text-slate-300">3</div>
            </div>
          </div>

          {/* Lessons Cards */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-900">Lessons</h3>
              <button
                onClick={() => onNavigate && onNavigate('assessments')}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                View All
              </button>
            </div>

            {/* Lesson Card 1: Programming */}
            <div className="rounded-2xl border-t-4 border-t-orange-500 border-x border-b border-slate-200/80 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900">Programming</h4>
                  <p className="text-[11px] font-semibold text-slate-500 mt-0.5">Every Day 10am to 11am</p>
                </div>
                <button className="text-slate-400 hover:text-slate-600">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <div className="flex -space-x-2 overflow-hidden">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500 font-bold text-white text-[10px] ring-2 ring-white">
                    A
                  </div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500 font-bold text-white text-[10px] ring-2 ring-white">
                    J
                  </div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 font-bold text-white text-[10px] ring-2 ring-white">
                    M
                  </div>
                </div>
                <button className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-900 text-white hover:bg-blue-800 transition">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Lesson Card 2: Core Language */}
            <div className="rounded-2xl border-t-4 border-t-blue-600 border-x border-b border-slate-200/80 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900">Core Language</h4>
                  <p className="text-[11px] font-semibold text-slate-500 mt-0.5">Every Day 12pm to 01pm</p>
                </div>
                <button className="text-slate-400 hover:text-slate-600">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <div className="flex -space-x-2 overflow-hidden">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-500 font-bold text-white text-[10px] ring-2 ring-white">
                    S
                  </div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-500 font-bold text-white text-[10px] ring-2 ring-white">
                    P
                  </div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-500 font-bold text-white text-[10px] ring-2 ring-white">
                    E
                  </div>
                </div>
                <button className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-900 text-white hover:bg-blue-800 transition">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <QuickPracticeModal
        isOpen={showPracticeModal}
        onClose={() => setShowPracticeModal(false)}
        topicName={practiceTopic}
      />
    </div>
  );
};
