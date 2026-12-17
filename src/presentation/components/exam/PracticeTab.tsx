import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flame,
  Lightbulb,
  RotateCcw,
  Scale,
  Shuffle,
  Sparkles,
  Star,
  XCircle,
} from 'lucide-react';
import type {
  ExamBankProgress,
  ExamBankQuestion,
  ExamSpecialFilter,
  ExamTopic,
  OptionLetter,
  ShuffledOption,
} from '@domain/entities/ExamBank';
import {
  EXAM_CLUSTERS,
  buildQuestionOptions,
  filterExamQuestions,
  shuffleItems,
} from '@domain/services/examBankService';
import { KeywordHighlight } from './KeywordHighlight';

interface PracticeTabProps {
  questions: ExamBankQuestion[];
  topics: ExamTopic[];
  topicsMap: Record<string, ExamTopic>;
  progress: ExamBankProgress;
  initialTopicId?: string;
  initialSpecial?: ExamSpecialFilter;
  onToggleMastered: (id: number) => void;
  onToggleBookmarked: (id: number) => void;
  onRecordAnswerOutcome: (id: number, isCorrect: boolean) => void;
  onInspectWithQuanSu: (question: ExamBankQuestion) => void;
  onActiveQuestionChange?: (question: ExamBankQuestion | null) => void;
}

export const PracticeTab: React.FC<PracticeTabProps> = ({
  questions,
  topics,
  topicsMap,
  progress,
  initialTopicId = 'ALL',
  initialSpecial = 'ALL',
  onToggleMastered,
  onToggleBookmarked,
  onRecordAnswerOutcome,
  onInspectWithQuanSu,
  onActiveQuestionChange,
}) => {
  const [topicId, setTopicId] = useState(initialTopicId);
  const [cluster, setCluster] = useState('ALL');
  const [special, setSpecial] = useState<ExamSpecialFilter>(initialSpecial);
  const [shuffleQ, setShuffleQ] = useState(false);
  const [shuffleOpt, setShuffleOpt] = useState(false);
  const [sessionSeed, setSessionSeed] = useState(0);

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, OptionLetter>>({});

  useEffect(() => {
    setTopicId(initialTopicId);
    setSpecial(initialSpecial);
    setIndex(0);
    setAnswers({});
  }, [initialTopicId, initialSpecial]);

  // Freeze filter list per session seed so answering a WRONG question doesn't yank it away mid-review
  const list = useMemo(() => {
    const base = filterExamQuestions(questions, progress, { topicId, cluster, special });
    return shuffleQ ? shuffleItems(base) : base;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions, topicId, cluster, special, shuffleQ, sessionSeed]);

  const optionMaps = useMemo(() => {
    const maps: Record<number, ShuffledOption[]> = {};
    for (const q of list) {
      maps[q.id] = buildQuestionOptions(q, shuffleOpt);
    }
    return maps;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list, shuffleOpt, sessionSeed]);

  const safeIndex = list.length > 0 ? Math.min(index, list.length - 1) : 0;
  const current = list[safeIndex] ?? null;

  useEffect(() => {
    onActiveQuestionChange?.(current);
  }, [current, onActiveQuestionChange]);

  const selectOption = useCallback(
    (q: ExamBankQuestion, chosenOrigLetter: OptionLetter) => {
      if (answers[q.id]) return;
      setAnswers((prev) => ({ ...prev, [q.id]: chosenOrigLetter }));
      onRecordAnswerOutcome(q.id, chosenOrigLetter === q.answer);
    },
    [answers, onRecordAnswerOutcome],
  );

  // Keyboard shortcuts: A/B/C/D or 1/2/3/4, Enter/ArrowRight next, ArrowLeft prev
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (!current) return;

      const optList = optionMaps[current.id] ?? [];
      const keyMap: Record<string, number> = {
        a: 0,
        '1': 0,
        b: 1,
        '2': 1,
        c: 2,
        '3': 2,
        d: 3,
        '4': 3,
      };
      const k = e.key.toLowerCase();
      if (k in keyMap && optList[keyMap[k]]) {
        e.preventDefault();
        selectOption(current, optList[keyMap[k]].origLetter);
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        setIndex((i) => Math.min(list.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [current, list.length, optionMaps, selectOption]);

  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const q of list) {
      const chosen = answers[q.id];
      if (!chosen) continue;
      if (chosen === q.answer) correct += 1;
      else wrong += 1;
    }
    return { correct, wrong };
  }, [answers, list]);

  const handleResetSession = () => {
    setAnswers({});
    setIndex(0);
    setSessionSeed((s) => s + 1);
  };

  const chosen = current ? answers[current.id] : undefined;
  const isAnswered = Boolean(chosen);
  const isCorrect = current && chosen === current.answer;
  const isMastered = current ? progress.masteredIds.includes(current.id) : false;
  const isBookmarked = current ? progress.bookmarkedIds.includes(current.id) : false;

  return (
    <div className="space-y-6">
      {/* Top Filter & Session Score Controls */}
      <div className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-4 sm:p-5 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <select
            value={topicId}
            onChange={(e) => {
              setTopicId(e.target.value);
              setIndex(0);
              setAnswers({});
            }}
            className="px-3 py-2 rounded-[6px] border border-[var(--sp-border-strong)] bg-[var(--sp-bg)] text-[var(--sp-fg)] font-body text-[13px]"
          >
            <option value="ALL">Tất cả 10 chủ đề ({questions.length} câu)</option>
            {topics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>

          <select
            value={cluster}
            onChange={(e) => {
              setCluster(e.target.value);
              setIndex(0);
              setAnswers({});
            }}
            className="px-3 py-2 rounded-[6px] border border-[var(--sp-border-strong)] bg-[var(--sp-bg)] text-[var(--sp-fg)] font-body text-[13px]"
          >
            {EXAM_CLUSTERS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          <select
            value={special}
            onChange={(e) => {
              setSpecial(e.target.value as ExamSpecialFilter);
              setIndex(0);
              setAnswers({});
            }}
            className="px-3 py-2 rounded-[6px] border border-[var(--sp-border-strong)] bg-[var(--sp-bg)] text-[var(--sp-fg)] font-body text-[13px]"
          >
            <option value="ALL">Tất cả câu hỏi</option>
            <option value="TRAP">72 Câu bẫy dễ sai nhất</option>
            <option value="WRONG">Câu đang làm sai</option>
            <option value="UNMASTERED">Câu chưa thuộc</option>
            <option value="BOOKMARKED">Câu đã lưu sao</option>
            <option value="TRAP_ALL_16">16 Câu BẪY Tất cả đúng</option>
            <option value="TRAP_TWO_30">30 Câu BẪY Hai ý đúng</option>
            <option value="ALL_CORRECT_18">18 Câu Tất cả đúng</option>
            <option value="TWO_CORRECT_20">20 Câu Hai ý đúng</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-dotted border-[var(--sp-border)]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShuffleQ((v) => !v);
                setIndex(0);
                setSessionSeed((s) => s + 1);
              }}
              className={`sp-pill text-[11px] ${shuffleQ ? 'sp-pill-primary' : ''}`}
            >
              <Shuffle className="w-3 h-3" />
              <span>Xáo trộn câu</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShuffleOpt((v) => !v);
                setSessionSeed((s) => s + 1);
              }}
              className={`sp-pill text-[11px] ${shuffleOpt ? 'sp-pill-primary' : ''}`}
            >
              <span>Xáo trộn đáp án</span>
            </button>
            <button type="button" onClick={handleResetSession} className="sp-pill text-[11px]">
              <RotateCcw className="w-3 h-3" />
              <span>Làm mới</span>
            </button>
          </div>

          <div className="flex items-center gap-3 font-tech text-[11px] uppercase">
            <span className="text-emerald-700 dark:text-emerald-300 font-semibold">
              ĐÚNG: {stats.correct}
            </span>
            <span className="opacity-35">|</span>
            <span className="text-rose-700 dark:text-rose-300 font-semibold">
              SAI: {stats.wrong}
            </span>
            <span className="opacity-35">|</span>
            <span>
              {list.length ? safeIndex + 1 : 0}/{list.length}
            </span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Split: Active Question (Left 8) + 1–340 Navigator Grid (Right 4) */}
      {!current ? (
        <div className="p-12 text-center rounded-[8px] border border-dotted border-[var(--sp-border-strong)] font-body opacity-80">
          Không có câu hỏi nào trong bộ lọc này (ví dụ: bạn chưa có câu sai nào). Hãy chọn “Tất cả
          câu hỏi” hoặc “72 Câu bẫy” để luyện ngay!
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Active Question Card */}
          <div className="lg:col-span-8 rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--sp-border)]">
              <div className="flex flex-wrap items-center gap-2 font-tech text-[10.5px] uppercase">
                <span className="px-2.5 py-0.5 rounded bg-[var(--sp-fg)] text-[var(--sp-bg)] font-semibold">
                  CÂU #{current.id}
                </span>
                {topicsMap[current.topicId] && (
                  <span className="px-2 py-0.5 rounded border border-[var(--sp-border)]">
                    {topicsMap[current.topicId].shortName}
                  </span>
                )}
                {current.isTrap && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-700 text-white text-[9.5px]">
                    <Flame className="w-3 h-3" />
                    <span>BẪY</span>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onInspectWithQuanSu(current)}
                  className="font-tech text-[10px] uppercase px-2.5 py-1 rounded-full border border-[var(--sp-border-strong)] hover:bg-[var(--sp-fg)] hover:text-[var(--sp-bg)] transition cursor-pointer inline-flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Quân Sư soi</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleMastered(current.id)}
                  className={`font-tech text-[10px] uppercase px-2.5 py-1 rounded-full border transition cursor-pointer inline-flex items-center gap-1 ${
                    isMastered
                      ? 'bg-emerald-800 text-white border-emerald-800'
                      : 'border-[var(--sp-border)]'
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{isMastered ? 'Đã thuộc' : 'Thuộc'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleBookmarked(current.id)}
                  aria-label="Lưu sao"
                  className={`p-1.5 rounded-full border transition cursor-pointer ${
                    isBookmarked
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'border-[var(--sp-border)] opacity-75'
                  }`}
                >
                  <Star className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {current.legalNote && (
              <p className="inline-flex items-center gap-1.5 font-tech text-[11px] opacity-75">
                <Scale className="w-3.5 h-3.5 shrink-0" />
                <span>{current.legalNote}</span>
              </p>
            )}

            <h3 className="font-body text-[16.5px] font-medium leading-[1.62]">
              <KeywordHighlight
                text={current.question}
                keyword={current.questionKeyword}
                tone="question"
              />
            </h3>

            {/* 4 Interactive Options */}
            <div className="space-y-2.5">
              {(optionMaps[current.id] ?? []).map((opt) => {
                const isPicked = chosen === opt.origLetter;
                const isRightOpt = opt.origLetter === current.answer;

                let style =
                  'border-[var(--sp-border-strong)] hover:bg-black/5 dark:hover:bg-white/8';
                if (isAnswered && isRightOpt) {
                  style =
                    'border-emerald-700 bg-emerald-500/15 font-medium';
                } else if (isAnswered && isPicked && !isRightOpt) {
                  style = 'border-rose-700 bg-rose-500/15';
                }

                return (
                  <button
                    key={opt.displayLetter}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => selectOption(current, opt.origLetter)}
                    className={`w-full text-left p-4 rounded-[6px] border transition flex items-start gap-3 font-body text-[14px] leading-[1.58] ${style} ${
                      isAnswered ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span
                      className={`font-tech text-[11px] font-semibold px-2 py-0.5 rounded shrink-0 mt-0.5 ${
                        isAnswered && isRightOpt
                          ? 'bg-emerald-800 text-white'
                          : isAnswered && isPicked
                            ? 'bg-rose-700 text-white'
                            : 'bg-black/8 dark:bg-white/12'
                      }`}
                    >
                      {opt.displayLetter}
                    </span>
                    <span>
                      <KeywordHighlight
                        text={opt.text}
                        keyword={isAnswered && isRightOpt ? current.answerKeyword : undefined}
                        enabled={isAnswered && isRightOpt}
                        tone="answer"
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback & Explanation */}
            {isAnswered && (
              <div className="space-y-3 pt-2">
                <div
                  className={`p-3.5 rounded-[6px] border font-tech text-[12px] uppercase flex items-center gap-2 font-semibold ${
                    isCorrect
                      ? 'border-emerald-700/50 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200'
                      : 'border-rose-700/50 bg-rose-500/15 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>CHÍNH XÁC! BẠN ĐÃ CHỌN ĐÚNG ĐÁP ÁN.</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" />
                      <span>
                        CHƯA CHÍNH XÁC — ĐÁP ÁN ĐÚNG LÀ [{current.answer}] (ĐÃ LƯU VÀO CÂU HAY SAI)
                      </span>
                    </>
                  )}
                </div>

                {current.tip && (
                  <div className="p-4 rounded-[6px] border border-amber-700/35 bg-amber-500/10 space-y-1">
                    <p className="font-tech text-[10.5px] uppercase tracking-wider font-semibold flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>MẸO NHỚ NHANH 3 GIÂY</span>
                    </p>
                    <p className="font-body text-[13.5px] leading-[1.6]">{current.tip}</p>
                  </div>
                )}

                {current.explanation && (
                  <div className="p-4 rounded-[6px] border border-[var(--sp-border)] bg-black/4 dark:bg-white/4 space-y-1">
                    <p className="font-tech text-[10px] uppercase tracking-wider opacity-70">
                      [ GIẢI THÍCH PHÁP LÝ CHI TIẾT ]
                    </p>
                    <p className="font-body text-[13.5px] leading-[1.65] opacity-90">
                      {current.explanation}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Prev / Next Navigation */}
            <div className="pt-4 border-t border-dotted border-[var(--sp-border-strong)] flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={safeIndex <= 0}
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
                className="sp-pill text-[11px] disabled:opacity-35"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Câu trước</span>
              </button>
              <span className="hidden sm:inline font-tech text-[10px] opacity-60">
                PHÍM A/B/C/D ĐỂ CHỌN · ENTER / → CÂU KẾ
              </span>
              <button
                type="button"
                disabled={safeIndex >= list.length - 1}
                onClick={() => setIndex((i) => Math.min(list.length - 1, i + 1))}
                className="sp-pill sp-pill-primary text-[11px] disabled:opacity-35"
              >
                <span>Câu tiếp theo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Navigator Grid (1..340) */}
          <aside className="lg:col-span-4 rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between font-tech text-[11px] uppercase">
              <span>[ BẢNG CÂU HỎI LUYỆN TẬP ]</span>
              <span>
                {safeIndex + 1}/{list.length}
              </span>
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-6 gap-1.5 max-h-[380px] overflow-y-auto sp-thin-scroll pr-1">
              {list.map((q, idx) => {
                const ans = answers[q.id];
                const active = idx === safeIndex;
                let cellStyle = 'border-[var(--sp-border)] hover:border-[var(--sp-fg)]';
                if (ans === q.answer) {
                  cellStyle = 'bg-emerald-700 text-white border-emerald-700';
                } else if (ans && ans !== q.answer) {
                  cellStyle = 'bg-rose-700 text-white border-rose-700';
                }
                if (active) {
                  cellStyle += ' ring-2 ring-[var(--sp-fg)] font-bold';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setIndex(idx)}
                    title={`Câu #${q.id}`}
                    className={`h-8 rounded-[4px] border font-tech text-[11px] transition cursor-pointer ${cellStyle}`}
                  >
                    {q.id}
                  </button>
                );
              })}
            </div>

            <p className="font-body text-[11.5px] opacity-75 pt-2 border-t border-dotted border-[var(--sp-border)]">
              Mẹo phím tắt: Bấm <strong>A / B / C / D</strong> (hoặc 1–4) để chọn nhanh;{' '}
              <strong>Enter</strong> hoặc <strong>→</strong> để sang câu tiếp theo.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
};
