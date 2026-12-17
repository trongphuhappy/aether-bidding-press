import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Highlighter,
  X,
  ArrowLeft,
  ArrowRight,
  Scale,
  ArrowUpRight,
} from 'lucide-react';
import type { Book, Chapter } from '@domain/entities/Book';

interface SpreadReaderModalProps {
  book: Book;
  initialChapterIndex?: number;
  completedChapterIds: string[];
  onToggleChapterComplete: (chapterId: string) => void;
  onClose: () => void;
  showDetailLink?: boolean;
}

type HighlightPalette = 'none' | 'yellow' | 'pink';

interface FlipState {
  direction: 'next' | 'prev';
  fromIndex: number;
  toIndex: number;
}

const FLIP_DURATION_MS = 680;

interface SpreadPageProps {
  book: Book;
  chapter: Chapter;
  chapterIdx: number;
  highlightClass: string;
  isCompleted?: boolean;
  onToggleChapterComplete?: (chapterId: string) => void;
  isLeaf?: boolean;
}

const LeftSpreadPage: React.FC<SpreadPageProps> = ({
  book,
  chapter,
  chapterIdx,
  highlightClass,
  isLeaf = false,
}) => (
  <div
    className={`spread-page-left sp-thin-scroll p-6 sm:p-8 lg:p-10 flex flex-col justify-between h-full ${
      isLeaf ? 'overflow-hidden' : 'overflow-y-auto max-h-[38vh] lg:max-h-none'
    }`}
  >
    <div>
      {/* Running book header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#1C1B19]/35 font-tech text-[10px] tracking-[0.12em] uppercase text-[#1C1B19]/75">
        <span>
          ĐẤU THẦU PRESS · {book.volumeNumber}
        </span>
        <span>
          CHƯƠNG {chapter.number} / 0{book.chapters.length}
        </span>
      </div>

      <div className="mt-7">
        <p className="font-editorial italic text-[15px] text-[#1C1B19]/70">
          Trích từ: {book.shortTitle} — Chương {chapter.number}
        </p>
        <h2 className="font-editorial text-[30px] sm:text-[36px] leading-[1.08] font-medium mt-2">
          {chapter.title}
        </h2>
        <p className="font-body text-[14px] text-[#1C1B19]/72 mt-3 leading-relaxed">
          {chapter.subtitle}
        </p>
      </div>

      {/* Key Takeaways with toggleable Highlighter */}
      <div className="mt-7 pt-5 border-t border-dotted border-[#1C1B19]/35">
        <p className="sp-bracket text-[#1C1B19]/70 mb-3">
          [ Ý CỐT LÕI CẦN NHỚ · {chapter.readingMinutes} PHÚT ĐỌC ]
        </p>
        <ul className="space-y-3 font-body text-[13.5px] leading-[1.65]">
          {chapter.keyTakeaways.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="font-tech text-[11px] mt-0.5 text-[#1C1B19]/60">0{idx + 1}.</span>
              <span className={idx === 0 || idx === 1 ? highlightClass : ''}>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    {/* Legal citations footer on left page */}
    <div className="mt-8 pt-4 border-t border-[#1C1B19]/20 flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <Scale className="w-3.5 h-3.5 text-[#1C1B19]/65" />
        {chapter.legalCitations.map((cit) => (
          <span
            key={`${cit.code}-${cit.article}`}
            className="font-tech text-[10px] px-2 py-0.5 rounded bg-[#1C1B19]/8 text-[#1C1B19]"
          >
            {cit.code} ({cit.article})
          </span>
        ))}
      </div>
      <span className="font-tech text-[10px] text-[#1C1B19]/55">TRANG {chapterIdx * 2 + 1}</span>
    </div>
  </div>
);

const RightSpreadPage: React.FC<SpreadPageProps> = ({
  book,
  chapter,
  chapterIdx,
  isCompleted = false,
  onToggleChapterComplete,
  isLeaf = false,
}) => (
  <div
    className={`spread-page-right sp-thin-scroll p-6 sm:p-8 lg:p-10 flex flex-col justify-between h-full ${
      isLeaf ? 'overflow-hidden' : 'overflow-y-auto max-h-[38vh] lg:max-h-none'
    }`}
  >
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#1C1B19]/35 font-tech text-[10px] tracking-[0.12em] uppercase text-[#1C1B19]/75">
        <span className="truncate pr-3">{book.title}</span>
        <span className="w-5 h-5 rounded-sm bg-[#1C1B19] text-[#F8F6F0] flex items-center justify-center font-editorial italic text-xs shrink-0">
          Đ
        </span>
      </div>

      {chapter.sections.map((section, sIdx) => (
        <article key={sIdx} className="space-y-3">
          <h3 className="font-editorial text-[23px] leading-snug font-medium">{section.heading}</h3>
          <p className="font-body text-[14px] leading-[1.72] text-[#1C1B19]/90 sp-indent">
            {section.body}
          </p>
          {section.bulletPoints && (
            <ul className="space-y-2 pl-4 border-l border-[#1C1B19]/25 font-body text-[13.5px] leading-[1.65] text-[#1C1B19]/88">
              {section.bulletPoints.map((bp, bIdx) => (
                <li key={bIdx}>— {bp}</li>
              ))}
            </ul>
          )}
          {section.callout && (
            <div
              className={`p-4 rounded-[4px] border text-[13px] leading-[1.6] ${
                section.callout.tone === 'warning'
                  ? 'bg-amber-50/90 border-amber-700/35 text-amber-950'
                  : section.callout.tone === 'law'
                    ? 'bg-emerald-50/80 border-emerald-800/30 text-emerald-950'
                    : 'bg-sky-50/80 border-sky-800/30 text-sky-950'
              }`}
            >
              <p className="font-tech text-[10px] tracking-[0.1em] uppercase font-medium mb-1">
                [ {section.callout.label} ]
              </p>
              <p className="font-body">{section.callout.content}</p>
            </div>
          )}
        </article>
      ))}

      {chapter.legalDiffs && chapter.legalDiffs.length > 0 && (
        <div className="pt-4 border-t border-dotted border-[#1C1B19]/35 space-y-2">
          <p className="sp-bracket text-[#1C1B19]/70">[ ĐỐI CHIẾU CẬP NHẬT PHÁP LUẬT ]</p>
          {chapter.legalDiffs.map((diff, dIdx) => (
            <div key={dIdx} className="text-[12.5px] bg-[#1C1B19]/5 p-3.5 rounded space-y-1.5">
              <p className="font-medium">{diff.topic}</p>
              <p className="text-[#1C1B19]/70">
                <strong className="font-tech text-[10px]">TRƯỚC ĐÂY:</strong> {diff.previousRule}
              </p>
              <p className="text-emerald-950">
                <strong className="font-tech text-[10px]">HIỆN HÀNH:</strong> {diff.currentRule}
              </p>
              {diff.upcoming2027Rule && (
                <p className="text-indigo-950">
                  <strong className="font-tech text-[10px]">TỪ 01/03/2027:</strong>{' '}
                  {diff.upcoming2027Rule}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>

    <div className="mt-8 pt-4 border-t border-[#1C1B19]/20 flex items-center justify-between gap-2 pr-8">
      {!isLeaf && onToggleChapterComplete ? (
        <button
          type="button"
          onClick={() => onToggleChapterComplete(chapter.id)}
          className={`inline-flex items-center gap-1.5 font-tech text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full border transition cursor-pointer ${
            isCompleted
              ? 'bg-emerald-900 text-emerald-50 border-emerald-900'
              : 'border-[#1C1B19]/45 text-[#1C1B19] hover:bg-[#1C1B19] hover:text-white'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{isCompleted ? 'Đã hoàn thành chương' : 'Đánh dấu đã đọc xong'}</span>
        </button>
      ) : (
        <span className="font-tech text-[10px] uppercase tracking-wider opacity-50">
          {book.volumeNumber}
        </span>
      )}
      <span className="font-tech text-[10px] text-[#1C1B19]/55">TRANG {chapterIdx * 2 + 2}</span>
    </div>
  </div>
);

/**
 * Interactive 2-Page Open-Book Spread Reader with realistic 3D physical Page-Flip animation,
 * interactive dog-ear corner peel cues, hardcover binding rim, and highlighter swatches.
 */
export const SpreadReaderModal: React.FC<SpreadReaderModalProps> = ({
  book,
  initialChapterIndex = 0,
  completedChapterIds,
  onToggleChapterComplete,
  onClose,
  showDetailLink = false,
}) => {
  const [chapterIndex, setChapterIndex] = useState(initialChapterIndex);
  const [highlightMode, setHighlightMode] = useState<HighlightPalette>('yellow');
  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const [mobileAnimDir, setMobileAnimDir] = useState<'next' | 'prev' | null>(null);

  const flipTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  const turnPage = useCallback(
    (direction: 'next' | 'prev') => {
      if (flipState) return;
      const targetIndex =
        direction === 'next'
          ? Math.min(book.chapters.length - 1, chapterIndex + 1)
          : Math.max(0, chapterIndex - 1);

      if (targetIndex === chapterIndex) return;

      // Mobile view (<1024px stacked layout): immediate switch + gentle page-slide animation
      if (window.innerWidth < 1024) {
        setChapterIndex(targetIndex);
        setMobileAnimDir(direction);
        flipTimerRef.current = window.setTimeout(() => setMobileAnimDir(null), 380);
        return;
      }

      // Desktop 2-page spread: full 3D double-sided turning leaf across the center spine!
      setFlipState({
        direction,
        fromIndex: chapterIndex,
        toIndex: targetIndex,
      });

      flipTimerRef.current = window.setTimeout(() => {
        setChapterIndex(targetIndex);
        setFlipState(null);
      }, FLIP_DURATION_MS);
    },
    [book.chapters.length, chapterIndex, flipState],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') turnPage('next');
      if (e.key === 'ArrowLeft') turnPage('prev');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, turnPage]);

  const highlightClass =
    highlightMode === 'yellow'
      ? 'highlight-yellow'
      : highlightMode === 'pink'
        ? 'highlight-pink'
        : '';

  // Static left & right chapters underneath the turning 3D leaf
  const staticLeftIndex = flipState?.direction === 'prev' ? flipState.toIndex : chapterIndex;
  const staticRightIndex = flipState?.direction === 'next' ? flipState.toIndex : chapterIndex;

  const staticLeftChapter = book.chapters[staticLeftIndex] ?? book.chapters[0];
  const staticRightChapter = book.chapters[staticRightIndex] ?? book.chapters[0];

  const activeDisplayIndex = flipState ? flipState.toIndex : chapterIndex;
  const canGoPrev = activeDisplayIndex > 0 && !flipState;
  const canGoNext = activeDisplayIndex < book.chapters.length - 1 && !flipState;

  // Dynamic stacked page thickness on far-left & far-right edges of the open book
  const leftStackPx = 3 + activeDisplayIndex * 3;
  const rightStackPx = 3 + (book.chapters.length - 1 - activeDisplayIndex) * 3;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-3 sm:p-6 bg-[#141311]/78 backdrop-blur-md spread-stage"
      role="dialog"
      aria-modal="true"
      aria-label={`Đọc sách ${book.title}`}
    >
      {/* Hardcover Outer Binding Board Rim (in the book's own jacket color!) */}
      <div
        className={`spread-book-frame relative w-full max-w-5xl rounded-[10px] p-[6px] sm:p-[8px] shadow-[0_36px_95px_rgba(0,0,0,0.62)] ${
          mobileAnimDir === 'next'
            ? 'mobile-page-turn-next'
            : mobileAnimDir === 'prev'
              ? 'mobile-page-turn-prev'
              : ''
        }`}
        style={{
          backgroundColor: book.theme.spineBg,
          boxShadow:
            '0 36px 95px rgba(0,0,0,0.62), inset 0 1px 1px rgba(255,255,255,0.22), inset 0 -2px 4px rgba(0,0,0,0.45)',
        }}
      >
        {/* Inner Open Paper Book with Left & Right Page-Stack Thickness */}
        <div className="relative flex w-full rounded-[5px] bg-[#F6F3EC] text-[#1C1B19]">
          {/* Left Page-Block Edge Stack */}
          <div
            className="hidden lg:block shrink-0 spread-edge-stack rounded-l-[5px] border-r border-[#1C1B19]/15 transition-all duration-500"
            style={{ width: `${leftStackPx}px` }}
          />

          {/* 2-Page Spread + 3D Turning Leaf Container (perspective directly on parent so 3D arc never clips!) */}
          <div
            className="relative flex-1 grid grid-cols-1 lg:grid-cols-2 lg:h-[min(74vh,620px)]"
            style={{ perspective: '2400px', transformStyle: 'preserve-3d' }}
          >
            {/* STATIC LEFT PAGE */}
            <div
              key={`static-left-${staticLeftIndex}`}
              className="relative h-full min-h-0 overflow-hidden border-b lg:border-b-0 lg:border-r border-[#1C1B19]/15"
            >
              <LeftSpreadPage
                book={book}
                chapter={staticLeftChapter}
                chapterIdx={staticLeftIndex}
                highlightClass={highlightClass}
              />

              {/* Subtle shadow cast onto left page as leaf flips over */}
              {flipState?.direction === 'prev' && (
                <div
                  className="hidden lg:block absolute inset-0 pointer-events-none page-leaf-sheen-prev"
                  style={{
                    background:
                      'linear-gradient(270deg, rgba(20,18,14,0.26) 0%, transparent 55%)',
                  }}
                />
              )}

              {/* Interactive Bottom-Left Corner Peel to Turn Previous */}
              {canGoPrev && (
                <button
                  type="button"
                  onClick={() => turnPage('prev')}
                  title="Lật về chương trước (←)"
                  aria-label="Lật về chương trước"
                  className="hidden lg:block page-corner-peel-left bg-transparent border-0"
                />
              )}
            </div>

            {/* STATIC RIGHT PAGE */}
            <div
              key={`static-right-${staticRightIndex}`}
              className="relative h-full min-h-0 overflow-hidden"
            >
              <RightSpreadPage
                book={book}
                chapter={staticRightChapter}
                chapterIdx={staticRightIndex}
                highlightClass={highlightClass}
                isCompleted={completedChapterIds.includes(staticRightChapter.id)}
                onToggleChapterComplete={onToggleChapterComplete}
              />

              {/* Subtle shadow cast onto right page as leaf lifts off */}
              {flipState?.direction === 'next' && (
                <div
                  className="hidden lg:block absolute inset-0 pointer-events-none page-leaf-sheen-next"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(20,18,14,0.28) 0%, transparent 55%)',
                  }}
                />
              )}

              {/* Interactive Bottom-Right Corner Peel to Turn Next */}
              {canGoNext && (
                <button
                  type="button"
                  onClick={() => turnPage('next')}
                  title="Lật sang chương tiếp theo (→)"
                  aria-label="Lật sang chương tiếp theo"
                  className="hidden lg:block page-corner-peel-right bg-transparent border-0"
                />
              )}
            </div>

            {/* Center Spine Gutter Crease Accent */}
            <div
              className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[10px] pointer-events-none z-20"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(20,18,14,0.16) 46%, rgba(20,18,14,0.26) 50%, rgba(20,18,14,0.14) 54%, transparent 100%)',
              }}
            />

            {/* =====================================================
                3D DOUBLE-SIDED TURNING PAGE LEAF (Desktop Spread)
                ===================================================== */}
            {flipState && (
              <div
                key={`${flipState.direction}-${flipState.fromIndex}-${flipState.toIndex}`}
                className={`hidden lg:block page-leaf ${
                  flipState.direction === 'next' ? 'page-leaf-next' : 'page-leaf-prev'
                }`}
              >
                {flipState.direction === 'next' ? (
                  <>
                    {/* Front side of turning page: current RIGHT page */}
                    <div className="page-leaf-face page-leaf-front">
                      <RightSpreadPage
                        book={book}
                        chapter={book.chapters[flipState.fromIndex]}
                        chapterIdx={flipState.fromIndex}
                        highlightClass={highlightClass}
                        isLeaf
                      />
                      <div
                        className="absolute inset-0 pointer-events-none page-leaf-sheen-next"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(255,255,255,0.25) 0%, rgba(20,18,14,0.18) 65%, rgba(20,18,14,0.34) 100%)',
                        }}
                      />
                    </div>
                    {/* Back side of turning page: next LEFT page */}
                    <div className="page-leaf-face page-leaf-back-next">
                      <LeftSpreadPage
                        book={book}
                        chapter={book.chapters[flipState.toIndex]}
                        chapterIdx={flipState.toIndex}
                        highlightClass={highlightClass}
                        isLeaf
                      />
                      <div
                        className="absolute inset-0 pointer-events-none page-leaf-sheen-next"
                        style={{
                          background:
                            'linear-gradient(270deg, rgba(255,255,255,0.28) 0%, rgba(20,18,14,0.12) 70%, rgba(20,18,14,0.24) 100%)',
                        }}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    {/* Front side of turning page: current LEFT page */}
                    <div className="page-leaf-face page-leaf-front">
                      <LeftSpreadPage
                        book={book}
                        chapter={book.chapters[flipState.fromIndex]}
                        chapterIdx={flipState.fromIndex}
                        highlightClass={highlightClass}
                        isLeaf
                      />
                      <div
                        className="absolute inset-0 pointer-events-none page-leaf-sheen-prev"
                        style={{
                          background:
                            'linear-gradient(270deg, rgba(255,255,255,0.25) 0%, rgba(20,18,14,0.18) 65%, rgba(20,18,14,0.34) 100%)',
                        }}
                      />
                    </div>
                    {/* Back side of turning page: previous RIGHT page */}
                    <div className="page-leaf-face page-leaf-back-prev">
                      <RightSpreadPage
                        book={book}
                        chapter={book.chapters[flipState.toIndex]}
                        chapterIdx={flipState.toIndex}
                        highlightClass={highlightClass}
                        isLeaf
                      />
                      <div
                        className="absolute inset-0 pointer-events-none page-leaf-sheen-prev"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(255,255,255,0.28) 0%, rgba(20,18,14,0.12) 70%, rgba(20,18,14,0.24) 100%)',
                        }}
                      />
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Right Page-Block Edge Stack */}
          <div
            className="hidden lg:block shrink-0 spread-edge-stack rounded-r-[5px] border-l border-[#1C1B19]/15 transition-all duration-500"
            style={{ width: `${rightStackPx}px` }}
          />
        </div>
      </div>

      {/* Floating Bottom Stripe Press Reader Toolbar ([ ← ] 1/3 [ → ] | Highlighter Swatches | [ X ]) */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-4 py-2 rounded-[6px] bg-[#F5F2EA] text-[#1C1B19] shadow-xl border border-[#1C1B19]/20 font-tech text-[12px]">
        <button
          type="button"
          disabled={!canGoPrev}
          onClick={() => turnPage('prev')}
          className="inline-flex items-center gap-1 px-2 py-1 rounded hover:bg-black/8 disabled:opacity-35 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>[ ← ]</span>
        </button>

        <span className="px-2 text-[11px] tracking-wider">
          CHƯƠNG {activeDisplayIndex + 1} / {book.chapters.length}
        </span>

        <button
          type="button"
          disabled={!canGoNext}
          onClick={() => turnPage('next')}
          className="inline-flex items-center gap-1 px-2 py-1 rounded hover:bg-black/8 disabled:opacity-35 cursor-pointer"
        >
          <span>[ → ]</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <span className="hidden md:inline text-[10px] opacity-55">
          (nhấp góc trang hoặc ← / → để lật)
        </span>

        <span className="h-4 w-[1px] bg-[#1C1B19]/25 mx-1" />

        {/* Highlighter Swatches (Pink / Yellow / Off) */}
        <div className="inline-flex items-center gap-1.5" title="Bút dạ quang đánh dấu ý trọng tâm">
          <Highlighter className="w-3.5 h-3.5 opacity-65" />
          <button
            type="button"
            onClick={() => setHighlightMode(highlightMode === 'pink' ? 'none' : 'pink')}
            aria-label="Highlight hồng"
            className={`w-4 h-4 rounded-[2px] bg-[#F89DC7] border cursor-pointer ${
              highlightMode === 'pink'
                ? 'border-[#1C1B19] ring-1 ring-[#1C1B19]'
                : 'border-[#1C1B19]/35'
            }`}
          />
          <button
            type="button"
            onClick={() => setHighlightMode(highlightMode === 'yellow' ? 'none' : 'yellow')}
            aria-label="Highlight vàng"
            className={`w-4 h-4 rounded-[2px] bg-[#FDE463] border cursor-pointer ${
              highlightMode === 'yellow'
                ? 'border-[#1C1B19] ring-1 ring-[#1C1B19]'
                : 'border-[#1C1B19]/35'
            }`}
          />
        </div>

        {showDetailLink && (
          <>
            <span className="h-4 w-[1px] bg-[#1C1B19]/25 mx-1" />
            <Link
              to={`/book/${book.slug}`}
              onClick={onClose}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#1C1B19] text-[#F5F2EA] hover:opacity-85 transition text-[11px]"
            >
              <span>Ví dụ &amp; Bài tập</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </>
        )}

        <span className="h-4 w-[1px] bg-[#1C1B19]/25 mx-1" />

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1 px-2 py-1 rounded hover:bg-black/8 cursor-pointer"
        >
          <span>[ X ]</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
