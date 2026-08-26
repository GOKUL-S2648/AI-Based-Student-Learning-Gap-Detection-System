import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Filter,
  Plus,
  Search,
} from 'lucide-react';
import { DifficultyBadge } from '../../components/common/Badge';
import { apiClient } from '../../services/api';

export const AdminQuestionsPage = () => {
  const [questions, setQuestions] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);

  // New Question Form
  const [formSubjectId, setFormSubjectId] = useState('');
  const [formTopicId, setFormTopicId] = useState('');
  const [formQuestion, setFormQuestion] = useState('');
  const [formCode, setFormCode] = useState('');
  const [formOptA, setFormOptA] = useState('');
  const [formOptB, setFormOptB] = useState('');
  const [formOptC, setFormOptC] = useState('');
  const [formOptD, setFormOptD] = useState('');
  const [formCorrect, setFormCorrect] = useState('A');
  const [formExplanation, setFormExplanation] = useState('');
  const [formDifficulty, setFormDifficulty] = useState(0.5);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [qRes, sRes, tRes] = await Promise.all([
        apiClient.getQuestions(),
        apiClient.getSubjects(),
        apiClient.getTopics(),
      ]);
      setQuestions(qRes.questions || []);
      setSubjects(sRes.subjects || []);
      setTopics(tRes.topics || []);
      if (sRes.subjects?.length) {
        setFormSubjectId(sRes.subjects[0].id);
      }
      if (tRes.topics?.length) {
        setFormTopicId(tRes.topics[0].id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredQuestions = questions.filter((q) => {
    const matchesSubject = selectedSubject === 'all' || q.subjectId === selectedSubject;
    const matchesSearch =
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.explanation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const getTopicName = (tId) => topics.find((t) => t.id === tId)?.name || 'Concept';
  const getSubjectName = (sId) => subjects.find((s) => s.id === sId)?.name || 'Subject';

  const handleCreateQuestion = async (e) => {
    e.preventDefault();
    if (!formSubjectId || !formTopicId || !formQuestion || !formOptA || !formOptB) return;

    try {
      const res = await apiClient.createQuestion({
        subjectId: formSubjectId,
        topicId: formTopicId,
        question: formQuestion,
        codeSnippet: formCode || undefined,
        optionA: formOptA,
        optionB: formOptB,
        optionC: formOptC,
        optionD: formOptD,
        correctAnswer: formCorrect,
        explanation: formExplanation,
        difficulty: Number(formDifficulty) >= 0.75 ? 'Hard' : Number(formDifficulty) >= 0.45 ? 'Medium' : 'Easy',
        difficultyScore: Number(formDifficulty),
      });

      if (res && res.question) {
        setQuestions((prev) => [res.question, ...prev]);
        setShowModal(false);
        setFormQuestion('');
        setFormCode('');
        setFormOptA('');
        setFormOptB('');
        setFormOptC('');
        setFormOptD('');
        setFormExplanation('');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredFormTopics = topics.filter((t) => t.subjectId === formSubjectId);

  return (
    <div className="space-y-6 text-slate-800">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Question Bank & Cognitive Calibration
          </h1>
          <p className="text-xs font-medium text-slate-500">
            Manage assessment questions mapped to fine-grained topic objectives and difficulty weights
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
        >
          <Plus className="h-4 w-4" />
          Add Question to Bank
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-xs font-bold text-slate-500">
            <Filter className="h-3.5 w-3.5" /> Filter by Subject:
          </span>
          <button
            onClick={() => setSelectedSubject('all')}
            className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
              selectedSubject === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All ({questions.length})
          </button>
          {subjects.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedSubject(s.id)}
              className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                selectedSubject === s.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search questions or explanations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.map((q, idx) => (
          <div
            key={q.id}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-blue-300"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-100 font-extrabold text-blue-700 text-xs">
                  {idx + 1}
                </span>
                <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                  {getSubjectName(q.subjectId)}
                </span>
                <span className="rounded-lg bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700 border border-blue-100">
                  Topic: {getTopicName(q.topicId)}
                </span>
              </div>

              <DifficultyBadge difficulty={q.difficulty} />
            </div>

            <h3 className="mt-3 text-sm font-extrabold text-slate-900">
              {q.question}
            </h3>

            {q.codeSnippet && (
              <div className="mt-3 rounded-xl bg-slate-900 p-3 font-mono text-xs text-blue-300 overflow-x-auto shadow-inner">
                <pre>{q.codeSnippet}</pre>
              </div>
            )}

            {/* Options grid */}
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
              {['A', 'B', 'C', 'D'].map((key) => {
                const optText = q[`option${key}`];
                const isCorrect = q.correctAnswer === key;
                return (
                  <div
                    key={key}
                    className={`flex items-center justify-between rounded-xl border p-3 font-semibold ${
                      isCorrect
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-extrabold shadow-2xs'
                        : 'border-slate-200 bg-slate-50 text-slate-800'
                    }`}
                  >
                    <span>
                      <strong className="text-slate-900 mr-1">{key}.</strong> {optText}
                    </span>
                    {isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 ml-2" />}
                  </div>
                );
              })}
            </div>

            {/* Explanation box */}
            <div className="mt-3 rounded-xl bg-slate-100/80 p-3 text-xs text-slate-700 border border-slate-200/60">
              <span className="font-bold text-slate-900">Explanation: </span>
              {q.explanation}
            </div>
          </div>
        ))}
      </div>

      {/* Add Question Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <h3 className="text-base font-extrabold text-slate-900">
              Add New Question to Question Bank
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Targeted questions contribute to topic accuracy calculations and AI gap classification.
            </p>

            <form onSubmit={handleCreateQuestion} className="mt-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Subject
                  </label>
                  <select
                    value={formSubjectId}
                    onChange={(e) => setFormSubjectId(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Topic Objective
                  </label>
                  <select
                    value={formTopicId}
                    onChange={(e) => setFormTopicId(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
                  >
                    {filteredFormTopics.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Question Prompt
                </label>
                <textarea
                  required
                  rows={3}
                  value={formQuestion}
                  onChange={(e) => setFormQuestion(e.target.value)}
                  placeholder="e.g. Which fundamental principle does a standard Queue data structure strictly follow?"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Optional Code Snippet
                </label>
                <textarea
                  rows={2}
                  value={formCode}
                  onChange={(e) => setFormCode(e.target.value)}
                  placeholder="e.g. rear = (rear + 1) % N;"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2 font-mono text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Option A
                  </label>
                  <input
                    type="text"
                    required
                    value={formOptA}
                    onChange={(e) => setFormOptA(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Option B
                  </label>
                  <input
                    type="text"
                    required
                    value={formOptB}
                    onChange={(e) => setFormOptB(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Option C
                  </label>
                  <input
                    type="text"
                    value={formOptC}
                    onChange={(e) => setFormOptC(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Option D
                  </label>
                  <input
                    type="text"
                    value={formOptD}
                    onChange={(e) => setFormOptD(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Correct Key
                  </label>
                  <select
                    value={formCorrect}
                    onChange={(e) => setFormCorrect(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none font-bold"
                  >
                    <option value="A">Option A</option>
                    <option value="B">Option B</option>
                    <option value="C">Option C</option>
                    <option value="D">Option D</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Difficulty Score ({formDifficulty})
                  </label>
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.05"
                    value={formDifficulty}
                    onChange={(e) => setFormDifficulty(e.target.value)}
                    className="mt-2 w-full accent-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Pedagogical Explanation
                </label>
                <textarea
                  rows={2}
                  value={formExplanation}
                  onChange={(e) => setFormExplanation(e.target.value)}
                  placeholder="Explain why the answer is correct..."
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700"
                >
                  Save Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
