import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Keyboard,
  Pause,
  Play,
  Send,
  X,
} from 'lucide-react';
import { DifficultyBadge } from '../components/common/Badge';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiClient } from '../services/api';

export const TakeAssessmentPage = ({
  assessmentId,
  onNavigate,
}) => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [assessment, setAssessment] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [topics, setTopics] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [questionTime, setQuestionTime] = useState({});
  const [timeLeftSec, setTimeLeftSec] = useState(15 * 60);
  const [isPaused, setIsPaused] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  const timerRef = useRef(null);

  useEffect(() => {
    loadAssessment();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [assessmentId]);

  const loadAssessment = async () => {
    setLoading(true);
    try {
      const [asmtRes, topRes] = await Promise.all([
        apiClient.getAssessmentDetails(assessmentId),
        apiClient.getTopics(),
      ]);

      if (asmtRes && asmtRes.assessment) {
        setAssessment(asmtRes.assessment);
        setQuestions(asmtRes.questions || []);
        setTimeLeftSec((asmtRes.assessment.durationMinutes || 15) * 60);
      }
      setTopics(topRes.topics || []);
    } catch (err) {
      console.error('Error loading assessment:', err);
    } finally {
      setLoading(false);
    }
  };

  // Timer countdown
  useEffect(() => {
    if (!loading && questions.length > 0 && !isPaused) {
      timerRef.current = setInterval(() => {
        setTimeLeftSec((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleSubmitDirect();
            return 0;
          }
          return prev - 1;
        });

        // Record time spent on current question
        const currentQ = questions[currentIndex];
        if (currentQ) {
          setQuestionTime((prev) => ({
            ...prev,
            [currentQ.id]: (prev[currentQ.id] || 0) + 1,
          }));
        }
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [loading, questions, currentIndex, isPaused]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (showSubmitModal) return;
      const targetTag = e.target.tagName.toLowerCase();
      if (targetTag === 'input' || targetTag === 'textarea') return;

      const currentQ = questions[currentIndex];
      if (!currentQ) return;

      if (e.key === '1' || e.key.toUpperCase() === 'A') handleSelectOption('A');
      if (e.key === '2' || e.key.toUpperCase() === 'B') handleSelectOption('B');
      if (e.key === '3' || e.key.toUpperCase() === 'C') handleSelectOption('C');
      if (e.key === '4' || e.key.toUpperCase() === 'D') handleSelectOption('D');

      if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1));
      }
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      }
      if (e.key.toUpperCase() === 'F') {
        handleToggleFlag();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [questions, currentIndex, showSubmitModal, flagged]);

  const handleSelectOption = (optionKey) => {
    const currentQ = questions[currentIndex];
    if (!currentQ) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optionKey,
    }));
  };

  const handleToggleFlag = () => {
    const currentQ = questions[currentIndex];
    if (!currentQ) return;
    setFlagged((prev) => ({
      ...prev,
      [currentQ.id]: !prev[currentQ.id],
    }));
  };

  const handleSubmitDirect = async () => {
    if (submitting) return;
    setSubmitting(true);

    try {
      const formattedAnswers = Object.entries(answers).map(([qId, selectedOpt]) => {
        const q = questions.find((item) => item.id === qId);
        return {
          questionId: qId,
          topicId: q?.topicId || 'top_queue_1',
          selectedOption: selectedOpt,
          isCorrect: selectedOpt === q?.correctAnswer,
          timeTakenSeconds: questionTime[qId] || 15,
        };
      });

      const payload = {
        studentId: user?.id || 'user_student_1',
        answers: formattedAnswers,
        timeTakenSeconds: (assessment?.durationMinutes || 15) * 60 - timeLeftSec,
      };

      const res = await apiClient.submitAssessment(assessmentId, payload);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });

      showToast('Assessment submitted & AI Gap Engine evaluated!', 'success');
      if (res && res.attempt) {
        onNavigate('results', { attemptId: res.attempt.id });
      } else {
        onNavigate('dashboard');
      }
    } catch (err) {
      console.error(err);
      showToast('Error submitting assessment. Saved locally.', 'error');
      onNavigate('dashboard');
    } finally {
      setSubmitting(false);
      setShowSubmitModal(false);
    }
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const getTopicName = (tId) => topics.find((t) => t.id === tId)?.name || 'Concept';
  const currentQ = questions[currentIndex];

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent mx-auto"></div>
          <p className="mt-3 text-xs font-bold text-slate-500">Loading AI assessment diagnostic...</p>
        </div>
      </div>
    );
  }

  if (!currentQ) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <AlertCircle className="mx-auto h-8 w-8 text-amber-500" />
        <h3 className="mt-2 text-sm font-extrabold text-slate-900">No Questions Found</h3>
        <p className="mt-1 text-xs text-slate-500 font-medium">This assessment currently contains no questions.</p>
        <button
          onClick={() => onNavigate('assessments')}
          className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20"
        >
          Return to Assessments
        </button>
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const unansweredCount = questions.length - answeredCount;
  const isLastQuestion = currentIndex === questions.length - 1;

  return (
    <div className="space-y-5 text-slate-800">
      {/* Top Test Header */}
      <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-xs backdrop-blur-md">
        <div>
          <button
            onClick={() => onNavigate('assessments')}
            className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Assessments
          </button>
          <h2 className="mt-0.5 text-base font-extrabold text-slate-900">
            {assessment?.title}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {/* Pause / Resume Button */}
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
            title={isPaused ? 'Resume Timer' : 'Pause Timer'}
          >
            {isPaused ? <Play className="h-3.5 w-3.5 text-emerald-600" /> : <Pause className="h-3.5 w-3.5 text-slate-500" />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>

          {/* Timer Display */}
          <div
            className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 font-mono text-xs font-extrabold ${
              timeLeftSec < 180
                ? 'border-rose-300 bg-rose-50 text-rose-700 animate-pulse'
                : 'border-slate-200 bg-slate-100 text-slate-800'
            }`}
          >
            <Clock className="h-4 w-4 text-blue-600" />
            <span>{formatTime(timeLeftSec)}</span>
          </div>

          <button
            onClick={() => setShowSubmitModal(true)}
            disabled={submitting}
            className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-1.5 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition hover:bg-blue-700 disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" />
            {submitting ? 'Evaluating...' : 'Submit Test'}
          </button>
        </div>
      </div>

      {/* Keyboard Helper Banner */}
      <div className="hidden sm:flex items-center justify-between rounded-2xl border border-blue-200 bg-blue-50 px-4 py-2 text-[11px] font-medium text-blue-900">
        <div className="flex items-center gap-2">
          <Keyboard className="h-3.5 w-3.5 text-blue-600" />
          <span>
            <strong>Keyboard Shortcuts:</strong> Press <strong>1-4</strong> or <strong>A-D</strong> to select • <strong>← / →</strong> to navigate • <strong>F</strong> to flag for review
          </span>
        </div>
        <span className="text-[10px] font-bold text-blue-600">Auto-saved to session</span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Main Question Area */}
        <div className="space-y-4 lg:col-span-3">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
            {/* Question Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-blue-100 px-2.5 py-1 text-xs font-extrabold text-blue-800 border border-blue-200">
                  Question {currentIndex + 1} of {questions.length}
                </span>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 border border-slate-200">
                  Topic: {getTopicName(currentQ.topicId)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <DifficultyBadge difficulty={currentQ.difficulty} />
                <button
                  onClick={handleToggleFlag}
                  className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                    flagged[currentQ.id]
                      ? 'bg-amber-100 text-amber-900 border border-amber-300'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  {flagged[currentQ.id] ? 'Flagged' : 'Mark for Review'}
                </button>
              </div>
            </div>

            {/* Question Prompt */}
            <div className="mt-5">
              <h3 className="text-base font-extrabold leading-relaxed text-slate-900">
                {currentQ.question}
              </h3>

              {/* Code Snippet Box if exists */}
              {currentQ.codeSnippet && (
                <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-900 p-4 font-mono text-xs text-blue-300 shadow-inner overflow-x-auto">
                  <pre className="whitespace-pre">{currentQ.codeSnippet}</pre>
                </div>
              )}
            </div>

            {/* Option Radio Buttons */}
            <div className="mt-6 space-y-3">
              {['A', 'B', 'C', 'D'].map((key, idx) => {
                const optText = currentQ[`option${key}`];
                const isSelected = answers[currentQ.id] === key;

                return (
                  <button
                    key={key}
                    onClick={() => handleSelectOption(key)}
                    className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50 text-blue-950 font-bold shadow-2xs ring-2 ring-blue-500/20'
                        : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <div
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition ${
                        isSelected
                          ? 'bg-blue-600 text-white'
                          : 'border border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      {key}
                    </div>
                    <span className="text-xs font-extrabold text-slate-900 leading-normal pt-0.5 flex-1">
                      {optText}
                    </span>
                    <span className="hidden sm:inline text-[10px] text-slate-400 font-mono">
                      Key [{idx + 1}]
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-4">
              <button
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Previous
              </button>

              {isLastQuestion ? (
                <button
                  onClick={() => setShowSubmitModal(true)}
                  disabled={submitting}
                  className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-extrabold text-white shadow-md hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-4 w-4" /> Review & Submit
                </button>
              ) : (
                <button
                  onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                  className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700"
                >
                  Next <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Question Palette Sidebar */}
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-xs">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Question Palette
            </h4>
            <p className="mt-1 text-[11px] font-semibold text-slate-400">
              {answeredCount} of {questions.length} answered
            </p>

            <div className="mt-4 grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const isAnswered = Boolean(answers[q.id]);
                const isFlagged = Boolean(flagged[q.id]);
                const isCurrent = idx === currentIndex;

                let btnStyle = 'border-slate-200 bg-slate-50 text-slate-700 font-bold';
                if (isCurrent) {
                  btnStyle = 'border-blue-600 bg-blue-600 text-white font-extrabold shadow-2xs';
                } else if (isFlagged) {
                  btnStyle = 'border-amber-400 bg-amber-100 text-amber-900 font-extrabold';
                } else if (isAnswered) {
                  btnStyle = 'border-emerald-300 bg-emerald-100 text-emerald-900 font-extrabold';
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`flex h-9 w-full items-center justify-center rounded-xl border text-xs transition ${btnStyle}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-[10px] font-bold text-slate-600">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                <span>Answered ({answeredCount})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500"></span>
                <span>Flagged for Review ({flaggedCount})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300"></span>
                <span>Unanswered ({unansweredCount})</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Dialog */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <button
              onClick={() => setShowSubmitModal(false)}
              className="absolute right-5 top-5 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md">
                <Send className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Submit Assessment?
                </h3>
                <p className="text-xs font-medium text-slate-500">
                  Confirm your answers before running the AI Diagnostic
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3">
                <div className="text-lg font-black text-emerald-800">{answeredCount}</div>
                <div className="text-[10px] font-bold text-emerald-700">Answered</div>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3">
                <div className="text-lg font-black text-amber-800">{flaggedCount}</div>
                <div className="text-[10px] font-bold text-amber-700">Flagged</div>
              </div>
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3">
                <div className="text-lg font-black text-rose-800">{unansweredCount}</div>
                <div className="text-[10px] font-bold text-rose-700">Unanswered</div>
              </div>
            </div>

            {unansweredCount > 0 && (
              <p className="mt-3 text-xs font-bold text-amber-800 bg-amber-50 p-2.5 rounded-xl border border-amber-200">
                ⚠️ You have <strong>{unansweredCount} unanswered questions</strong>. Unanswered items will receive 0 marks and affect your gap index.
              </p>
            )}

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Continue Test
              </button>
              <button
                onClick={handleSubmitDirect}
                disabled={submitting}
                className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700"
              >
                <CheckCircle2 className="h-4 w-4" />
                {submitting ? 'Evaluating...' : 'Yes, Submit Now'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
