import React, { useEffect, useState } from 'react';
import {
  Clock,
  FileCheck,
  Filter,
  Play,
  Plus,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../services/api';

export const AssessmentsPage = ({ onNavigate }) => {
  const { role } = useAuth();
  const [assessments, setAssessments] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [asmtRes, subjRes] = await Promise.all([
        apiClient.getAssessments(),
        apiClient.getSubjects(),
      ]);
      setAssessments(asmtRes.assessments || []);
      setSubjects(subjRes.subjects || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = selectedSubjectFilter === 'all'
    ? assessments
    : assessments.filter((a) => a.subjectId === selectedSubjectFilter);

  const getSubjectName = (subjId) => {
    return subjects.find((s) => s.id === subjId)?.name || 'Computer Science';
  };

  return (
    <div className="space-y-6 text-slate-800">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Assessment & Diagnostic Center
          </h1>
          <p className="text-xs font-medium text-slate-500">
            Topic-calibrated assessments designed to detect concept gaps with machine learning
          </p>
        </div>
        {role === 'ADMIN' && (
          <button
            onClick={() => onNavigate('admin-assessments')}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
          >
            <Plus className="h-4 w-4" />
            Create Assessment
          </button>
        )}
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200/80 pb-3">
        <span className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
          <Filter className="h-3.5 w-3.5" /> Filter by Subject:
        </span>
        <button
          onClick={() => setSelectedSubjectFilter('all')}
          className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
            selectedSubjectFilter === 'all'
              ? 'bg-blue-600 text-white shadow-2xs'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          All Subjects ({assessments.length})
        </button>
        {subjects.map((s) => (
          <button
            key={s.id}
            onClick={() => setSelectedSubjectFilter(s.id)}
            className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
              selectedSubjectFilter === s.id
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      {/* Assessment Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((asmt) => (
          <div
            key={asmt.id}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-blue-300 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-blue-100 px-2.5 py-1 text-[11px] font-bold text-blue-800 border border-blue-200">
                  {getSubjectName(asmt.subjectId)}
                </span>
                {asmt.isDiagnostic && (
                  <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-200">
                    <Sparkles className="h-3 w-3" /> AI Diagnostic
                  </span>
                )}
              </div>

              <h3 className="mt-3 text-base font-extrabold text-slate-900">
                {asmt.title}
              </h3>
              <p className="mt-1.5 text-xs text-slate-600 font-medium">
                {asmt.description}
              </p>

              {/* Assessment Meta Pills */}
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-600">
                <div className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-blue-600" />
                  <span>{asmt.durationMinutes} Mins</span>
                </div>
                <div className="flex items-center gap-1">
                  <FileCheck className="h-3.5 w-3.5 text-blue-600" />
                  <span>{asmt.questionIds?.length || 10} Questions</span>
                </div>
                <div className="flex items-center gap-1">
                  <Zap className="h-3.5 w-3.5 text-amber-500" />
                  <span>{asmt.totalMarks} Marks</span>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4">
              <button
                onClick={() => onNavigate('take-assessment', { assessmentId: asmt.id })}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition hover:bg-blue-700 active:scale-98"
              >
                <Play className="h-4 w-4" />
                Start Assessment
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
