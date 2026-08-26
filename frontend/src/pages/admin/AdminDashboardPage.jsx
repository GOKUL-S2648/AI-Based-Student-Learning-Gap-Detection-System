import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Award,
  BarChart3,
  CheckCircle2,
  FileCheck,
  GraduationCap,
  Plus,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { apiClient } from '../../services/api';

export const AdminDashboardPage = ({ onNavigate }) => {
  const [analytics, setAnalytics] = useState(null);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [anRes, attRes] = await Promise.all([
        apiClient.getCohortAnalytics(),
        apiClient.getAttempts(),
      ]);
      setAnalytics(anRes);
      setAttempts(attRes.attempts || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const topicRiskData = [
    { topic: 'Queue', critical: 18, weak: 22, strong: 10 },
    { topic: 'Linked Lists', critical: 12, weak: 28, strong: 20 },
    { topic: 'Trees', critical: 8, weak: 16, strong: 36 },
    { topic: 'Normalization', critical: 6, weak: 14, strong: 40 },
    { topic: 'Arrays', critical: 1, weak: 4, strong: 55 },
    { topic: 'Stack', critical: 3, weak: 8, strong: 49 },
  ];

  return (
    <div className="space-y-6 text-slate-800">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl bg-[#2563EB] p-6 text-white shadow-lg shadow-blue-500/20 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold text-white">
            <GraduationCap className="h-3.5 w-3.5" />
            Faculty Learning Analytics Portal
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl text-white">
            Cohort Diagnostic Overview
          </h1>
          <p className="text-xs font-medium text-blue-100">
            Real-time machine learning gap analysis across Computer Science cohort (60 students)
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => onNavigate('admin-questions')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20 transition border border-white/20"
          >
            <Plus className="h-4 w-4" /> Add Question
          </button>
          <button
            onClick={() => onNavigate('admin-assessments')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-blue-700 shadow-md hover:bg-blue-50 transition"
          >
            <FileCheck className="h-4 w-4 text-blue-600" /> Create Assessment
          </button>
        </div>
      </div>

      {/* Cohort Metric Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-extrabold uppercase tracking-wider">Enrolled Cohort</span>
            <Users className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-slate-900">60 Students</div>
          <p className="mt-1 text-xs font-medium text-slate-500">Semester 5 • CSE Department</p>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-extrabold uppercase tracking-wider">Class Average Score</span>
            <Award className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-slate-900">67.4%</div>
          <p className="mt-1 text-xs text-emerald-600 font-extrabold">↑ 4.2% since Diagnostic 1</p>
        </div>

        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-5 shadow-xs">
          <div className="flex items-center justify-between text-rose-900">
            <span className="text-xs font-extrabold uppercase tracking-wider">At-Risk Students</span>
            <AlertCircle className="h-4 w-4 text-rose-600" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-rose-800">14 Students</div>
          <p className="mt-1 text-xs font-bold text-rose-700">Critical gaps in Queue & Linked Lists</p>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-extrabold uppercase tracking-wider">Remediations Active</span>
            <Sparkles className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-blue-600">38 Completed</div>
          <p className="mt-1 text-xs font-medium text-slate-500">73% remediation completion rate</p>
        </div>
      </div>

      {/* Cohort Topic Gap Risk Distribution Chart */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-8">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                Cohort Topic Gap Breakdown (Students per Level)
              </h3>
              <p className="text-xs font-medium text-slate-500">Identifies curriculum bottlenecks requiring faculty lecture intervention</p>
            </div>
            <BarChart3 className="h-4 w-4 text-blue-600" />
          </div>

          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topicRiskData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="topic" tick={{ fontSize: 11, fill: '#475569', fontWeight: 'bold' }} />
                <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#2563eb', borderRadius: '12px', color: '#fff', fontSize: '12px', border: 'none' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', fontWeight: 'bold' }} />
                <Bar dataKey="critical" name="Critical Gap (<40%)" fill="#f43f5e" stackId="a" />
                <Bar dataKey="weak" name="Weak (40-59%)" fill="#f59e0b" stackId="a" />
                <Bar dataKey="strong" name="Strong (≥60%)" fill="#10b981" stackId="a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Actionable Faculty Interventions */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-4">
          <h3 className="text-sm font-extrabold text-slate-900">Recommended Interventions</h3>
          <p className="text-xs font-medium text-slate-500">Automated faculty advisory notices</p>

          <div className="mt-4 space-y-3">
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs">
              <div className="flex items-center gap-2 font-extrabold text-rose-800">
                <AlertTriangle className="h-4 w-4 text-rose-600" /> Schedule Queue Workshop
              </div>
              <p className="mt-1 font-semibold text-slate-700">
                40 out of 60 students failed circular queue modulo arithmetic questions in Midterm Diagnostic.
              </p>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs">
              <div className="flex items-center gap-2 font-extrabold text-amber-800">
                <Zap className="h-4 w-4 text-amber-600" /> Assign Linked List Remediation
              </div>
              <p className="mt-1 font-semibold text-slate-700">
                Floyd cycle finding latency was 85s avg (benchmark is 45s).
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs">
              <div className="flex items-center gap-2 font-extrabold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Arrays Mastery Confirmed
              </div>
              <p className="mt-1 font-semibold text-slate-700">
                91.6% cohort accuracy achieved on array indexing and 2D matrices.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Student Submissions Feed */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Recent Student Submissions</h3>
            <p className="text-xs font-medium text-slate-500">Live evaluation logs from student diagnostics</p>
          </div>
          <button
            onClick={() => onNavigate('admin-students')}
            className="text-xs font-bold text-blue-600 hover:underline"
          >
            View All Students ({attempts.length}) →
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs font-medium">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-extrabold">
                <th className="pb-3">Student Name</th>
                <th className="pb-3">Assessment</th>
                <th className="pb-3">Score</th>
                <th className="pb-3">Major Gap</th>
                <th className="pb-3">Secondary Gap</th>
                <th className="pb-3">Time</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {attempts.slice(0, 8).map((att) => (
                <tr key={att.id} className="hover:bg-slate-50">
                  <td className="py-3 font-extrabold text-slate-900">
                    {att.studentName}
                  </td>
                  <td className="py-3 text-slate-700 font-semibold">{att.assessmentTitle}</td>
                  <td className="py-3 font-extrabold">
                    <span className={att.percentage >= 60 ? 'text-emerald-700' : 'text-rose-600'}>
                      {att.score}/{att.totalMarks} ({att.percentage}%)
                    </span>
                  </td>
                  <td className="py-3">
                    {att.majorGap ? (
                      <span className="rounded-md bg-rose-100 px-2 py-0.5 text-[11px] font-extrabold text-rose-800">
                        🔴 {att.majorGap}
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="py-3">
                    {att.secondaryGap ? (
                      <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold text-amber-800">
                        ⚠ {att.secondaryGap}
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="py-3 text-slate-500 font-semibold">
                    {new Date(att.completedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => onNavigate('results', { attemptId: att.id })}
                      className="rounded-xl bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-blue-700 hover:bg-blue-100"
                    >
                      Diagnostic Report
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
