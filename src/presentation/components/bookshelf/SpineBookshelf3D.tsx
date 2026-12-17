import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import type { Book } from '@domain/entities/Book';

interface SpineBookshelf3DProps {
  books: Book[];
  quizScores: Record<string, number>;
  onOpenBookReader?: (book: Book) => void;
}

/**
 * Stripe Press-inspired 3D Spine Bookshelf showcasing all 6 procurement volumes standing side-by-side
 * with realistic clothbound spines, top page-block thickness, front board bevel, and shelf shadows.
 * Clicking a book opens the "Mở sách đọc" Spread Reader immediately.
 */
export const SpineBookshelf3D: React.FC<SpineBookshelf3DProps> = ({
  books,
  quizScores,
  onOpenBookReader,
}) => {
  const [hoveredBook, setHoveredBook] = useState<Book>(books[0]);

  return (
    <section className="w-full">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-current/35">
        <div>
          <p className="sp-bracket opacity-75">[ TOÀN BỘ TỦ SÁCH ĐẤU THẦU VIỆT NAM · 06 TẬP ]</p>
          <h2 className="font-editorial text-[36px] sm:text-[46px] leading-[1.06] font-normal mt-2">
            Mỗi chuyên đề là một ấn bản chuyên sâu
          </h2>
        </div>
        <p className="font-body text-[14px] max-w-md opacity-80 leading-relaxed">
          Di chuột qua từng gáy sách để xem nhanh phạm vi luật định, hoặc nhấp trực tiếp vào quyển
          sách để mở giao diện đọc 2 trang ngay lập tức.
        </p>
      </div>

      {/* Horizontal 3D Bookshelf Stage */}
      <div className="relative mt-8 pt-10 pb-10 px-4 sm:px-8 rounded-[8px] bg-[#1F211E] text-[#F1EAE0] overflow-x-auto border border-white/10">
        {/* Subtle overhead gallery spotlight */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 8%, rgba(255,244,214,0.14) 0%, rgba(16,18,16,0.62) 78%)',
          }}
        />

        <div className="relative z-10 flex items-end justify-center gap-4 sm:gap-6 min-w-[700px] pt-6 pb-4 shelf-book-scene">
          {books.map((book, idx) => {
            const isSelected = hoveredBook?.id === book.id;
            const heights = [308, 326, 314, 322, 304, 318];
            const h = heights[idx % heights.length];
            const score = quizScores[book.id];

            return (
              <button
                key={book.id}
                type="button"
                onClick={() => onOpenBookReader?.(book)}
                onMouseEnter={() => setHoveredBook(book)}
                onFocus={() => setHoveredBook(book)}
                aria-label={`Mở sách đọc ${book.title}`}
                className="group relative flex flex-col items-center focus:outline-none cursor-pointer bg-transparent border-0 p-0"
              >
                {/* Realistic 3D Upright Hardcover Book */}
                <div
                  className={`shelf-book-spine relative w-[86px] sm:w-[98px] flex ${
                    isSelected ? '-translate-y-4' : ''
                  }`}
                  style={{ height: `${h}px` }}
                >
                  {/* Top cream page-block edge peeking above the spine */}
                  <div
                    className="absolute -top-[9px] left-[3px] right-[2px] h-[10px] rounded-t-[2px] pointer-events-none"
                    style={{
                      background:
                        'repeating-linear-gradient(90deg, #f3ede0 0px, #f3ede0 2px, #cfc7b5 2.5px, #e8e0cf 4px)',
                      transform: 'skewX(-36deg)',
                      transformOrigin: 'bottom left',
                      boxShadow: 'inset 0 2px 3px rgba(0,0,0,0.28)',
                    }}
                  />

                  {/* Main Clothbound Spine Face */}
                  <div
                    className="relative flex-1 rounded-l-[4px] rounded-r-[1px] flex flex-col items-center justify-between py-5 px-2 overflow-hidden"
                    style={{
                      backgroundColor: book.theme.spineBg,
                      color: book.theme.spineInk,
                      boxShadow:
                        '10px 22px 26px rgba(0, 0, 0, 0.58), inset 6px 0 12px rgba(255,255,255,0.14), inset -6px 0 12px rgba(0,0,0,0.34)',
                    }}
                  >
                    {/* Cylindrical spine highlight */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(0,0,0,0.2) 0%, rgba(255,255,255,0.12) 28%, transparent 55%, rgba(0,0,0,0.28) 100%)',
                      }}
                    />

                    {/* Top foil band */}
                    <div
                      className="relative z-10 w-full h-[3px] rounded-full opacity-80"
                      style={{ backgroundColor: book.theme.coverAccent }}
                    />

                    <span className="relative z-10 font-tech text-[10px] tracking-[0.14em] uppercase opacity-85">
                      {book.volumeNumber}
                    </span>

                    <span className="relative z-10 font-editorial text-[16px] sm:text-[17px] leading-tight text-center [writing-mode:vertical-rl] max-h-[175px] overflow-hidden tracking-[0.02em]">
                      {book.shortTitle}
                    </span>

                    {/* Bottom crest + Quiz badge */}
                    <div className="relative z-10 flex flex-col items-center gap-1.5">
                      {score !== undefined && (
                        <span className="font-tech text-[9px] px-1.5 py-0.5 rounded bg-emerald-400/20 text-emerald-200 border border-emerald-300/30">
                          {score}%
                        </span>
                      )}
                      <div
                        className="w-6 h-6 rounded-[2px] flex items-center justify-center font-editorial italic text-xs font-semibold"
                        style={{
                          backgroundColor: book.theme.spineInk,
                          color: book.theme.spineBg,
                        }}
                      >
                        Đ
                      </div>
                    </div>
                  </div>

                  {/* Right Front-Cover Side Edge (gives true 3D book depth on the shelf) */}
                  <div
                    className="w-[10px] h-full rounded-r-[3px] shrink-0"
                    style={{
                      backgroundColor: book.theme.coverBg,
                      filter: 'brightness(0.76)',
                      borderLeft: '1px solid rgba(255,255,255,0.18)',
                      boxShadow: 'inset -2px 0 4px rgba(0,0,0,0.45)',
                    }}
                  />
                </div>

                {/* Cast shadow below shelf book */}
                <div
                  className="w-[88px] sm:w-[100px] h-4 mt-2.5 rounded-full blur-md transition-opacity"
                  style={{
                    backgroundColor: 'rgba(0, 0, 0, 0.78)',
                    opacity: isSelected ? 0.92 : 0.55,
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* Physical Gallery Shelf Ledge */}
        <div
          className="relative z-10 h-2.5 w-full rounded-full mb-5 opacity-70"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(0,0,0,0.55) 100%)',
          }}
        />

        {/* Live Inspector Strip for Currently Hovered Book */}
        {hoveredBook && (
          <div className="relative z-10 pt-4 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 font-tech text-[11px] uppercase tracking-[0.08em] text-[#D8CFAF]">
                <span>{hoveredBook.volumeNumber}</span>
                <span>·</span>
                <span>{hoveredBook.editionBadge}</span>
                <span>·</span>
                <span>{hoveredBook.chapters.length} CHƯƠNG</span>
                <span>·</span>
                <span>{hoveredBook.quizQuestions.length} CÂU KIỂM TRA</span>
              </div>
              <h3 className="font-editorial text-[26px] sm:text-[30px] leading-tight text-white">
                {hoveredBook.title}
              </h3>
              <p className="font-body text-[13.5px] text-white/75 max-w-2xl">
                {hoveredBook.subtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {onOpenBookReader && (
                <button
                  type="button"
                  onClick={() => onOpenBookReader(hoveredBook)}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 bg-[#EFE6D0] text-[#1C1B19] hover:bg-white font-tech text-[11px] tracking-[0.06em] uppercase transition cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Mở sách đọc</span>
                </button>
              )}
              <Link
                to={`/book/${hoveredBook.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 border border-white/35 text-white hover:bg-white/12 font-tech text-[11px] tracking-[0.06em] uppercase transition"
              >
                <span>Chi tiết &amp; Bài tập</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
