import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  Lightbulb,
  RotateCw,
  Scale,
  Shuffle,
  Sparkles,
  Star,
} from 'lucide-react';
import type {
  ExamBankProgress,
  ExamBankQuestion,
  ExamSpecialFilter,
  ExamTopic,
} from '@domain/entities/ExamBank';
import {
  OPTION_LETTERS,
  filterExamQuestions,
  shuffleItems,
} from '@domain/services/examBankService';
import { KeywordHighlight } from './KeywordHighlight';

interface FlashcardTabProps {
  questions: ExamBankQuestion[];
  topics: ExamTopic[];
  topicsMap: Record<string, ExamTopic>;
  progress: ExamBankProgress;
  onToggleMastered: (id: number) => void;
  onMarkLearning: (id: number) => void;
  onToggleBookmarked: (id: number) => void;
  onInspectWithQuanSu: (question: ExamBankQuestion) => void;
  onActiveQuestionChange?: (question: ExamBankQuestion | null) => void;
}

export const FlashcardTab: React.FC<FlashcardTabProps> = ({
  questions,
  topics,
  topicsMap,
  progress,
  onToggleMastered,
  onMarkLearning,
  onToggleBookmarked,
  onInspectWithQuanSu,
  onActiveQuestionChange,
}) => {
  const [topicId, setTopicId] = useState('ALL');
  const [special, setSpecial] = useState<ExamSpecialFilter>('ALL');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    const base = filterExamQuestions(questions, progress, { topicId, special });
    return shuffleSeed > 0 ? shuffleItems(base) : base;
  }, [questions, progress, topicId, special, shuffleSeed]);

  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const current = deck[safeIndex] ?? null;

  useEffect(() => {
    onActiveQuestionChange?.(current);
  }, [current, onActiveQuestionChange]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (!current) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIndex((i) => Math.min(deck.length - 1, i + 1));
        setFlipped(false);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIndex((i) => Math.max(0, i - 1));
        setFlipped(false);
      } else if (e.key === '1') {
        onMarkLearning(current.id);
        setIndex((i) => Math.min(deck.length - 1, i + 1));
        setFlipped(false);
      } else if (e.key === '2') {
        if (!progress.masteredIds.includes(current.id)) {
          onToggleMastered(current.id);
        }
        setIndex((i) => Math.min(deck.length - 1, i + 1));
        setFlipped(false);
      } else if (e.key.toLowerCase() === 's') {
        onToggleBookmarked(current.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [current, deck.length, onMarkLearning, onToggleBookmarked, onToggleMastered, progress.masteredIds]);

  const isMastered = current ? progress.masteredIds.includes(current.id) : false;
  const isBookmarked = current ? progress.bookmarkedIds.includes(current.id) : false;

  return (
    <div className="space-y-6">
      {/* Deck Controls */}
      <div className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={topicId}
            onChange={(e) => {
              setTopicId(e.target.value);
              setIndex(0);
              setFlipped(false);
            }}
            className="px-3 py-2 rounded-[6px] border border-[var(--sp-border-strong)] bg-[var(--sp-bg)] text-[var(--sp-fg)] font-body text-[13px]"
          >
            <option value="ALL">Tất cả 10 chủ đề</option>
            {topics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>

          <select
            value={special}
            onChange={(e) => {
              setSpecial(e.target.value as ExamSpecialFilter);
              setIndex(0);
              setFlipped(false);
            }}
            className="px-3 py-2 rounded-[6px] border border-[var(--sp-border-strong)] bg-[var(--sp-bg)] text-[var(--sp-fg)] font-body text-[13px]"
          >
            <option value="ALL">Tất cả 340 thẻ</option>
            <option value="TRAP">72 Thẻ câu bẫy</option>
            <option value="UNMASTERED">Thẻ chưa thuộc</option>
            <option value="WRONG">Thẻ làm sai</option>
            <option value="BOOKMARKED">Thẻ đã lưu sao</option>
            <option value="ALL_CORRECT_18">18 Thẻ Tất cả đúng</option>
            <option value="TRAP_ALL_16">16 Thẻ Bẫy Tất cả đúng</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setShuffleSeed((s) => s + 1);
              setIndex(0);
              setFlipped(false);
            }}
            className="sp-pill text-[11px]"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Xáo trộn thẻ</span>
          </button>
        </div>

        <span className="font-tech text-[11px] uppercase opacity-75">
          THẺ {deck.length ? safeIndex + 1 : 0} / {deck.length}
        </span>
      </div>

      {/* 3D Flip Card Stage */}
      {!current ? (
        <div className="p-12 text-center rounded-[8px] border border-dotted border-[var(--sp-border-strong)] font-body opacity-80">
          Không có thẻ nào trong bộ lọc này.
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="flashcard-scene">
            <div
              onClick={() => setFlipped((v) => !v)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setFlipped((v) => !v);
              }}
              className={`flashcard-inner min-h-[430px] cursor-pointer ${
                flipped ? 'is-flipped' : ''
              }`}
            >
              {/* FRONT FACE */}
              <div className="flashcard-face absolute inset-0 rounded-[8px] border border-[var(--sp-border-strong)] bg-[#F7F5EE] text-[#1C1B19] p-6 sm:p-8 shadow-lg flex flex-col justify-between overflow-y-auto sp-thin-scroll">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#1C1B19]/20">
                    <div className="flex flex-wrap items-center gap-2 font-tech text-[10.5px] uppercase">
                      <span className="px-2.5 py-0.5 rounded bg-[#1C1B19] text-[#F7F5EE] font-semibold">
                        CÂU #{current.id}
                      </span>
                      {topicsMap[current.topicId] && (
                        <span className="opacity-75">{topicsMap[current.topicId].shortName}</span>
                      )}
                      {current.isTrap && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-700 text-white text-[9.5px]">
                          <Flame className="w-3 h-3" />
                          <span>BẪY</span>
                        </span>
                      )}
                    </div>
                    <span className="font-tech text-[10px] uppercase opacity-60 inline-flex items-center gap-1">
                      <RotateCw className="w-3 h-3" />
                      <span>MẶT TRƯỚC · SPACE ĐỂ LẬT</span>
                    </span>
                  </div>

                  <h3 className="font-body text-[17px] font-medium leading-[1.6]">
                    <KeywordHighlight
                      text={current.question}
                      keyword={current.questionKeyword}
                      tone="question"
                    />
                  </h3>

                  <div className="space-y-2 pt-1">
                    {OPTION_LETTERS.map((letter) => (
                      <div
                        key={letter}
                        className="px-3.5 py-2.5 rounded-[5px] border border-[#1C1B19]/20 bg-white/75 text-[13.5px] leading-[1.5] flex items-start gap-2.5"
                      >
                        <span className="font-tech text-[11px] font-semibold opacity-75">
                          [{letter}]
                        </span>
                        <span>{current.options[letter]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="pt-4 text-center font-tech text-[10.5px] uppercase tracking-wider opacity-60">
                  Nhấp vào thẻ hoặc nhấn phím Space để lật xem Đáp án &amp; Mẹo nhớ 3 giây
                </p>
              </div>

              {/* BACK FACE */}
              <div className="flashcard-face flashcard-back absolute inset-0 rounded-[8px] border border-emerald-800/45 bg-[#F2F7F4] text-[#14261E] p-6 sm:p-8 shadow-lg flex flex-col justify-between overflow-y-auto sp-thin-scroll">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-emerald-900/20">
                    <span className="font-tech text-[12px] font-semibold uppercase px-3 py-1 rounded bg-emerald-900 text-emerald-50">
                      CÂU #{current.id} — ĐÁP ÁN: {current.answer}
                    </span>
                    <span className="font-tech text-[10px] uppercase opacity-65">
                      MẶT SAU · NHẤP ĐỂ LẬT LẠI
                    </span>
                  </div>

                  {current.legalNote && (
                    <p className="inline-flex items-center gap-1.5 font-tech text-[11px] text-emerald-900/80">
                      <Scale className="w-3.5 h-3.5 shrink-0" />
                      <span>{current.legalNote}</span>
                    </p>
                  )}

                  <div className="p-4 rounded-[6px] border border-emerald-800/35 bg-white/90 font-body text-[15px] font-medium leading-[1.6]">
                    <KeywordHighlight
                      text={current.options[current.answer]}
                      keyword={current.answerKeyword}
                      tone="answer"
                    />
                  </div>

                  {current.tip && (
                    <div className="p-4 rounded-[6px] border border-amber-700/35 bg-amber-50 space-y-1">
                      <p className="font-tech text-[10px] uppercase tracking-wider font-semibold text-amber-950 flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5" />
                        <span>MẸO GHI NHỚ SIÊU TỐC</span>
                      </p>
                      <p className="font-body text-[13.5px] leading-[1.6] text-amber-950">
                        {current.tip}
                      </p>
                    </div>
                  )}

                  {current.explanation && (
                    <p className="font-body text-[13.5px] leading-[1.65] opacity-90">
                      {current.explanation}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Action Controls Below Flashcard */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={safeIndex <= 0}
              onClick={() => {
                setIndex((i) => Math.max(0, i - 1));
                setFlipped(false);
              }}
              className="sp-pill text-[11px] disabled:opacity-35"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Thẻ trước</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onMarkLearning(current.id);
                  if (safeIndex < deck.length - 1) {
                    setIndex((i) => i + 1);
                    setFlipped(false);
                  }
                }}
                className="sp-pill text-[11px]"
              >
                <Clock className="w-3.5 h-3.5" />
                <span>[1] Cần ôn lại</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onToggleMastered(current.id);
                  if (!isMastered && safeIndex < deck.length - 1) {
                    setIndex((i) => i + 1);
                    setFlipped(false);
                  }
                }}
                className={`sp-pill text-[11px] ${isMastered ? 'sp-pill-primary' : ''}`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>[2] {isMastered ? 'Đã thuộc' : 'Đánh dấu Thuộc'}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleBookmarked(current.id)}
                className={`sp-pill text-[11px] ${isBookmarked ? 'sp-pill-primary' : ''}`}
              >
                <Star className="w-3.5 h-3.5" />
                <span>[S] {isBookmarked ? 'Đã lưu' : 'Lưu sao'}</span>
              </button>

              <button
                type="button"
                onClick={() => onInspectWithQuanSu(current)}
                className="sp-pill text-[11px]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Quân Sư soi</span>
              </button>
            </div>

            <button
              type="button"
              disabled={safeIndex >= deck.length - 1}
              onClick={() => {
                setIndex((i) => Math.min(deck.length - 1, i + 1));
                setFlipped(false);
              }}
              className="sp-pill text-[11px] disabled:opacity-35"
            >
              <span>Thẻ sau</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
