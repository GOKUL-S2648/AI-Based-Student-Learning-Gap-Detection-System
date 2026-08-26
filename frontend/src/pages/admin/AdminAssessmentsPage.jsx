import React, { useEffect, useState } from 'react';
import {
  Clock,
  FileCheck,
  Plus,
  Zap,
} from 'lucide-react';
import { apiClient } from '../../services/api';

export const AdminAssessmentsPage = ({ onNavigate }) => {
  const [assessments, setAssessments] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // Form State
  const [formSubjectId, setFormSubjectId] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formDuration, setFormDuration] = useState(15);
  const [formTotalMarks, setFormTotalMarks] = useState(100);
  const [formIsDiagnostic, setFormIsDiagnostic] = useState(true);
  const [selectedQuestions, setSelectedQuestions] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [asmtRes, subjRes, qRes] = await Promise.all([
        apiClient.getAssessments(),
        apiClient.getSubjects(),
        apiClient.getQuestions(),
      ]);
      setAssessments(asmtRes.assessments || []);
      setSubjects(subjRes.subjects || []);
      setQuestions(qRes.questions || []);
      if (subjRes.subjects?.length) {
        setFormSubjectId(subjRes.subjects[0].id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateAssessment = async (e) => {
    e.preventDefault();
    if (!formSubjectId || !formTitle) return;

    try {
      const res = await apiClient.createAssessment({
        subjectId: formSubjectId,
        title: formTitle,
        description: formDesc,
        durationMinutes: Number(formDuration),
        totalMarks: Number(formTotalMarks),
        isDiagnostic: formIsDiagnostic,
        questionIds: selectedQuestions.length > 0 ? selectedQuestions : questions.slice(0, 5).map((q) => q.id),
      });

      if (res && res.assessment) {
        setAssessments((prev) => [res.assessment, ...prev]);
        setShowModal(false);
        setFormTitle('');
        setFormDesc('');
        setSelectedQuestions([]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const subjectQuestions = questions.filter((q) => q.subjectId === formSubjectId);

  return (
    <div className="space-y-6 text-slate-800">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Assessment Studio & Diagnostic Test Builder
          </h1>
          <p className="text-xs font-medium text-slate-500">
            Author and configure diagnostic assessments to calibrate cohort learning gap models
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
        >
          <Plus className="h-4 w-4" />
          Create New Assessment
        </button>
      </div>

      {/* Assessment Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {assessments.map((asmt) => {
          const subj = subjects.find((s) => s.id === asmt.subjectId);
          return (
            <div
              key={asmt.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-blue-300"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-blue-100 px-2.5 py-1 text-[11px] font-bold text-blue-800 border border-blue-200">
                    {subj?.name || 'Computer Science'}
                  </span>
                  {asmt.isDiagnostic && (
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-200">
                      ML Diagnostic
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-base font-extrabold text-slate-900">
                  {asmt.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 font-medium">
                  {asmt.description}
                </p>

                <div className="mt-4 flex items-center gap-4 text-xs font-bold text-slate-600">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-blue-600" /> {asmt.durationMinutes} mins
                  </span>
                  <span className="flex items-center gap-1">
                    <FileCheck className="h-3.5 w-3.5 text-blue-600" /> {asmt.questionIds?.length || 5} Questions
                  </span>
                  <span className="flex items-center gap-1">
                    <Zap className="h-3.5 w-3.5 text-amber-500" /> {asmt.totalMarks} Marks
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-[11px] font-bold text-slate-400">Active Test</span>
                <button
                  onClick={() => onNavigate('take-assessment', { assessmentId: asmt.id })}
                  className="rounded-xl bg-slate-100 border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition"
                >
                  Preview Test →
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Assessment Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <h3 className="text-base font-extrabold text-slate-900">
              Create New Diagnostic Assessment
            </h3>
            <p className="mt-1 text-xs font-medium text-slate-500">
              Configure test rules and select calibrated questions from the bank.
            </p>

            <form onSubmit={handleCreateAssessment} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Target Subject
                </label>
                <select
                  value={formSubjectId}
                  onChange={(e) => setFormSubjectId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs font-bold text-slate-900 focus:border-blue-500 focus:outline-none"
                >
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Assessment Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Midterm Concept Diagnostic 2"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Description & Instructions
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="Evaluation guidelines for students..."
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Duration (Minutes)
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="180"
                    value={formDuration}
                    onChange={(e) => setFormDuration(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs font-bold text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Total Marks
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="500"
                    value={formTotalMarks}
                    onChange={(e) => setFormTotalMarks(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs font-bold text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Question Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Select Questions from Bank ({selectedQuestions.length} selected)
                </label>
                <div className="mt-2 max-h-48 overflow-y-auto space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-2">
                  {subjectQuestions.map((q) => {
                    const isChecked = selectedQuestions.includes(q.id);
                    return (
                      <label
                        key={q.id}
                        className="flex items-start gap-2.5 rounded-lg p-2 text-xs hover:bg-white cursor-pointer font-medium"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {
                            setSelectedQuestions((prev) =>
                              isChecked ? prev.filter((id) => id !== q.id) : [...prev, q.id]
                            );
                          }}
                          className="mt-0.5 rounded accent-blue-600"
                        />
                        <span className="text-slate-900 font-semibold">{q.question}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700"
                >
                  Create Assessment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
