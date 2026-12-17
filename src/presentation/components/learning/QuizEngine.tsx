import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, RotateCcw, Scale, XCircle } from 'lucide-react';
import type { QuizQuestion } from '@domain/entities/Book';
import type { QuizAttempt } from '@domain/entities/UserProgress';
import { buildQuizAttemptRecord, evaluateQuizAttempt } from '@domain/services/quizScoringService';

interface QuizEngineProps {
  bookId: string;
  bookTitle: string;
  questions: QuizQuestion[];
  savedAttempt?: QuizAttempt;
  onComplete: (attempt: QuizAttempt) => void;
}

const DIFFICULTY_META: Record<QuizQuestion['difficulty'], { label: string; style: string }> = {
  basic: { label: 'CƠ BẢN', style: 'border-emerald-700/40 text-emerald-800 dark:text-emerald-200' },
  intermediate: { label: 'THỰC CHIẾN', style: 'border-amber-700/40 text-amber-800 dark:text-amber-200' },
  advanced: { label: 'CHUYÊN SÂU', style: 'border-indigo-700/40 text-indigo-800 dark:text-indigo-200' },
};

export const QuizEngine: React.FC<QuizEngineProps> = ({
  bookId,
  bookTitle,
  questions,
  savedAttempt,
  onComplete,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    () => savedAttempt?.selectedAnswers ?? {},
  );
  const [submitted, setSubmitted] = useState<boolean>(Boolean(savedAttempt));

  const evaluation = useMemo(
    () => evaluateQuizAttempt(questions, selectedAnswers),
    [questions, selectedAnswers],
  );

  const answeredCount = Object.keys(selectedAnswers).length;
  const allAnswered = answeredCount === questions.length;

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const attempt = buildQuizAttemptRecord(bookId, questions, selectedAnswers);
    onComplete(attempt);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] backdrop-blur-sm overflow-hidden">
      {/* Quiz Top Bar */}
      <div className="px-5 sm:px-8 py-5 border-b border-[var(--sp-border-strong)] flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="sp-bracket opacity-75">
            [ BÀI KIỂM TRA NĂNG LỰC · {questions.length} CÂU HỎI TÌNH HUỐNG ]
          </p>
          <h3 className="font-editorial text-[28px] sm:text-[34px] leading-tight mt-1">
            Kiểm tra kiến thức — {bookTitle}
          </h3>
        </div>

        {submitted ? (
          <div className="flex items-center gap-3">
            <div
              className={`px-4 py-2 rounded-full border font-tech text-[12px] flex items-center gap-2 ${
                evaluation.passed
                  ? 'bg-emerald-900 text-emerald-100 border-emerald-800'
                  : 'bg-amber-900 text-amber-100 border-amber-800'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>
                ĐIỂM: {evaluation.score}/{evaluation.total} ({evaluation.percentage}%)
              </span>
            </div>
            <button type="button" onClick={handleReset} className="sp-pill text-[11px]">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm lại</span>
            </button>
          </div>
        ) : (
          <div className="font-tech text-[11px] uppercase tracking-wider opacity-75">
            ĐÃ CHỌN: {answeredCount} / {questions.length} CÂU
          </div>
        )}
      </div>

      {/* Summary Result Banner when Submitted */}
      {submitted && (
        <div
          className={`px-5 sm:px-8 py-4 border-b border-[var(--sp-border)] flex flex-wrap items-center justify-between gap-3 ${
            evaluation.passed ? 'bg-emerald-500/12' : 'bg-amber-500/12'
          }`}
        >
          <div>
            <p className="font-tech text-[11px] uppercase tracking-wider font-semibold">
              {evaluation.passed ? '✓ ĐẠT CHUẨN CHUYÊN ĐỀ (≥ 80%)' : '● CẦN RÀ SOÁT LẠI ĐIỀU KHOẢN'}
            </p>
            <p className="font-body text-[14px] mt-0.5">{evaluation.gradeLabel}</p>
          </div>
          <p className="font-tech text-[11px] opacity-75">
            Mỗi câu hỏi bên dưới đã mở khóa phần giải thích và trích dẫn điều khoản luật.
          </p>
        </div>
      )}

      {/* Question List (Dotted Rule Editorial Layout) */}
      <div className="divide-y divide-dotted divide-[var(--sp-border-strong)] px-5 sm:px-8">
        {questions.map((q, qIdx) => {
          const picked = selectedAnswers[q.id];
          const isCorrect = picked === q.correctIndex;
          const diff = DIFFICULTY_META[q.difficulty];

          return (
            <div key={q.id} className="py-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-tech text-[10.5px] uppercase tracking-wider">
                  <span className="font-semibold">CÂU 0{qIdx + 1}</span>
                  <span className="opacity-40">·</span>
                  <span className="opacity-75">CHƯƠNG {q.chapterNumber}</span>
                  <span className={`px-2 py-0.5 rounded-full border text-[9.5px] ${diff.style}`}>
                    {diff.label}
                  </span>
                </div>

                {submitted && (
                  <span
                    className={`inline-flex items-center gap-1 font-tech text-[11px] uppercase font-medium ${
                      isCorrect
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Chính xác</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Chưa chính xác</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              {q.scenarioContext && (
                <div className="p-3.5 rounded-[4px] border-l-2 border-[var(--sp-fg)] bg-black/5 dark:bg-white/5 font-body text-[13.5px] leading-relaxed italic">
                  <span className="font-tech not-italic text-[10px] uppercase tracking-wider mr-2 opacity-75">
                    [ TÌNH HUỐNG ]
                  </span>
                  {q.scenarioContext}
                </div>
              )}

              <p className="font-body text-[15.5px] font-medium leading-[1.55]">{q.question}</p>

              {/* 4 Answer Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const isRightOpt = q.correctIndex === oIdx;
                  const letter = ['A', 'B', 'C', 'D'][oIdx];

                  let optionStyle =
                    'border-[var(--sp-border)] hover:border-[var(--sp-fg)] bg-transparent';

                  if (!submitted && isPicked) {
                    optionStyle =
                      'border-[var(--sp-fg)] bg-[var(--sp-fg)] text-[var(--sp-bg)]';
                  } else if (submitted && isRightOpt) {
                    optionStyle =
                      'border-emerald-700 bg-emerald-600/15 text-emerald-950 dark:text-emerald-100';
                  } else if (submitted && isPicked && !isRightOpt) {
                    optionStyle =
                      'border-rose-700 bg-rose-600/15 text-rose-950 dark:text-rose-100';
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleSelect(q.id, oIdx)}
                      className={`text-left px-4 py-3 rounded-[5px] border transition flex items-start gap-3 font-body text-[13.5px] leading-[1.55] ${optionStyle} ${
                        submitted ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span className="font-tech text-[11px] font-semibold mt-0.5 shrink-0">
                        [{letter}]
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Legal Explanation (revealed after submitting) */}
              {submitted && (
                <div className="mt-3 p-4 rounded-[5px] bg-black/5 dark:bg-white/6 border border-[var(--sp-border)] space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-tech text-[10.5px] uppercase tracking-wider font-semibold">
                      [ GIẢI THÍCH PHÁP LÝ ]
                    </span>
                    <span className="inline-flex items-center gap-1 font-tech text-[10.5px] opacity-80">
                      <Scale className="w-3 h-3" />
                      <span>{q.legalCitation}</span>
                    </span>
                  </div>
                  <p className="font-body text-[13.5px] leading-[1.65] opacity-90">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Submit Action */}
      {!submitted && (
        <div className="px-5 sm:px-8 py-5 border-t border-[var(--sp-border-strong)] flex flex-wrap items-center justify-between gap-4">
          <p className="font-body text-[13px] opacity-75">
            {allAnswered
              ? 'Bạn đã hoàn thành toàn bộ câu hỏi. Nhấn nộp bài để chấm điểm và xem giải thích luật.'
              : `Hãy chọn đáp án cho ${questions.length - answeredCount} câu còn lại trước khi nộp bài.`}
          </p>
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="sp-pill sp-pill-primary disabled:opacity-40 disabled:cursor-not-allowed"
          >
            + Chấm điểm &amp; Xem giải thích +
          </button>
        </div>
      )}
    </div>
  );
};
