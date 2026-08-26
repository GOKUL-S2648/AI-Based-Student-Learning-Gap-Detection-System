import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Bot,
  CheckCircle,
  Clock,
  Play,
  Send,
  Sparkles,
  Zap,
} from 'lucide-react';
import { LevelBadge } from '../components/common/Badge';
import { QuickPracticeModal } from '../components/common/QuickPracticeModal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiClient } from '../services/api';

export const RecommendationsPage = ({ onNavigate }) => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [recommendations, setRecommendations] = useState([]);
  const [selectedRecId, setSelectedRecId] = useState('');
  const [showPracticeModal, setShowPracticeModal] = useState(false);
  const [practiceTopic, setPracticeTopic] = useState('Queue Data Structure');
  const [loading, setLoading] = useState(true);

  // Deep AI Tutor State
  const [tutorQuery, setTutorQuery] = useState('');
  const [tutorChat, setTutorChat] = useState([
    {
      role: 'assistant',
      text: 'Hello! I am your AI Concept Tutor. Based on your recent diagnostic, you had difficulties with Queue FIFO front/rear pointer arithmetic and Linked List cycle detection. What concept can I break down for you with intuitive analogies or code?',
    },
  ]);
  const [tutorLoading, setTutorLoading] = useState(false);

  // Micro-drill state
  const [drillAnswer, setDrillAnswer] = useState(null);
  const [drillFeedback, setDrillFeedback] = useState(null);

  useEffect(() => {
    loadRecommendations();
  }, [user]);

  const loadRecommendations = async () => {
    setLoading(true);
    try {
      const res = await apiClient.getRecommendations(user?.id);
      setRecommendations(res.recommendations || []);
      if (res.recommendations?.length) {
        setSelectedRecId(res.recommendations[0].id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const currentRec = recommendations.find((r) => r.id === selectedRecId) || recommendations[0];

  const handleLaunchPractice = (topicName) => {
    setPracticeTopic(topicName);
    setShowPracticeModal(true);
  };

  const handleToggleStatus = async (id, currentStatus) => {
    const nextStatus =
      currentStatus === 'Completed'
        ? 'Pending'
        : currentStatus === 'Pending'
        ? 'In Progress'
        : 'Completed';

    setRecommendations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: nextStatus } : r))
    );

    try {
      await apiClient.updateRecommendationStatus(id, nextStatus);
      if (nextStatus === 'Completed') {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
        showToast('Remediation step completed! Knowledge gap reduced.', 'success');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAskTutor = async (promptText) => {
    const query = promptText || tutorQuery;
    if (!query.trim()) return;

    setTutorChat((prev) => [...prev, { role: 'user', text: query }]);
    if (!promptText) setTutorQuery('');
    setTutorLoading(true);

    try {
      const res = await apiClient.askGeminiTutor({
        prompt: query,
        topic: currentRec?.topicName || 'Data Structures',
        studentAccuracy: currentRec?.topicAccuracy || 35,
      });

      setTutorChat((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: res.explanation || 'Modulo arithmetic ensures array wrap-around: rear = (rear + 1) % N.',
        },
      ]);
    } catch (err) {
      console.error(err);
      setTutorChat((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'In a Circular Queue of size N, the rear index advances with `rear = (rear + 1) % N` and is full when `(rear + 1) % N === front`. This prevents the false-overflow defect in standard linear queues.',
        },
      ]);
    } finally {
      setTutorLoading(false);
    }
  };

  return (
    <div className="space-y-6 text-slate-800">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            AI Personalized Recommendations & Remediation
          </h1>
          <p className="text-xs font-medium text-slate-500">
            Tailored learning paths automatically generated to bridge concept gaps
          </p>
        </div>

        <button
          onClick={() => onNavigate('assessments')}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
        >
          <Play className="h-4 w-4" />
          Take Reassessment Drill
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Recommendation Cards List */}
        <div className="space-y-4 lg:col-span-5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            Active Remediation Plans ({recommendations.length})
          </div>

          <div className="space-y-3">
            {recommendations.map((rec) => {
              const isSelected = rec.id === selectedRecId;
              return (
                <div
                  key={rec.id}
                  onClick={() => setSelectedRecId(rec.id)}
                  className={`cursor-pointer rounded-3xl border p-4 transition ${
                    isSelected
                      ? 'border-blue-600 bg-white shadow-md ring-2 ring-blue-500/20'
                      : 'border-slate-200/80 bg-white hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-[10px] font-extrabold text-blue-800">
                        #{rec.priority}
                      </span>
                      <span className="text-xs font-extrabold text-slate-900">
                        {rec.topicName}
                      </span>
                    </div>

                    <LevelBadge level={rec.learningLevel} size="sm" />
                  </div>

                  <h3 className="mt-2 text-sm font-extrabold text-slate-900">
                    {rec.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 font-medium line-clamp-2">
                    {rec.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                    <div className="flex items-center gap-1 font-bold text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-blue-600" />
                      <span>{rec.estimatedMinutes || 45} mins</span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleStatus(rec.id, rec.status);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                        rec.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : rec.status === 'In Progress'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {rec.status === 'Completed' ? (
                        <CheckCircle className="h-3.5 w-3.5" />
                      ) : (
                        <Zap className="h-3.5 w-3.5" />
                      )}
                      <span>{rec.status}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Learning Path Details & AI Tutor */}
        <div className="space-y-6 lg:col-span-7">
          {currentRec && (
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-800 border border-blue-200">
                      {currentRec.topicName}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      Accuracy: {currentRec.topicAccuracy || 30}%
                    </span>
                  </div>
                  <h2 className="mt-2 text-base font-extrabold text-slate-900">
                    {currentRec.title}
                  </h2>
                </div>

                <button
                  onClick={() => handleToggleStatus(currentRec.id, currentRec.status)}
                  className="rounded-xl bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-md hover:bg-blue-700 transition"
                >
                  Mark as {currentRec.status === 'Completed' ? 'Pending' : 'Completed'}
                </button>
              </div>

              {/* Step by Step Action Plan */}
              <div className="mt-5 space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Sequential Remediation Steps
                </div>
                <div className="space-y-2">
                  {currentRec.actionSteps?.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 text-xs text-slate-800"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[10px] font-extrabold text-white">
                        {idx + 1}
                      </span>
                      <span className="font-semibold leading-relaxed text-slate-800">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Concept Fast-Drill Check */}
              <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-900">
                    <Zap className="h-4 w-4 text-amber-600" />
                    Quick Concept Reinforcement Drill
                  </div>
                  <button
                    onClick={() => handleLaunchPractice(currentRec.topicName)}
                    className="flex items-center gap-1 rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-bold text-white shadow-2xs hover:bg-amber-600 active:scale-95"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    <span>Launch 2-Min Drill</span>
                  </button>
                </div>
                <p className="mt-2 text-xs font-extrabold text-slate-900">
                  In a Circular Queue of capacity 8 where front = 5 and rear = 4, is the queue full, empty, or has 1 space?
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    { label: 'Full', isCorrect: true, reason: '(rear + 1) % 8 == (4 + 1) % 8 == 5 == front. Queue is full!' },
                    { label: 'Empty', isCorrect: false, reason: 'Empty is front == rear. Here 5 != 4.' },
                    { label: 'Has 1 space', isCorrect: false, reason: 'Linear buffer modulo wraps around and matches front.' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => {
                        setDrillAnswer(opt.label);
                        setDrillFeedback(opt.reason);
                      }}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                        drillAnswer === opt.label
                          ? opt.isCorrect
                            ? 'border-emerald-500 bg-emerald-100 text-emerald-900 font-extrabold'
                            : 'border-rose-500 bg-rose-100 text-rose-900 font-extrabold'
                          : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {drillFeedback && (
                  <div className="mt-3 rounded-xl bg-white p-3 text-xs font-semibold text-slate-800 border border-amber-200">
                    <span className="font-extrabold text-slate-900">Result: </span>
                    {drillFeedback}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Deep AI Tutor Interactive Chat Component */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Deep AI Concept Tutor (Gemini Powered)
                  </h3>
                  <p className="text-[11px] font-medium text-slate-500">
                    Ask for step-by-step explanations, code examples, or memory analogies
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-[11px] font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Active</span>
              </div>
            </div>

            {/* Quick Prompt Chips */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                'Explain Circular Queue FIFO math with ASCII diagram',
                'How does Floyd Cycle detection work in Linked Lists?',
                'Difference between 2NF and 3NF Normalization',
              ].map((chip) => (
                <button
                  key={chip}
                  onClick={() => handleAskTutor(chip)}
                  className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[10px] font-bold text-blue-800 hover:bg-blue-100 transition"
                >
                  💡 {chip}
                </button>
              ))}
            </div>

            {/* Chat message stream */}
            <div className="mt-4 max-h-72 space-y-3 overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
              {tutorChat.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[10px] font-extrabold text-white">
                      AI
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed font-semibold ${
                      msg.role === 'user'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-slate-800 shadow-2xs'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                  </div>
                </div>
              ))}
              {tutorLoading && (
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <div className="h-2 w-2 animate-bounce rounded-full bg-blue-600"></div>
                  <div className="h-2 w-2 animate-bounce rounded-full bg-blue-600 delay-100"></div>
                  <div className="h-2 w-2 animate-bounce rounded-full bg-blue-600 delay-200"></div>
                  <span>AI Tutor is formulating conceptual explanation...</span>
                </div>
              )}
            </div>

            {/* Input field */}
            <div className="mt-3 flex gap-2">
              <input
                type="text"
                placeholder="Ask about pointers, time complexities, edge cases..."
                value={tutorQuery}
                onChange={(e) => setTutorQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAskTutor()}
                className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none font-medium"
              />
              <button
                onClick={() => handleAskTutor()}
                disabled={tutorLoading || !tutorQuery.trim()}
                className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Ask</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Practice Modal */}
      <QuickPracticeModal
        isOpen={showPracticeModal}
        onClose={() => setShowPracticeModal(false)}
        topic={practiceTopic}
      />
    </div>
  );
};
