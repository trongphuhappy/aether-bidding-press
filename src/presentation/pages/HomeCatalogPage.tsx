import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, ExternalLink, GraduationCap, Play, Scale, Sparkles } from 'lucide-react';
import { useAppContainer } from '@application/context/AppContainerContext';
import { EditorialChrome } from '../components/chrome/EditorialChrome';
import { Interactive3DBook } from '../components/book3d/Interactive3DBook';
import { SpreadReaderModal } from '../components/book3d/SpreadReaderModal';
import { SpineBookshelf3D } from '../components/bookshelf/SpineBookshelf3D';
import { LegalTimelineRadar } from '../components/legal/LegalTimelineRadar';

export const HomeCatalogPage: React.FC = () => {
  const { books, legalUpdates, progress, mastery, toggleChapterCompleted } = useAppContainer();
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [readerBook, setReaderBook] = useState<(typeof books)[number] | null>(null);

  const featuredBook = books[featuredIndex] ?? books[0];

  const quizScoreMap = useMemo(() => {
    const out: Record<string, number> = {};
    for (const [bookId, attempt] of Object.entries(progress.quizAttempts)) {
      out[bookId] = attempt.percentage;
    }
    return out;
  }, [progress.quizAttempts]);

  if (!featuredBook) return null;

  const foilStyle = {
    '--foil-0': '#E2E9F0',
    '--foil-1': '#F5DFD3',
    '--foil-2': '#E4E3F4',
    '--foil-3': '#CFF3EA',
  } as React.CSSProperties;

  return (
    <div style={foilStyle}>
      <EditorialChrome
        currentBookTitle={featuredBook.shortTitle}
        currentBookVolume={featuredBook.volumeNumber}
        onQuickOpenReader={() => setReaderBook(featuredBook)}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 space-y-20">
          {/* =====================================================
              HERO SHOWCASE: STRIPE PRESS NOMAD LETTERS SPIRIT
              ===================================================== */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Interactive 3D Featured Book */}
            <div className="lg:col-span-7 space-y-3">
              <Interactive3DBook
                book={featuredBook}
                onOpenReader={() => setReaderBook(featuredBook)}
                compact
              />
              {/* Quick Volume Selector Pills beneath Hero Stage */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="sp-bracket opacity-70 mr-1">[ CHỌN BÌA 3D ]</span>
                {books.map((b, idx) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setFeaturedIndex(idx)}
                    className={`font-tech text-[10.5px] px-3 py-1 rounded-full border transition cursor-pointer ${
                      idx === featuredIndex
                        ? 'bg-[var(--sp-fg)] text-[var(--sp-bg)] border-[var(--sp-fg)]'
                        : 'border-[var(--sp-border)] opacity-75 hover:opacity-100'
                    }`}
                  >
                    {b.volumeNumber}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Editorial Manifesto & Featured Book Pitch */}
            <div className="lg:col-span-5 space-y-7 pt-1">
              <div className="sp-rule-solid pt-3 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="sp-bracket px-2.5 py-0.5 rounded-full bg-emerald-900 text-emerald-100">
                    ĐỒNG BỘ LUẬT VN 12/2026
                  </span>
                  <span className="sp-bracket opacity-75">06 TẬP SÁCH · 30 CÂU HỎI</span>
                </div>

                <h1 className="font-editorial text-[42px] sm:text-[52px] leading-[1.03] font-normal tracking-[-0.015em]">
                  Tủ Sách Tri Thức Đấu Thầu Việt Nam
                </h1>
                <p className="font-editorial italic text-[20px] sm:text-[22px] opacity-85">
                  + Mỗi chuyên đề là một quyển sách dễ hiểu, minh họa trực quan &amp; cập nhật liên
                  tục theo pháp luật nước CHXHCN Việt Nam +
                </p>
              </div>

              <div className="sp-rule-solid pt-3 space-y-3">
                <p className="sp-bracket opacity-80">
                  [ ĐANG HIỂN THỊ · {featuredBook.volumeNumber} ]
                </p>
                <h2 className="font-editorial text-[28px] leading-tight">{featuredBook.title}</h2>
                <p className="font-body text-[15px] leading-[1.7] sp-indent opacity-90">
                  {featuredBook.description[0]}
                </p>
              </div>

              {/* Dotted Quick Specs Table */}
              <div className="divide-y divide-dotted divide-[var(--sp-border-strong)] border-y border-dotted border-[var(--sp-border-strong)] font-body text-[14px]">
                <div className="py-2.5 flex items-center justify-between gap-2">
                  <span>Khung pháp lý hiện hành</span>
                  <span className="font-tech text-[11px]">Luật 22/2023 · NĐ 214/2025 · TT 79/2025</span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-2">
                  <span>Lộ trình chuyển tiếp sắp tới</span>
                  <span className="font-tech text-[11px] font-semibold">
                    Luật 60/2026/QH16 (01/03/2027)
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-2">
                  <span>Tiến độ học tập của bạn</span>
                  <span className="font-tech text-[11px]">
                    {mastery.completedChapters}/{mastery.totalChapters} chương ·{' '}
                    {mastery.passedBooks}/{mastery.totalBooks} bài thi đạt
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link to={`/book/${featuredBook.slug}`} className="sp-pill sp-pill-primary">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>+ Mở {featuredBook.volumeNumber} chi tiết +</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setReaderBook(featuredBook)}
                  className="sp-pill"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>+ Đọc thử sách mở +</span>
                </button>
                <Link to="/bai-tap" className="sp-pill">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Bài tập tổng hợp</span>
                </Link>
              </div>
            </div>
          </section>

          {/* =====================================================
              3D SPINE BOOKSHELF (Exact Stripe Press Catalog Feel!)
              ===================================================== */}
          <SpineBookshelf3D
            books={books}
            quizScores={quizScoreMap}
            onOpenBookReader={(b) => setReaderBook(b)}
          />

          {/* =====================================================
              6-VOLUME STRUCTURED CURRICULUM CATALOG GRID
              ===================================================== */}
          <section className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-4 sp-rule-solid pt-5">
              <div>
                <p className="sp-bracket opacity-80">[ LỘ TRÌNH HỌC TỪ CƠ BẢN ĐẾN CHUYÊN SÂU ]</p>
                <h2 className="font-editorial text-[36px] sm:text-[44px] leading-[1.06] mt-1.5">
                  Sáu quyển sách làm chủ toàn diện nghiệp vụ đấu thầu
                </h2>
              </div>
              <Link to="/bai-tap" className="sp-pill text-[11px]">
                <span>Thi thử 30 câu tổng hợp ↗</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {books.map((book) => {
                const attempt = progress.quizAttempts[book.id];
                const completedInBook = book.chapters.filter((c) =>
                  progress.completedChapterIds.includes(c.id),
                ).length;

                return (
                  <Link
                    key={book.id}
                    to={`/book/${book.slug}`}
                    className="group rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] hover:bg-[var(--sp-card-hover)] overflow-hidden flex flex-col justify-between transition"
                  >
                    <div>
                      <div className="relative h-44 overflow-hidden border-b border-[var(--sp-border)]">
                        <img
                          src={book.plateImageUrl}
                          alt={book.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-tech text-[10px] uppercase text-white">
                          <span className="px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-sm border border-white/20">
                            {book.volumeNumber}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-black/55">
                            {book.editionBadge}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white font-tech text-[10.5px]">
                          <span>{book.legalCitations[0]?.code}</span>
                          {attempt && (
                            <span className="px-2 py-0.5 rounded bg-emerald-600/90 text-white">
                              QUIZ: {attempt.percentage}%
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-5 space-y-2.5">
                        <h3 className="font-editorial text-[27px] leading-[1.12] font-medium group-hover:underline underline-offset-4">
                          {book.title}
                        </h3>
                        <p className="font-body text-[13.5px] leading-[1.6] opacity-82 line-clamp-2">
                          {book.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3.5 border-t border-dotted border-[var(--sp-border-strong)] flex items-center justify-between font-tech text-[10.5px] uppercase opacity-80">
                      <span>
                        {completedInBook}/{book.chapters.length} CHƯƠNG · 1 VÍ DỤ ·{' '}
                        {book.quizQuestions.length} CÂU HỎI
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* =====================================================
              LEGAL UPDATE RADAR PREVIEW (2023–2027)
              ===================================================== */}
          <section className="space-y-7 pt-5 sp-rule-solid">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="sp-bracket opacity-80">
                  [ CẬP NHẬT LIÊN TỤC PHÁP LUẬT NƯỚC CHXHCN VIỆT NAM ]
                </p>
                <h2 className="font-editorial text-[36px] sm:text-[44px] leading-[1.06] mt-1.5">
                  Nhật ký văn bản pháp quy đấu thầu 2023 — 2027
                </h2>
              </div>
              <Link to="/cap-nhat-luat" className="sp-pill text-[11px]">
                <Scale className="w-3.5 h-3.5" />
                <span>Xem toàn bộ 6 văn bản luật ↗</span>
              </Link>
            </div>

            <LegalTimelineRadar updates={legalUpdates} books={books} compact />
          </section>
        </div>

        {/* =====================================================
            DARK EDITORIAL MULTIMEDIA SECTION (Matches step_40.png Multimedia:)
            ===================================================== */}
        <section className="mt-16 bg-[#1C1B19] text-[#F1ECE0] px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-[1440px] mx-auto space-y-10">
            <div className="border-t border-white/25 pt-4 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="sp-bracket text-[#C9C2B2]">
                  [ VIDEO THỰC HÀNH, SƠ ĐỒ MINH HỌA &amp; CỔNG MUA SẮM CÔNG ]
                </p>
                <h2 className="font-editorial text-[48px] sm:text-[62px] leading-[1.0] mt-3 font-normal">
                  Đa phương tiện:
                </h2>
                <p className="font-body text-[15px] text-[#F1ECE0]/78 max-w-xl mt-3 leading-relaxed">
                  Một số nghiệp vụ đấu thầu qua mạng trở nên dễ hiểu hơn gấp nhiều lần khi kết hợp
                  sơ đồ trực quan và video thao tác thực tế trên muasamcong.mof.gov.vn.
                </p>
              </div>
              <Link
                to="/video-minh-hoa"
                className="rounded-full border border-white/40 px-5 py-2.5 font-tech text-[11px] uppercase tracking-wider hover:bg-white hover:text-[#1C1B19] transition"
              >
                + Khám phá tất cả video &amp; ví dụ +
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {books.slice(0, 3).map((b) => {
                const v = b.videos[0];
                if (!v) return null;
                return (
                  <a
                    key={v.id}
                    href={v.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-[8px] border border-white/15 bg-white/5 hover:bg-white/10 overflow-hidden flex flex-col justify-between transition"
                  >
                    <div>
                      <div className="relative h-44 overflow-hidden">
                        <img
                          src={b.plateImageUrl}
                          alt={v.title}
                          className="w-full h-full object-cover brightness-75 group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-11 h-11 rounded-full bg-[#EFE6D0] text-[#1C1B19] flex items-center justify-center shadow-lg">
                            <Play className="w-4 h-4 fill-current ml-0.5" />
                          </div>
                        </div>
                        <span className="absolute top-3 left-3 font-tech text-[10px] px-2 py-0.5 rounded bg-black/60 text-white">
                          {b.volumeNumber} · {v.duration}
                        </span>
                      </div>
                      <div className="p-5 space-y-2">
                        <p className="font-tech text-[10px] uppercase tracking-wider text-[#5BE3A8]">
                          {v.channel}
                        </p>
                        <h3 className="font-editorial text-[23px] leading-snug">{v.title}</h3>
                        <p className="font-body text-[13px] text-white/70 line-clamp-2">
                          {v.description}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 py-3 border-t border-dotted border-white/15 flex items-center justify-between font-tech text-[10.5px] uppercase text-[#EFE6D0]">
                      <span>Mở video hướng dẫn</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {readerBook && (
          <SpreadReaderModal
            book={readerBook}
            completedChapterIds={progress.completedChapterIds}
            onToggleChapterComplete={(chapterId) => void toggleChapterCompleted(chapterId)}
            onClose={() => setReaderBook(null)}
            showDetailLink
          />
        )}
      </EditorialChrome>
    </div>
  );
};
