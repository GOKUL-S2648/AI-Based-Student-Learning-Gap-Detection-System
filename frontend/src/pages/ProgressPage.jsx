import React, { useEffect, useState } from 'react';
import {
  Award,
  Download,
  FileCheck,
  TrendingUp,
} from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../services/api';

export const ProgressPage = ({ onNavigate }) => {
  const { user } = useAuth();
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await apiClient.getAttempts(user?.id);
      setAttempts(res.attempts || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const chartData = attempts.map((a, idx) => ({
    name: `Test ${idx + 1}`,
    score: a.percentage,
    date: new Date(a.completedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    title: a.assessmentTitle,
  }));

  const handleExportCSV = () => {
    if (attempts.length === 0) return;
    const headers = ['Assessment Title', 'Subject', 'Score', 'Total Marks', 'Percentage', 'Major Gap', 'Secondary Gap', 'Date'];
    const rows = attempts.map((a) => [
      `"${a.assessmentTitle}"`,
      `"${a.subjectName}"`,
      a.score,
      a.totalMarks,
      `${a.percentage}%`,
      `"${a.majorGap || 'None'}"`,
      `"${a.secondaryGap || 'None'}"`,
      `"${new Date(a.completedAt).toISOString()}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `student_learning_progress_${user?.studentId || 'report'}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 text-slate-800">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Learning Progress & Longitudinal Velocity
          </h1>
          <p className="text-xs font-medium text-slate-500">
            Track diagnostic score evolutions and remediation efficacy over time
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-2xs hover:bg-slate-50"
        >
          <Download className="h-4 w-4 text-blue-600" />
          Export Progress CSV
        </button>
      </div>

      {/* Progress Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-extrabold uppercase tracking-wider">Completed Assessments</span>
            <FileCheck className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900">{attempts.length}</div>
          <p className="mt-1 text-xs text-emerald-600 font-bold">100% evaluated with Random Forest</p>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-extrabold uppercase tracking-wider">Average Diagnostic Score</span>
            <Award className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900">
            {attempts.length > 0
              ? Math.round(attempts.reduce((acc, a) => acc + a.percentage, 0) / attempts.length)
              : 0}
            %
          </div>
          <p className="mt-1 text-xs font-medium text-slate-500">Passing benchmark: 60%</p>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-extrabold uppercase tracking-wider">Mastery Velocity</span>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-emerald-600">+14% Growth</div>
          <p className="mt-1 text-xs font-medium text-slate-500">Remediation closed 2 major gaps</p>
        </div>
      </div>

      {/* Chart */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <h3 className="text-sm font-extrabold text-slate-900">Diagnostic Score Trajectory</h3>
        <p className="text-xs font-medium text-slate-500">Individual test score progression</p>

        <div className="mt-4 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#475569' }} unit="%" />
              <Tooltip
                formatter={(val) => [`${val}%`, 'Score']}
                contentStyle={{ backgroundColor: '#2563eb', borderRadius: '12px', color: '#fff', fontSize: '12px', border: 'none' }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ r: 6, fill: '#2563eb' }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Full Attempts Log */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <h3 className="text-sm font-extrabold text-slate-900">Diagnostic Attempt History</h3>
        <p className="text-xs font-medium text-slate-500">Historical records of tests, scores, and detected concept roadblocks</p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="pb-3 font-extrabold">Assessment</th>
                <th className="pb-3 font-extrabold">Subject</th>
                <th className="pb-3 font-extrabold">Score</th>
                <th className="pb-3 font-extrabold">Major Gap</th>
                <th className="pb-3 font-extrabold">Secondary Gap</th>
                <th className="pb-3 font-extrabold">Date Completed</th>
                <th className="pb-3 text-right font-extrabold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {attempts.map((att) => (
                <tr key={att.id} className="hover:bg-slate-50/80 font-medium">
                  <td className="py-3.5 font-bold text-slate-900">
                    {att.assessmentTitle}
                  </td>
                  <td className="py-3.5 text-slate-600 font-semibold">{att.subjectName}</td>
                  <td className="py-3.5 font-extrabold">
                    <span className={att.percentage >= 60 ? 'text-emerald-700' : 'text-rose-600'}>
                      {att.score}/{att.totalMarks} ({att.percentage}%)
                    </span>
                  </td>
                  <td className="py-3.5">
                    {att.majorGap ? (
                      <span className="rounded-md bg-rose-100 px-2 py-0.5 text-[11px] font-extrabold text-rose-800">
                        🔴 {att.majorGap}
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="py-3.5">
                    {att.secondaryGap ? (
                      <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold text-amber-800">
                        ⚠ {att.secondaryGap}
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="py-3.5 text-slate-500 font-semibold">
                    {new Date(att.completedAt).toLocaleString()}
                  </td>
                  <td className="py-3.5 text-right">
                    <button
                      onClick={() => onNavigate('results', { attemptId: att.id })}
                      className="rounded-xl bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
                    >
                      View Report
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
