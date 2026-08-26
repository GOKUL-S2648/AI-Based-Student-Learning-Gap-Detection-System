import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { DifficultyBadge, LevelBadge } from '../components/common/Badge';
import { apiClient } from '../services/api';

export const ResultAnalysisPage = ({ attemptId, onNavigate }) => {
  const [attempt, setAttempt] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [attemptId]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [attRes, qRes, topRes] = await Promise.all([
        apiClient.getAttemptById(attemptId),
        apiClient.getQuestions(),
        apiClient.getTopics(),
      ]);

      if (attRes && attRes.attempt) {
        setAttempt(attRes.attempt);
      }
      setQuestions(qRes.questions || []);
      setTopics(topRes.topics || []);
    } catch (err) {
      console.error('Error loading attempt result:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !attempt) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent mx-auto"></div>
          <p className="mt-3 text-xs font-bold text-slate-500">Generating AI diagnostic gap breakdown...</p>
        </div>
      </div>
    );
  }

  const radarData = (attempt.topicResults || []).map((t) => ({
    topic: t.topicName,
    accuracy: t.accuracyPercentage,
    gapScore: t.gapScore,
  }));

  return (
    <div className="space-y-6 text-slate-800">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </button>

        <button
          onClick={() => onNavigate('recommendations')}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
        >
          <Sparkles className="h-4 w-4" />
          View Recommended Study Path
        </button>
      </div>

      {/* Hero Result Banner */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-800 border border-blue-200">
                {attempt.subjectName}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                Completed on {new Date(attempt.completedAt).toLocaleDateString()}
              </span>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              {attempt.assessmentTitle}
            </h1>
            <p className="text-xs font-medium text-slate-600">
              Student: <span className="font-bold text-slate-900">{attempt.studentName}</span> • Time Spent: {Math.round(attempt.timeSpentSec / 60)} mins
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-slate-50 p-4">
            <div className="text-right">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                Diagnostic Score
              </div>
              <div className="text-2xl font-extrabold tracking-tight text-slate-900">
                {attempt.percentage}%
              </div>
              <div className="text-[11px] font-semibold text-slate-500">
                {attempt.score} / {attempt.totalMarks} Marks
              </div>
            </div>
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-2xl font-extrabold text-white shadow-md ${
                attempt.percentage >= 60 ? 'bg-emerald-600 shadow-emerald-500/20' : 'bg-rose-600 shadow-rose-500/20'
              }`}
            >
              {attempt.percentage >= 60 ? 'PASS' : 'GAP'}
            </div>
          </div>
        </div>

        {/* AI Learning Gap Highlights Banner */}
        {(attempt.majorGap || attempt.secondaryGap) && (
          <div className="mt-6 rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 via-amber-50 to-rose-50 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-600 text-white shadow-xs">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-rose-900">
                    AI Gap Diagnostic Summary
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-900">
                    {attempt.majorGap && (
                      <span>
                        <strong>Major Learning Gap:</strong>{' '}
                        <span className="font-extrabold text-rose-700">
                          {attempt.majorGap}
                        </span>
                      </span>
                    )}
                    {attempt.secondaryGap && (
                      <span>
                        • <strong>Secondary Gap:</strong>{' '}
                        <span className="font-extrabold text-amber-700">
                          {attempt.secondaryGap}
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                onClick={() => onNavigate('recommendations')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-rose-700 transition"
              >
                Remediate Gaps <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Topic-Wise Performance Table & Radar Chart */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Topic Breakdown Table */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-2">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-sm font-extrabold text-slate-900">
              Topic-Level Performance & Gap Scores
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Evaluated using Random Forest multi-factor model (Accuracy, Difficulty, Latency, Consistency)
            </p>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-extrabold">
                  <th className="pb-2.5">Topic</th>
                  <th className="pb-2.5">Questions</th>
                  <th className="pb-2.5">Accuracy</th>
                  <th className="pb-2.5">Avg Time</th>
                  <th className="pb-2.5">Gap Score</th>
                  <th className="pb-2.5">ML Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-semibold">
                {(attempt.topicResults || []).map((t, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="py-3 font-bold text-slate-900">{t.topicName}</td>
                    <td className="py-3 text-slate-600">{t.correctCount}/{t.totalQuestions}</td>
                    <td className="py-3 font-extrabold">
                      <span className={t.accuracyPercentage >= 70 ? 'text-emerald-700' : t.accuracyPercentage >= 45 ? 'text-amber-700' : 'text-rose-700'}>
                        {t.accuracyPercentage}%
                      </span>
                    </td>
                    <td className="py-3 text-slate-500">{t.avgTimeSeconds}s</td>
                    <td className="py-3 font-extrabold text-blue-600">{t.gapScore}</td>
                    <td className="py-3">
                      <LevelBadge level={t.learningLevel} size="sm" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Radar Chart */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <h3 className="text-sm font-extrabold text-slate-900">Topic Mastery Radar</h3>
          <p className="text-xs font-medium text-slate-500">Visual accuracy fingerprint</p>

          <div className="mt-4 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="topic" tick={{ fontSize: 10, fill: '#475569', fontWeight: 'bold' }} />
                <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 9 }} />
                <Tooltip contentStyle={{ backgroundColor: '#2563eb', borderRadius: '12px', color: '#fff', fontSize: '11px', border: 'none' }} />
                <Radar name="Accuracy %" dataKey="accuracy" stroke="#2563eb" fill="#2563eb" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
