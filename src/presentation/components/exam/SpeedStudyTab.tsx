import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Flame,
  Lightbulb,
  Scale,
  Search,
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
  EXAM_CLUSTERS,
  OPTION_LETTERS,
  QUICK_KEYWORD_TAGS,
  filterExamQuestions,
  shuffleItems,
} from '@domain/services/examBankService';
import { KeywordHighlight } from './KeywordHighlight';

interface SpeedStudyTabProps {
  questions: ExamBankQuestion[];
  topics: ExamTopic[];
  topicsMap: Record<string, ExamTopic>;
  progress: ExamBankProgress;
  initialTopicId?: string;
  initialSpecial?: ExamSpecialFilter;
  initialQuery?: string;
  onToggleMastered: (id: number) => void;
  onMarkLearning: (id: number) => void;
  onToggleBookmarked: (id: number) => void;
  onInspectWithQuanSu: (question: ExamBankQuestion) => void;
}

const PAGE_SIZE = 25;

export const SpeedStudyTab: React.FC<SpeedStudyTabProps> = ({
  questions,
  topics,
  topicsMap,
  progress,
  initialTopicId = 'ALL',
  initialSpecial = 'ALL',
  initialQuery = '',
  onToggleMastered,
  onMarkLearning,
  onToggleBookmarked,
  onInspectWithQuanSu,
}) => {
  const [topicId, setTopicId] = useState(initialTopicId);
  const [cluster, setCluster] = useState('ALL');
  const [special, setSpecial] = useState<ExamSpecialFilter>(initialSpecial);
  const [query, setQuery] = useState(initialQuery);
  const [page, setPage] = useState(1);

  const [hlKeywords, setHlKeywords] = useState(true);
  const [onlyCorrect, setOnlyCorrect] = useState(false);
  const [recallMask, setRecallMask] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({});
  const [shuffleSeed, setShuffleSeed] = useState(0);

  useEffect(() => {
    setTopicId(initialTopicId);
    setSpecial(initialSpecial);
    if (initialQuery !== undefined) setQuery(initialQuery);
    setPage(1);
  }, [initialTopicId, initialSpecial, initialQuery]);

  const filtered = useMemo(() => {
    const base = filterExamQuestions(questions, progress, {
      topicId,
      cluster,
      special,
      query,
    });
    return shuffleSeed > 0 ? shuffleItems(base) : base;
  }, [questions, progress, topicId, cluster, special, query, shuffleSeed]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const masteredSet = useMemo(() => new Set(progress.masteredIds), [progress.masteredIds]);
  const bookmarkedSet = useMemo(() => new Set(progress.bookmarkedIds), [progress.bookmarkedIds]);

  return (
    <div className="space-y-6">
      {/* Filter & Study Controls Panel */}
      <div className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-55" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Tìm từ khóa hoặc số câu (VD: 115)..."
              className="w-full pl-9 pr-3 py-2 rounded-[6px] border border-[var(--sp-border-strong)] bg-transparent font-body text-[13px] focus:outline-none"
            />
          </div>

          <select
            value={topicId}
            onChange={(e) => {
              setTopicId(e.target.value);
              setPage(1);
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
              setPage(1);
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
              setPage(1);
            }}
            className="px-3 py-2 rounded-[6px] border border-[var(--sp-border-strong)] bg-[var(--sp-bg)] text-[var(--sp-fg)] font-body text-[13px]"
          >
            <option value="ALL">Tất cả 340 câu hỏi</option>
            <option value="TRAP">72 Câu bẫy dễ sai nhất</option>
            <option value="ALL_CORRECT_18">18 Câu chọn “Tất cả đều đúng”</option>
            <option value="TWO_CORRECT_20">20 Câu chọn “Hai ý đều đúng”</option>
            <option value="COMBINED_38">38 Câu đáp án gộp đúng</option>
            <option value="TRAP_ALL_16">16 Câu BẪY “Tất cả đúng” (KHÔNG D)</option>
            <option value="TRAP_TWO_30">30 Câu BẪY “Hai ý đúng”</option>
            <option value="ALL_WRONG_3">03 Câu chọn “Đều sai”</option>
            <option value="UNMASTERED">Câu chưa thuộc</option>
            <option value="MASTERED">Câu đã thuộc lòng</option>
            <option value="WRONG">Câu từng làm sai</option>
            <option value="BOOKMARKED">Câu đã lưu sao</option>
          </select>
        </div>

        {/* 13 Quick Keyword Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-tech text-[10px] uppercase opacity-65 mr-1">TỪ KHÓA NHANH:</span>
          {QUICK_KEYWORD_TAGS.map((tag) => {
            const active = query.toLowerCase() === tag.toLowerCase();
            return (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setQuery(active ? '' : tag);
                  setPage(1);
                }}
                className={`font-tech text-[10px] px-2.5 py-1 rounded-full border transition cursor-pointer ${
                  active
                    ? 'bg-[var(--sp-fg)] text-[var(--sp-bg)] border-[var(--sp-fg)]'
                    : 'border-[var(--sp-border)] opacity-80 hover:opacity-100'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Study Toggles Bar */}
        <div className="pt-3 border-t border-dotted border-[var(--sp-border-strong)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setHlKeywords((v) => !v)}
              className={`sp-pill text-[11px] ${hlKeywords ? 'sp-pill-primary' : ''}`}
            >
              <Sparkles className="w-3 h-3" />
              <span>Tô sáng từ khóa</span>
            </button>
            <button
              type="button"
              onClick={() => setOnlyCorrect((v) => !v)}
              className={`sp-pill text-[11px] ${onlyCorrect ? 'sp-pill-primary' : ''}`}
            >
              <CheckCircle2 className="w-3 h-3" />
              <span>Chỉ hiện đáp án đúng</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRecallMask((v) => !v);
                setRevealedIds({});
              }}
              className={`sp-pill text-[11px] ${recallMask ? 'sp-pill-primary' : ''}`}
            >
              {recallMask ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
              <span>Tự nhẩm (Che đáp án)</span>
            </button>
            <button
              type="button"
              onClick={() => setShuffleSeed((s) => s + 1)}
              className="sp-pill text-[11px]"
            >
              <Shuffle className="w-3 h-3" />
              <span>Xáo trộn</span>
            </button>
          </div>

          <span className="font-tech text-[11px] uppercase opacity-75">
            HIỂN THỊ {filtered.length} CÂU · TRANG {safePage}/{totalPages}
          </span>
        </div>
      </div>

      {/* Question Cards */}
      {pageItems.length === 0 ? (
        <div className="p-10 text-center rounded-[8px] border border-dotted border-[var(--sp-border-strong)] opacity-80 font-body">
          Không có câu hỏi nào phù hợp bộ lọc hiện tại. Hãy chọn lại bộ lọc “Tất cả 340 câu hỏi”.
        </div>
      ) : (
        <div className="space-y-4">
          {pageItems.map((q) => {
            const topic = topicsMap[q.topicId];
            const isMastered = masteredSet.has(q.id);
            const isBookmarked = bookmarkedSet.has(q.id);
            const wrongCount = progress.wrongCounts[q.id] ?? 0;
            const isMasked = recallMask && !revealedIds[q.id];

            return (
              <article
                key={q.id}
                className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-5 sm:p-6 space-y-4"
              >
                {/* Top Card Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 font-tech text-[10.5px] uppercase">
                    <span className="px-2.5 py-0.5 rounded bg-[var(--sp-fg)] text-[var(--sp-bg)] font-semibold">
                      CÂU #{q.id}
                    </span>
                    {topic && (
                      <span className="px-2 py-0.5 rounded border border-[var(--sp-border)]">
                        {topic.shortName}
                      </span>
                    )}
                    {q.isTrap && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-700 text-white text-[9.5px]">
                        <Flame className="w-3 h-3" />
                        <span>BẪY</span>
                      </span>
                    )}
                    {wrongCount > 0 && (
                      <span className="px-2 py-0.5 rounded bg-amber-700 text-white text-[9.5px]">
                        SAI {wrongCount} LẦN
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onInspectWithQuanSu(q)}
                      className="font-tech text-[10px] uppercase px-2.5 py-1 rounded-full border border-[var(--sp-border-strong)] hover:bg-[var(--sp-fg)] hover:text-[var(--sp-bg)] transition cursor-pointer inline-flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Quân Sư soi</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleMastered(q.id)}
                      className={`font-tech text-[10px] uppercase px-2.5 py-1 rounded-full border transition cursor-pointer inline-flex items-center gap-1 ${
                        isMastered
                          ? 'bg-emerald-800 text-white border-emerald-800'
                          : 'border-[var(--sp-border)] hover:border-[var(--sp-fg)]'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{isMastered ? 'Đã thuộc' : 'Thuộc'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onMarkLearning(q.id)}
                      className="font-tech text-[10px] uppercase px-2.5 py-1 rounded-full border border-[var(--sp-border)] hover:border-[var(--sp-fg)] transition cursor-pointer inline-flex items-center gap-1"
                      title="Đánh dấu cần ôn thêm"
                    >
                      <Clock className="w-3 h-3" />
                      <span>Ôn</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmarked(q.id)}
                      aria-label="Lưu sao"
                      className={`p-1.5 rounded-full border transition cursor-pointer ${
                        isBookmarked
                          ? 'bg-amber-500 text-white border-amber-500'
                          : 'border-[var(--sp-border)] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <Star className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Legal Citation */}
                {q.legalNote && (
                  <p className="inline-flex items-center gap-1.5 font-tech text-[10.5px] opacity-75">
                    <Scale className="w-3 h-3 shrink-0" />
                    <span>{q.legalNote}</span>
                  </p>
                )}

                {/* Question Prompt */}
                <h3 className="font-body text-[15.5px] font-medium leading-[1.6]">
                  <KeywordHighlight
                    text={q.question}
                    keyword={q.questionKeyword}
                    enabled={hlKeywords}
                    tone="question"
                  />
                </h3>

                {/* Options or Blind Recall Mask */}
                {isMasked ? (
                  <button
                    type="button"
                    onClick={() => setRevealedIds((prev) => ({ ...prev, [q.id]: true }))}
                    className="w-full py-4 px-4 rounded-[6px] border border-dashed border-[var(--sp-border-strong)] text-center font-tech text-[11px] uppercase tracking-wider hover:bg-black/5 dark:hover:bg-white/5 transition cursor-pointer"
                  >
                    [ ĐANG CHE ĐÁP ÁN TỰ NHẨM — NHẤP ĐỂ XEM ĐÁP ÁN &amp; MẸO NHỚ ]
                  </button>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {OPTION_LETTERS.filter((letter) => !onlyCorrect || letter === q.answer).map(
                        (letter) => {
                          const isRight = letter === q.answer;
                          return (
                            <div
                              key={letter}
                              className={`p-3 rounded-[5px] border text-[13.5px] leading-[1.55] flex items-start gap-2.5 ${
                                isRight
                                  ? 'border-emerald-700 bg-emerald-500/14 font-medium sm:col-span-2'
                                  : 'border-[var(--sp-border)] opacity-75'
                              }`}
                            >
                              <span
                                className={`font-tech text-[10.5px] font-semibold px-1.5 py-0.5 rounded shrink-0 ${
                                  isRight ? 'bg-emerald-800 text-white' : 'bg-black/8 dark:bg-white/10'
                                }`}
                              >
                                {letter}
                              </span>
                              <span>
                                <KeywordHighlight
                                  text={q.options[letter]}
                                  keyword={isRight ? q.answerKeyword : undefined}
                                  enabled={hlKeywords && isRight}
                                  tone="answer"
                                />
                              </span>
                            </div>
                          );
                        },
                      )}
                    </div>

                    {q.tip && (
                      <div className="p-3.5 rounded-[5px] border border-amber-700/35 bg-amber-500/10 text-[13px] leading-[1.6] space-y-1">
                        <p className="font-tech text-[10px] uppercase tracking-wider font-semibold flex items-center gap-1.5">
                          <Lightbulb className="w-3.5 h-3.5" />
                          <span>MẸO NHỚ 3 GIÂY</span>
                        </p>
                        <p className="font-body">{q.tip}</p>
                      </div>
                    )}

                    {q.explanation && (
                      <p className="font-body text-[13px] leading-[1.65] opacity-82 border-l-2 border-[var(--sp-border-strong)] pl-3">
                        {q.explanation}
                      </p>
                    )}
                  </>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--sp-border)]">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 180, behavior: 'smooth' });
            }}
            className="sp-pill text-[11px] disabled:opacity-35"
          >
            ← Trang trước
          </button>

          <span className="font-tech text-[11px] uppercase">
            TRANG {safePage} / {totalPages} ({filtered.length} CÂU)
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 180, behavior: 'smooth' });
            }}
            className="sp-pill text-[11px] disabled:opacity-35"
          >
            Trang sau →
          </button>
        </div>
      )}
    </div>
  );
};
