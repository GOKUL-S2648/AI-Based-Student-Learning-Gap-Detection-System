import React, { useEffect, useState } from 'react';
import {
  Calculator,
  Cpu,
  RotateCcw,
  Search,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { LevelBadge } from '../components/common/Badge';
import { QuickPracticeModal } from '../components/common/QuickPracticeModal';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../services/api';
import { predictLearningLevelWithRandomForest } from '../services/mlEngine';

export const LearningGapsPage = ({ onNavigate }) => {
  const { user } = useAuth();
  const [learningGaps, setLearningGaps] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPracticeModal, setShowPracticeModal] = useState(false);
  const [practiceTopic, setPracticeTopic] = useState('Queue Data Structure');
  const [loading, setLoading] = useState(true);

  // Interactive Live ML Gap Simulator State
  const [simTopicAccuracy, setSimTopicAccuracy] = useState(35);
  const [simPreviousScore, setSimPreviousScore] = useState(45);
  const [simDifficulty, setSimDifficulty] = useState(0.7);
  const [simConsistency, setSimConsistency] = useState(0.4);
  const [simTimeTaken, setSimTimeTaken] = useState(78);
  const [simAttempts, setSimAttempts] = useState(3);
  const [simIncorrect, setSimIncorrect] = useState(6);

  const [simResult, setSimResult] = useState(null);

  useEffect(() => {
    loadGaps();
  }, [user]);

  const loadGaps = async () => {
    setLoading(true);
    try {
      const res = await apiClient.getLearningGaps(user?.id);
      setLearningGaps(res.learningGaps || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLaunchPractice = (topicName) => {
    setPracticeTopic(topicName);
    setShowPracticeModal(true);
  };

  // Run live simulator whenever slider values change
  useEffect(() => {
    const result = predictLearningLevelWithRandomForest({
      average_score: Math.round((simTopicAccuracy + simPreviousScore) / 2),
      previous_score: simPreviousScore,
      topic_accuracy: simTopicAccuracy,
      attempt_count: simAttempts,
      difficulty_score: simDifficulty,
      time_taken_sec: simTimeTaken,
      incorrect_attempts: simIncorrect,
      consistency_score: simConsistency,
    });
    setSimResult(result);
  }, [
    simTopicAccuracy,
    simPreviousScore,
    simDifficulty,
    simConsistency,
    simTimeTaken,
    simAttempts,
    simIncorrect,
  ]);

  const filteredGaps = learningGaps.filter((g) => {
    const matchesFilter = selectedFilter === 'All' || g.learningLevel === selectedFilter;
    const matchesSearch =
      g.topicName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.subjectName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6 text-slate-800">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Learning Gap Detection Engine
          </h1>
          <p className="text-xs font-medium text-slate-500">
            Multi-factor gap scoring and Random Forest machine learning classification
          </p>
        </div>

        <button
          onClick={() => onNavigate('recommendations')}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
        >
          <Sparkles className="h-4 w-4" />
          View Targeted Remediation
        </button>
      </div>

      {/* Formula Explanation Card */}
      <div className="rounded-3xl border border-blue-100 bg-[#EBF2FE] p-6 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-700">
          <Calculator className="h-4 w-4" />
          Multi-Factor Mathematical Formulation
        </div>
        <h2 className="mt-1 text-base font-extrabold text-slate-900">
          Learning Gap Score Formulation
        </h2>
        <p className="mt-1 text-xs text-slate-600 font-medium">
          Unlike simplistic cutoffs, the AI engine models knowledge decay, question difficulty, and temporal consistency.
        </p>

        {/* Formula Math Box */}
        <div className="mt-4 rounded-2xl border border-blue-200 bg-white p-4 font-mono text-xs text-slate-900 shadow-inner">
          <div className="font-extrabold text-slate-900">
            Learning Gap Score (0-100) =
          </div>
          <div className="mt-2 space-y-1 pl-4 text-xs font-medium">
            <div><span className="font-extrabold text-blue-600">0.50</span> × (100 - Topic Accuracy %) <span className="text-slate-400">// Primary Performance</span></div>
            <div>+ <span className="font-extrabold text-blue-600">0.20</span> × (100 - Historical Average %) <span className="text-slate-400">// Knowledge Retention</span></div>
            <div>+ <span className="font-extrabold text-blue-600">0.15</span> × (Question Difficulty × 100) <span className="text-slate-400">// Cognitive Load</span></div>
            <div>+ <span className="font-extrabold text-blue-600">0.15</span> × ((1 - Consistency) × 100) <span className="text-slate-400">// Variance Penalty</span></div>
          </div>
        </div>

        {/* Level Classification Benchmarks */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 text-xs">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5">
            <span className="font-extrabold text-emerald-800">80 - 100%</span>
            <div className="text-[11px] font-bold text-emerald-700">Strong Mastery</div>
          </div>
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-2.5">
            <span className="font-extrabold text-blue-800">60 - 79%</span>
            <div className="text-[11px] font-bold text-blue-700">Moderate Foundation</div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-2.5">
            <span className="font-extrabold text-amber-800">40 - 59%</span>
            <div className="text-[11px] font-bold text-amber-700">Weak / At Risk</div>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-2.5">
            <span className="font-extrabold text-rose-800">0 - 39%</span>
            <div className="text-[11px] font-bold text-rose-700">Critical Gap</div>
          </div>
        </div>
      </div>

      {/* Interactive Random Forest Simulator */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-blue-600" />
              <h3 className="text-base font-extrabold text-slate-900">
                Interactive Random Forest ML Classifier Simulator
              </h3>
            </div>
            <p className="mt-1 text-xs text-slate-500 font-medium">
              Adjust feature inputs to simulate how the ensemble decision trees classify mastery level and gap score in real time.
            </p>
          </div>

          <button
            onClick={() => {
              setSimTopicAccuracy(42);
              setSimPreviousScore(48);
              setSimDifficulty(0.7);
              setSimConsistency(0.45);
              setSimTimeTaken(85);
              setSimAttempts(3);
              setSimIncorrect(6);
            }}
            className="flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset to Prompt Example
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Sliders (2 cols) */}
          <div className="space-y-4 lg:col-span-2">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Topic Accuracy */}
              <div>
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-700">Topic Accuracy</span>
                  <span className="text-blue-600 font-extrabold">{simTopicAccuracy}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={simTopicAccuracy}
                  onChange={(e) => setSimTopicAccuracy(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-600"
                />
              </div>

              {/* Previous Score */}
              <div>
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-700">Historical Average</span>
                  <span className="text-blue-600 font-extrabold">{simPreviousScore}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={simPreviousScore}
                  onChange={(e) => setSimPreviousScore(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-600"
                />
              </div>

              {/* Difficulty Score */}
              <div>
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-700">Question Difficulty</span>
                  <span className="text-blue-600 font-extrabold">{simDifficulty}</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={simDifficulty}
                  onChange={(e) => setSimDifficulty(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-600"
                />
              </div>

              {/* Consistency Score */}
              <div>
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-700">Consistency Factor</span>
                  <span className="text-blue-600 font-extrabold">{simConsistency}</span>
                </div>
                <input
                  type="range"
                  min="0.0"
                  max="1.0"
                  step="0.05"
                  value={simConsistency}
                  onChange={(e) => setSimConsistency(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-600"
                />
              </div>
            </div>
          </div>

          {/* ML Simulation Output Box */}
          {simResult && (
            <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-blue-900">
                Random Forest ML Classification
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Calculated Gap Score:</span>
                <span className="text-lg font-black text-blue-700">{simResult.rawGapScore} / 100</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Predicted Level:</span>
                <LevelBadge level={simResult.predictedLevel} />
              </div>
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-700">Ensemble Confidence:</span>
                <span className="text-emerald-700 font-extrabold">{simResult.confidenceScore}%</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Identified Gaps List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-slate-900">
            Diagnosed Learning Gaps ({filteredGaps.length})
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">Filter Level:</span>
            {['All', 'Critical', 'Weak', 'Moderate', 'Strong'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedFilter(lvl)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  selectedFilter === lvl
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredGaps.map((gap) => (
            <div
              key={gap.id}
              className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-blue-300"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="rounded-lg bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-blue-800">
                    {gap.subjectName}
                  </span>
                  <h4 className="mt-2 text-sm font-extrabold text-slate-900">{gap.topicName}</h4>
                </div>
                <LevelBadge level={gap.learningLevel} />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs font-bold">
                <div className="rounded-xl bg-slate-50 p-2.5 border border-slate-200/60">
                  <div className="text-[10px] text-slate-500 uppercase">Topic Accuracy</div>
                  <div className="text-sm font-extrabold text-slate-900 mt-0.5">{gap.topicAccuracy}%</div>
                </div>
                <div className="rounded-xl bg-slate-50 p-2.5 border border-slate-200/60">
                  <div className="text-[10px] text-slate-500 uppercase">Gap Score</div>
                  <div className="text-sm font-extrabold text-blue-600 mt-0.5">{gap.gapScore}</div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500">
                  Root cause: Low accuracy on modulo logic
                </span>
                <button
                  onClick={() => handleLaunchPractice(gap.topicName)}
                  className="rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-bold text-white shadow-2xs hover:bg-blue-700 transition"
                >
                  Practice Drill
                </button>
              </div>
            </div>
          ))}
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
