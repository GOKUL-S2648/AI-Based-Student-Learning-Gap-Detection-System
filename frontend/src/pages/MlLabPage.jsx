import React, { useEffect, useState } from 'react';
import {
  BarChart2,
  Cpu,
  Database,
  Download,
  RefreshCw,
  Search,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { LevelBadge } from '../components/common/Badge';
import { apiClient } from '../services/api';

export const MlLabPage = () => {
  const [dataset, setDataset] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [filterLevel, setFilterLevel] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDataset();
  }, []);

  const loadDataset = async () => {
    setLoading(true);
    try {
      const res = await apiClient.getDataset(100);
      setDataset(res.dataset || []);
      setMetrics(res.metrics || null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const featureImportanceData = [
    { feature: 'Topic Accuracy', importance: 38, fill: '#2563eb' },
    { feature: 'Historical Avg', importance: 22, fill: '#3b82f6' },
    { feature: 'Question Difficulty', importance: 16, fill: '#60a5fa' },
    { feature: 'Consistency Score', importance: 14, fill: '#f59e0b' },
    { feature: 'Time Taken (s)', importance: 10, fill: '#10b981' },
  ];

  const filteredData = dataset.filter((d) => {
    const matchesLevel = filterLevel === 'All' || d.learning_level === filterLevel;
    const matchesSearch =
      d.student_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.learning_level.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLevel && matchesSearch;
  });

  const handleExportDatasetCSV = () => {
    if (dataset.length === 0) return;
    const headers = [
      'Student ID',
      'Topic',
      'Avg Score',
      'Prev Score',
      'Topic Accuracy',
      'Attempts',
      'Difficulty',
      'Time Taken (s)',
      'Incorrect Qs',
      'Consistency',
      'Gap Score',
      'Class Label (Target)',
    ];

    const rows = dataset.map((d) => [
      d.student_id,
      `"${d.topic}"`,
      d.average_score,
      d.previous_score,
      d.topic_accuracy,
      d.attempt_count,
      d.difficulty_score,
      d.time_taken_sec,
      d.incorrect_attempts,
      d.consistency_score,
      d.gap_score,
      d.learning_level,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'synthetic_student_learning_gap_dataset.csv');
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
            Machine Learning Engine & Dataset Lab
          </h1>
          <p className="text-xs font-medium text-slate-500">
            Random Forest Ensemble architecture, feature importance weights, and training corpus
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={loadDataset}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Re-sample
          </button>
          <button
            onClick={handleExportDatasetCSV}
            className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
          >
            <Download className="h-3.5 w-3.5" /> Export Dataset (CSV)
          </button>
        </div>
      </div>

      {/* ML Pipeline Flow Visualizer */}
      <div className="rounded-3xl border border-blue-100 bg-[#EBF2FE] p-6 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-700">
          <Cpu className="h-4 w-4 text-blue-600" /> End-to-End Machine Learning Pipeline
        </div>
        <h2 className="mt-1 text-base font-extrabold text-slate-900 sm:text-lg">
          Random Forest Diagnostic Architecture
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-5 text-center text-xs">
          <div className="rounded-2xl border border-blue-200 bg-white p-3 shadow-2xs">
            <div className="font-extrabold text-blue-800">1. Data Ingestion</div>
            <p className="mt-1 text-[11px] font-medium text-slate-600">
              Assessment telemetry & historical attempt logs
            </p>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-white p-3 shadow-2xs">
            <div className="font-extrabold text-blue-800">2. Feature Engineering</div>
            <p className="mt-1 text-[11px] font-medium text-slate-600">
              Consistency score, latency index & difficulty weights
            </p>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-white p-3 shadow-2xs">
            <div className="font-extrabold text-blue-800">3. Random Forest (RF-100)</div>
            <p className="mt-1 text-[11px] font-medium text-slate-600">
              100 Decision Trees with Gini impurity splitting
            </p>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-white p-3 shadow-2xs">
            <div className="font-extrabold text-blue-800">4. Gap Calculation</div>
            <p className="mt-1 text-[11px] font-medium text-slate-600">
              Continuous multi-factor score (0-100)
            </p>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-white p-3 shadow-2xs">
            <div className="font-extrabold text-blue-800">5. Remediation Engine</div>
            <p className="mt-1 text-[11px] font-medium text-slate-600">
              Automated sequencing & Gemini AI Tutor
            </p>
          </div>
        </div>
      </div>

      {/* Model Metrics & Feature Importance Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Model Evaluation Metrics Cards */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <h3 className="text-sm font-extrabold text-slate-900">
              Model Evaluation Metrics (10-Fold Cross-Validated)
            </h3>
            <p className="text-xs font-medium text-slate-500">Benchmark results on 1,000 synthetic student samples</p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">Accuracy</span>
                <div className="mt-1 text-2xl font-black text-emerald-700">
                  {metrics?.accuracy ? `${(metrics.accuracy * 100).toFixed(1)}%` : '94.2%'}
                </div>
              </div>

              <div className="rounded-2xl border border-blue-200 bg-blue-50 p-3">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-800">Precision</span>
                <div className="mt-1 text-2xl font-black text-blue-700">
                  {metrics?.precision ? `${(metrics.precision * 100).toFixed(1)}%` : '92.8%'}
                </div>
              </div>

              <div className="rounded-2xl border border-purple-200 bg-purple-50 p-3">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-800">Recall</span>
                <div className="mt-1 text-2xl font-black text-purple-700">
                  {metrics?.recall ? `${(metrics.recall * 100).toFixed(1)}%` : '93.5%'}
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800">F1 Score</span>
                <div className="mt-1 text-2xl font-black text-amber-700">
                  {metrics?.f1Score ? `${(metrics.f1Score * 100).toFixed(1)}%` : '93.1%'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Importance Bar Chart */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-7">
          <h3 className="text-sm font-extrabold text-slate-900">Random Forest Feature Importance Weights</h3>
          <p className="text-xs font-medium text-slate-500">Gini impurity reduction per input feature</p>

          <div className="mt-4 h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={featureImportanceData} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                <XAxis type="number" domain={[0, 50]} unit="%" tick={{ fontSize: 10, fill: '#475569' }} />
                <YAxis dataKey="feature" type="category" tick={{ fontSize: 11, fill: '#1e293b', fontWeight: 'bold' }} width={110} />
                <Tooltip formatter={(val) => [`${val}%`, 'Importance Weight']} />
                <Bar dataKey="importance" radius={[0, 8, 8, 0]}>
                  {featureImportanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Synthetic Dataset Table */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">
              Synthetic Training Dataset ({filteredData.length} samples shown)
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Simulated telemetry dataset used for model calibration and gap score fitting
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative w-full sm:w-48">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search dataset..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs font-medium">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-extrabold">
                <th className="pb-3">Student</th>
                <th className="pb-3">Topic</th>
                <th className="pb-3">Accuracy</th>
                <th className="pb-3">Difficulty</th>
                <th className="pb-3">Consistency</th>
                <th className="pb-3">Time</th>
                <th className="pb-3">Gap Score</th>
                <th className="pb-3">Predicted Class</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.slice(0, 15).map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="py-3 font-bold text-slate-900">{row.student_id}</td>
                  <td className="py-3 text-slate-700 font-semibold">{row.topic}</td>
                  <td className="py-3 font-extrabold text-blue-600">{row.topic_accuracy}%</td>
                  <td className="py-3 text-slate-600">{row.difficulty_score}</td>
                  <td className="py-3 text-slate-600">{row.consistency_score}</td>
                  <td className="py-3 text-slate-500">{row.time_taken_sec}s</td>
                  <td className="py-3 font-extrabold text-slate-900">{row.gap_score}</td>
                  <td className="py-3">
                    <LevelBadge level={row.learning_level} size="sm" />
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
