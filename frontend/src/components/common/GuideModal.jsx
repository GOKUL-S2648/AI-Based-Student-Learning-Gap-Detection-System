import React from 'react';
import {
  BookOpen,
  Brain,
  CheckCircle2,
  Cpu,
  Sparkles,
  Target,
  X,
} from 'lucide-react';

export const GuideModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl text-slate-800">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
            <Brain className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-slate-900">
                System Architectural & ML Guide
              </h2>
              <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-bold text-blue-800 border border-blue-200">
                Random Forest
              </span>
            </div>
            <p className="text-xs font-medium text-slate-500">
              AI Student Learning Gap Detection & Remediation Engine
            </p>
          </div>
        </div>

        {/* Core Steps */}
        <div className="mt-6 space-y-4">
          {/* Step 1 */}
          <div className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-slate-50 p-4.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 font-extrabold text-blue-800 text-sm">
              01
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-extrabold text-slate-900">
                  Calibrated Diagnostics (Ingestion)
                </h3>
                <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-800">
                  Telemetry
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-600 leading-relaxed mt-1">
                Students take topic-focused assessments. The platform records correctness, question difficulty, time spent per question, and attempt frequency.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-slate-50 p-4.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 font-extrabold text-blue-800 text-sm">
              02
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-extrabold text-slate-900">
                  Random Forest Ensemble Classification
                </h3>
                <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-800">
                  ML Model
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-600 leading-relaxed mt-1">
                A 100-tree Random Forest classifier evaluates multi-factor features (Topic Accuracy, Historical Score, Difficulty, Latency, Consistency) to predict student mastery: Critical, Weak, Moderate, or Strong.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-slate-50 p-4.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 font-extrabold text-emerald-800 text-sm">
              03
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-extrabold text-slate-900">
                  Targeted Remediation & AI Concept Tutor
                </h3>
                <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                  Gemini AI
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-600 leading-relaxed mt-1">
                The engine generates prioritized step-by-step action plans, flash drills, and opens interactive discussions with the Gemini AI Concept Tutor for custom explanations.
              </p>
            </div>
          </div>
        </div>

        {/* Key Highlights Note */}
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs font-bold text-amber-900">
          <div className="flex items-center gap-2 font-extrabold text-amber-900 mb-1">
            <Sparkles className="h-4 w-4 text-amber-600" />
            Faculty Cohort Oversight
          </div>
          Admins can monitor cohort risk heatmaps, track class average scores, add calibrated questions, and schedule targeted review workshops.
        </div>

        {/* Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
          <button
            onClick={onClose}
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700"
          >
            Got it, Let's Explore
          </button>
        </div>
      </div>
    </div>
  );
};
