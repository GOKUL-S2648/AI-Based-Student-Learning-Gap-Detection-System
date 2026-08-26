import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
  Zap,
} from 'lucide-react';

export const QuickPracticeModal = ({
  isOpen,
  onClose,
  topic = 'Queue Data Structure',
}) => {
  if (!isOpen) return null;

  const sampleQuestions = {
    'Queue Data Structure': [
      {
        id: 'q1',
        question: 'In a Circular Queue implemented using a fixed-size array of size N, what is the formula to advance the rear pointer upon insertion?',
        options: [
          { key: 'A', text: 'rear = rear + 1' },
          { key: 'B', text: 'rear = (rear + 1) % N' },
          { key: 'C', text: 'rear = (rear - 1) % N' },
          { key: 'D', text: 'rear = rear * 2' },
        ],
        correct: 'B',
        explanation: 'Modulo arithmetic `(rear + 1) % N` allows the rear pointer to wrap around to index 0 when it reaches the end of the array buffer.',
      },
      {
        id: 'q2',
        question: 'Which condition uniquely identifies that a Circular Queue of size N is FULL (when one slot is reserved to distinguish from empty)?',
        options: [
          { key: 'A', text: 'front == rear' },
          { key: 'B', text: '(rear + 1) % N == front' },
          { key: 'C', text: 'rear == N - 1' },
          { key: 'D', text: 'front == 0' },
        ],
        correct: 'B',
        explanation: 'When advancing rear by 1 lands on front `(rear + 1) % N == front`, the buffer is full.',
      },
    ],
    default: [
      {
        id: 'qd1',
        question: 'What is the time complexity of enqueuing an item into a Circular Queue with array representation?',
        options: [
          { key: 'A', text: 'O(1) Constant Time' },
          { key: 'B', text: 'O(N) Linear Time' },
          { key: 'C', text: 'O(log N)' },
          { key: 'D', text: 'O(N^2)' },
        ],
        correct: 'A',
        explanation: 'Enqueuing only updates the array index using modulo math, taking O(1) time.',
      },
    ],
  };

  const practiceQuestions = sampleQuestions[topic] || sampleQuestions.default;

  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = practiceQuestions[currentStep];

  const handleSelect = (key) => {
    if (isAnswered) return;
    setSelectedOption(key);
    setIsAnswered(true);

    if (key === currentQ.correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentStep < practiceQuestions.length - 1) {
      setCurrentStep((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        {!isFinished ? (
          <div>
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-white shadow-md">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-extrabold text-slate-900">
                    Quick Concept Flash Drill
                  </h3>
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 border border-amber-300">
                    {topic}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-500">
                  Question {currentStep + 1} of {practiceQuestions.length} • Low-Stakes Calibration
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-amber-500 transition-all duration-300"
                style={{ width: `${((currentStep + 1) / practiceQuestions.length) * 100}%` }}
              />
            </div>

            {/* Question Box */}
            <div className="mt-5 space-y-3">
              <h4 className="text-sm font-extrabold text-slate-900 leading-relaxed">
                {currentQ.question}
              </h4>

              {currentQ.codeSnippet && (
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 font-mono text-xs text-amber-300 overflow-x-auto">
                  <code>{currentQ.codeSnippet}</code>
                </div>
              )}
            </div>

            {/* Options */}
            <div className="mt-5 space-y-2.5">
              {currentQ.options.map((opt) => {
                const isSelected = selectedOption === opt.key;
                const isCorrect = opt.key === currentQ.correct;

                let optClass = 'border-slate-200 bg-slate-50 text-slate-800 font-semibold hover:border-slate-300';
                if (isAnswered) {
                  if (isCorrect) {
                    optClass = 'border-emerald-500 bg-emerald-100 text-emerald-900 font-extrabold';
                  } else if (isSelected && !isCorrect) {
                    optClass = 'border-rose-500 bg-rose-100 text-rose-900 font-extrabold';
                  }
                }

                return (
                  <button
                    key={opt.key}
                    onClick={() => handleSelect(opt.key)}
                    disabled={isAnswered}
                    className={`flex w-full items-center justify-between rounded-xl border p-3 text-left text-xs transition ${optClass}`}
                  >
                    <span>
                      <strong>{opt.key}.</strong> {opt.text}
                    </span>
                    {isAnswered && isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                    {isAnswered && isSelected && !isCorrect && <XCircle className="h-4 w-4 text-rose-600 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Answer Explanation */}
            {isAnswered && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-800 font-medium">
                <div className="font-extrabold text-slate-900 flex items-center gap-1.5 mb-1">
                  <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                  Key Concept Rationale:
                </div>
                <p>{currentQ.explanation}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-6 flex justify-end">
              {isAnswered && (
                <button
                  onClick={handleNext}
                  className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700"
                >
                  {currentStep < practiceQuestions.length - 1 ? 'Next Question' : 'View Results'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Finished State */
          <div className="text-center py-4 space-y-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 mx-auto shadow-md">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Flash Drill Completed!
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-1">
                You successfully answered {score} out of {practiceQuestions.length} concept checks correctly.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-medium">
              <div className="font-extrabold text-emerald-900">
                Estimated Gap Impact:
              </div>
              <div className="mt-1 text-slate-800">
                Reinforced <strong>Queue pointers</strong> and circular buffer boundaries. Your simulated Queue Gap Index lowered by <strong>-12 pts</strong>.
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={handleRestart}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Try Again
              </button>
              <button
                onClick={onClose}
                className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
