import React, { useState } from 'react';
import { Calculator, X } from 'lucide-react';
import { LevelBadge } from './Badge';

export const FormulaExplainerModal = ({ isOpen, onClose }) => {
  const [topicAccuracy, setTopicAccuracy] = useState(35); // 0-100%
  const [prevScore, setPrevScore] = useState(55); // 0-100%
  const [diffScore, setDiffScore] = useState(0.65); // 0.1 - 1.0
  const [consistency, setConsistency] = useState(0.40); // 0.1 - 1.0

  if (!isOpen) return null;

  // Formula computation:
  // Gap Score = (100 - TopicAcc)*0.50 + (100 - PrevScore)*0.20 + (DiffScore*100)*0.15 + ((1-Consistency)*100)*0.15
  const gapScore = Math.min(
    100,
    Math.max(
      0,
      Math.round(
        (100 - topicAccuracy) * 0.5 +
          (100 - prevScore) * 0.2 +
          diffScore * 100 * 0.15 +
          (1 - consistency) * 100 * 0.15
      )
    )
  );

  let calculatedLevel = 'Strong';
  if (gapScore >= 65) calculatedLevel = 'Critical';
  else if (gapScore >= 45) calculatedLevel = 'Weak';
  else if (gapScore >= 25) calculatedLevel = 'Moderate';
  else calculatedLevel = 'Strong';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl text-slate-800">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
            <Calculator className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Learning Gap Score Formula
            </h2>
            <p className="text-xs font-medium text-slate-500">
              Interactive sandbox demonstrating the multi-factor mathematical weights
            </p>
          </div>
        </div>

        {/* Formula Display Box */}
        <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-xs font-mono text-slate-900">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700 mb-1">
            Standard Multi-Factor Equation:
          </div>
          <div className="font-extrabold text-sm">
            Gap Index = (0.50 × Topic Inaccuracy) + (0.20 × Historical Lag) + (0.15 × Question Difficulty) + (0.15 × Variance)
          </div>
        </div>

        {/* Interactive Simulator Sliders */}
        <div className="mt-6 space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            Interactive Test Simulator
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Topic Accuracy */}
            <div className="rounded-xl border border-slate-200 p-3 bg-slate-50">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-700">Topic Accuracy (50% wt)</span>
                <span className="text-blue-600 font-extrabold">{topicAccuracy}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={topicAccuracy}
                onChange={(e) => setTopicAccuracy(Number(e.target.value))}
                className="mt-2 w-full accent-blue-600"
              />
              <p className="mt-1 text-[10px] text-slate-400 font-semibold">Higher accuracy directly lowers gap index</p>
            </div>

            {/* Historical Score */}
            <div className="rounded-xl border border-slate-200 p-3 bg-slate-50">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-700">Previous Avg Score (20% wt)</span>
                <span className="text-blue-600 font-extrabold">{prevScore}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={prevScore}
                onChange={(e) => setPrevScore(Number(e.target.value))}
                className="mt-2 w-full accent-blue-600"
              />
              <p className="mt-1 text-[10px] text-slate-400 font-semibold">Past performance retention indicator</p>
            </div>

            {/* Question Difficulty */}
            <div className="rounded-xl border border-slate-200 p-3 bg-slate-50">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-700">Question Difficulty (15% wt)</span>
                <span className="text-blue-600 font-extrabold">{(diffScore * 10).toFixed(1)}/10</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={diffScore}
                onChange={(e) => setDiffScore(Number(e.target.value))}
                className="mt-2 w-full accent-blue-600"
              />
              <p className="mt-1 text-[10px] text-slate-400 font-semibold">Harder questions weigh heavier on diagnostic failure</p>
            </div>

            {/* Consistency */}
            <div className="rounded-xl border border-slate-200 p-3 bg-slate-50">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-700">Answer Consistency (15% wt)</span>
                <span className="text-blue-600 font-extrabold">{Math.round(consistency * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={consistency}
                onChange={(e) => setConsistency(Number(e.target.value))}
                className="mt-2 w-full accent-blue-600"
              />
              <p className="mt-1 text-[10px] text-slate-400 font-semibold">Steady response time & low variance increase consistency</p>
            </div>
          </div>
        </div>

        {/* Live Calculation Output Card */}
        <div className="mt-6 flex items-center justify-between rounded-2xl border border-blue-200 bg-blue-50 p-5 text-slate-900 shadow-xs">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-blue-800">
              Simulated Diagnostic Output
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-4xl font-black text-blue-700">{gapScore}</span>
              <span className="text-sm font-bold text-slate-600">/ 100 Gap Index</span>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs font-bold text-slate-500 mb-1">Resulting Classification</div>
            <LevelBadge level={calculatedLevel} size="lg" />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-xl bg-blue-600 px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700"
          >
            Close Explainer
          </button>
        </div>
      </div>
    </div>
  );
};
