import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  GraduationCap,
  PlayCircle,
  Scale,
} from 'lucide-react';
import { useAppContainer } from '@application/context/AppContainerContext';
import { getLegalStatusLabel } from '@domain/services/legalStatusService';
import { EditorialChrome } from '../components/chrome/EditorialChrome';
import { Interactive3DBook } from '../components/book3d/Interactive3DBook';
import { SpreadReaderModal } from '../components/book3d/SpreadReaderModal';
import { CaseStudyShowcase } from '../components/learning/CaseStudyShowcase';
import { VideoGuideShelf } from '../components/learning/VideoGuideShelf';
import { QuizEngine } from '../components/learning/QuizEngine';
import { SchematicDiagram } from '../components/learning/SchematicDiagram';

export const BookDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const {
    books,
    progress,
    surfaceMode,
    legalLens,
    toggleChapterCompleted,
    toggleBookBookmark,
    saveQuizAttempt,
    recordVisitedBook,
  } = useAppContainer();

  const [readerOpen, setReaderOpen] = useState(false);
  const [readerChapterIdx, setReaderChapterIdx] = useState(0);
  const [expandedChapterId, setExpandedChapterId] = useState<string | null>(null);
  const [colophonSlide, setColophonSlide] = useState(0);

  const quizSectionRef = useRef<HTMLElement | null>(null);
  const caseSectionRef = useRef<HTMLElement | null>(null);
  const videoSectionRef = useRef<HTMLElement | null>(null);
  const chaptersSectionRef = useRef<HTMLElement | null>(null);

  const bookIndex = books.findIndex((b) => b.slug === slug);
  const book = books[bookIndex >= 0 ? bookIndex : 0];

  useEffect(() => {
    if (!book) return;
    setExpandedChapterId(book.chapters[0]?.id ?? null);
    setColophonSlide(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    void recordVisitedBook(book.slug);
  }, [book?.slug]);

  if (!book) {
    return null;
  }

  const prevBook = bookIndex > 0 ? books[bookIndex - 1] : null;
  const nextBook = bookIndex >= 0 && bookIndex < books.length - 1 ? books[bookIndex + 1] : null;
  const isBookmarked = progress.bookmarkedBookSlugs.includes(book.slug);
  const savedQuizAttempt = progress.quizAttempts[book.id];

  const openChapterInReader = (index: number) => {
    setReaderChapterIdx(index);
    setReaderOpen(true);
  };

  const scrollTo = (ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Inject book-specific foil gradient & contrast tokens (echoing Stripe Press per-book themes like Built to Grow)
  const isDarkFoil = surfaceMode === 'foil' && Boolean(book.theme.isDarkDefault);
  const foilStyle = {
    '--foil-0': book.theme.foilStops[0],
    '--foil-1': book.theme.foilStops[1],
    '--foil-2': book.theme.foilStops[2],
    '--foil-3': book.theme.foilStops[3],
    '--foil-4': isDarkFoil ? book.theme.foilStops[3] : '#DCE4EA',
    ...(isDarkFoil
      ? {
          '--sp-bg': book.theme.surfaceBg,
          '--sp-fg': book.theme.surfaceFg,
          '--sp-muted': 'rgba(243, 234, 212, 0.78)',
          '--sp-border': 'rgba(243, 234, 212, 0.28)',
          '--sp-border-strong': 'rgba(243, 234, 212, 0.56)',
          '--sp-card-bg': 'rgba(255, 255, 255, 0.06)',
          '--sp-card-hover': 'rgba(255, 255, 255, 0.12)',
        }
      : {}),
  } as React.CSSProperties;

  return (
    <div style={foilStyle}>
      <EditorialChrome
        currentBookTitle={book.shortTitle}
        currentBookVolume={book.volumeNumber}
        onQuickOpenReader={() => openChapterInReader(0)}
        onQuickJumpQuiz={() => scrollTo(quizSectionRef)}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
          {/* =====================================================
              HERO: 2-COLUMN SPLIT (Sticky 3D Book Stage | Right Manuscript Column)
              Modeled directly after https://stripe.press/book/nomad-letters
              ===================================================== */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Sticky 3D Book Stage (~58% width) */}
            <div className="lg:col-span-7 lg:sticky lg:top-[132px]">
              <Interactive3DBook book={book} onOpenReader={() => openChapterInReader(0)} />
            </div>

            {/* Right Editorial Manuscript Column (~42% width) */}
            <div className="lg:col-span-5 space-y-8 pt-1">
              {/* [ TẬP SÁCH + BIÊN SOẠN ] */}
              <div className="sp-rule-solid pt-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="sp-bracket opacity-80">[ {book.volumeNumber} + CHỦ ĐỀ PHÁP LÝ ]</p>
                  <button
                    type="button"
                    onClick={() => void toggleBookBookmark(book.slug)}
                    className={`inline-flex items-center gap-1 font-tech text-[10.5px] uppercase tracking-wider px-2.5 py-1 rounded-full border transition cursor-pointer ${
                      isBookmarked
                        ? 'bg-[var(--sp-fg)] text-[var(--sp-bg)] border-[var(--sp-fg)]'
                        : 'border-[var(--sp-border)] opacity-80 hover:opacity-100'
                    }`}
                  >
                    <Bookmark className="w-3 h-3" />
                    <span>{isBookmarked ? 'Đã lưu' : 'Lưu sách'}</span>
                  </button>
                </div>

                <h1 className="font-editorial text-[40px] sm:text-[50px] leading-[1.04] font-normal tracking-[-0.015em] mt-3">
                  {book.title}
                </h1>
                <p className="font-editorial italic text-[17px] sm:text-[18.5px] leading-snug mt-2.5 opacity-85">
                  {book.editorByline}
                </p>

                {legalLens === 'upcoming-2027' && (
                  <div className="mt-4 px-3.5 py-2.5 rounded-[5px] bg-indigo-900/12 border border-indigo-800/35 font-tech text-[11px] leading-relaxed">
                    ★ ĐANG BẬT LĂNG KÍNH LỘ TRÌNH 01/03/2027 — Các điều khoản chuyển tiếp theo Luật
                    Đấu thầu 60/2026/QH16 được làm nổi bật bên dưới.
                  </div>
                )}
              </div>

              {/* [ TỔNG QUAN NỘI DUNG ] */}
              <div className="sp-rule-solid pt-3 space-y-4">
                <p className="sp-bracket opacity-80">[ TỔNG QUAN NỘI DUNG ]</p>
                {book.description.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="font-body text-[15.5px] leading-[1.68] sp-indent opacity-92"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* DOTTED-RULE INTERACTIVE SYLLABUS & ACTIONS (Mirroring Hardcover/Zine rows!) */}
              <div className="divide-y divide-dotted divide-[var(--sp-border-strong)] border-y border-dotted border-[var(--sp-border-strong)]">
                {book.chapters.map((chapter, idx) => {
                  const done = progress.completedChapterIds.includes(chapter.id);
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => openChapterInReader(idx)}
                      className="w-full py-3.5 flex items-center justify-between gap-3 text-left group hover:opacity-75 transition cursor-pointer"
                    >
                      <span className="font-body text-[14.5px] flex items-center gap-2.5">
                        {done ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                        ) : (
                          <FileText className="w-4 h-4 opacity-55 shrink-0" />
                        )}
                        <span>
                          Chương {chapter.number} — {chapter.title}
                        </span>
                      </span>
                      <span className="font-tech text-[11px] shrink-0 opacity-75">
                        {chapter.readingMinutes}p ↗
                      </span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => scrollTo(caseSectionRef)}
                  className="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:opacity-75 transition cursor-pointer"
                >
                  <span className="font-body text-[14.5px]">
                    Ví dụ minh họa &amp; Sơ đồ số liệu ↗
                  </span>
                  <span className="font-tech text-[11px] opacity-75">
                    0{book.caseStudies.length} TÌNH HUỐNG
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo(videoSectionRef)}
                  className="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:opacity-75 transition cursor-pointer"
                >
                  <span className="font-body text-[14.5px]">Video hướng dẫn thực hành ↗</span>
                  <span className="font-tech text-[11px] opacity-75">
                    0{book.videos.length} VIDEO
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo(quizSectionRef)}
                  className="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:opacity-75 transition cursor-pointer"
                >
                  <span className="font-body text-[14.5px]">Bài tập kiểm tra kiến thức ↗</span>
                  <span className="font-tech text-[11px] opacity-85">
                    {savedQuizAttempt
                      ? `ĐÃ ĐẠT ${savedQuizAttempt.percentage}%`
                      : `${book.quizQuestions.length} CÂU HỎI`}
                  </span>
                </button>
              </div>

              {/* Iconic Stripe Press Rounded Pill Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openChapterInReader(0)}
                  className="sp-pill sp-pill-primary"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>+ Mở sách đọc +</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo(quizSectionRef)}
                  className="sp-pill"
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>+ Làm bài kiểm tra +</span>
                </button>
              </div>

              {/* [ ĐỐI TƯỢNG PHÙ HỢP & CĂN CỨ PHÁP LÝ ] */}
              <div className="sp-rule-solid pt-3 space-y-4">
                <p className="sp-bracket opacity-80">[ ĐỐI TƯỢNG &amp; CĂN CỨ PHÁP LÝ ]</p>
                <p className="font-body text-[14.5px] leading-[1.68] sp-indent opacity-90">
                  {book.aboutScope}
                </p>

                <div className="space-y-2 pt-2">
                  {book.legalCitations.map((cit) => (
                    <div
                      key={`${cit.code}-${cit.article}`}
                      className={`p-3 rounded-[5px] border flex items-start justify-between gap-3 text-[12.5px] ${
                        cit.status === 'upcoming' && legalLens === 'upcoming-2027'
                          ? 'border-indigo-700 bg-indigo-500/12'
                          : 'border-[var(--sp-border)] bg-[var(--sp-card-bg)]'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2 font-tech text-[11px] font-semibold">
                          <Scale className="w-3.5 h-3.5 opacity-75" />
                          <span>{cit.code}</span>
                          <span className="opacity-50">·</span>
                          <span className="font-normal opacity-80">{cit.article}</span>
                        </div>
                        <p className="font-body opacity-85">{cit.title}</p>
                      </div>
                      <span
                        className={`font-tech text-[9.5px] px-2 py-0.5 rounded shrink-0 ${
                          cit.status === 'upcoming'
                            ? 'bg-indigo-900 text-indigo-100'
                            : 'bg-emerald-900 text-emerald-100'
                        }`}
                      >
                        {getLegalStatusLabel(cit.status)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================
              SECTION 1: FULL CHAPTER LESSONS & LEGAL DIFF TABLES
              ===================================================== */}
          <section ref={chaptersSectionRef} className="mt-20 pt-6 sp-rule-solid space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="sp-bracket opacity-80">[ NỘI DUNG CHI TIẾT CÁC CHƯƠNG HỌC ]</p>
                <h2 className="font-editorial text-[34px] sm:text-[42px] leading-[1.08] mt-2">
                  Hệ thống kiến thức dễ hiểu &amp; đối chiếu văn bản luật
                </h2>
              </div>
              <button
                type="button"
                onClick={() => openChapterInReader(0)}
                className="sp-pill text-[11px]"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Đọc dạng sách mở 2 trang</span>
              </button>
            </div>

            <div className="divide-y divide-dotted divide-[var(--sp-border-strong)] border-y border-[var(--sp-border-strong)]">
              {book.chapters.map((chapter, idx) => {
                const isExpanded = expandedChapterId === chapter.id;
                const isDone = progress.completedChapterIds.includes(chapter.id);

                return (
                  <div key={chapter.id} id={`chapter-${chapter.id}`} className="py-6">
                    <button
                      type="button"
                      onClick={() => setExpandedChapterId(isExpanded ? null : chapter.id)}
                      className="w-full text-left flex items-start justify-between gap-4 cursor-pointer group"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 font-tech text-[11px] uppercase tracking-wider opacity-75">
                          <span>CHƯƠNG {chapter.number}</span>
                          <span>·</span>
                          <span>{chapter.readingMinutes} PHÚT ĐỌC</span>
                          {isDone && (
                            <span className="px-2 py-0.5 rounded bg-emerald-900 text-emerald-100 text-[10px]">
                              ✓ ĐÃ HOÀN THÀNH
                            </span>
                          )}
                        </div>
                        <h3 className="font-editorial text-[28px] sm:text-[34px] leading-[1.12] group-hover:opacity-75 transition">
                          {chapter.title}
                        </h3>
                        <p className="font-body text-[14px] opacity-80 max-w-3xl">
                          {chapter.subtitle}
                        </p>
                      </div>
                      <span className="p-2 rounded-full border border-[var(--sp-border)] shrink-0 mt-1">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-dotted border-[var(--sp-border)]">
                        {/* Key Takeaways Sidebar */}
                        <div className="lg:col-span-4 space-y-4">
                          <div className="p-5 rounded-[6px] bg-[var(--sp-card-bg)] border border-[var(--sp-border)] space-y-3">
                            <p className="sp-bracket opacity-75">[ 4 ĐIỂM CỐT LÕI CẦN NHỚ ]</p>
                            <ul className="space-y-2.5 font-body text-[13.5px] leading-[1.6]">
                              {chapter.keyTakeaways.map((item, kIdx) => (
                                <li key={kIdx} className="flex items-start gap-2">
                                  <span className="font-tech text-[10.5px] mt-0.5 opacity-60">
                                    0{kIdx + 1}.
                                  </span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => void toggleChapterCompleted(chapter.id)}
                              className={`sp-pill text-[11px] ${isDone ? 'sp-pill-primary' : ''}`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{isDone ? 'Đã học xong chương này' : 'Đánh dấu đã học xong'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => openChapterInReader(idx)}
                              className="sp-pill text-[11px]"
                            >
                              <span>Đọc toàn màn hình ↗</span>
                            </button>
                          </div>
                        </div>

                        {/* Detailed Body + Legal Diffs */}
                        <div className="lg:col-span-8 space-y-6">
                          {chapter.sections.map((section, sIdx) => (
                            <div key={sIdx} className="space-y-3">
                              <h4 className="font-editorial text-[24px] leading-snug font-medium">
                                {section.heading}
                              </h4>
                              <p className="font-body text-[15px] leading-[1.74] opacity-92">
                                {section.body}
                              </p>
                              {section.bulletPoints && (
                                <ul className="space-y-2 pl-4 border-l-2 border-[var(--sp-border-strong)] font-body text-[14px] leading-[1.68] opacity-90">
                                  {section.bulletPoints.map((bp, bIdx) => (
                                    <li key={bIdx}>– {bp}</li>
                                  ))}
                                </ul>
                              )}
                              {section.callout && (
                                <div
                                  className={`p-4 rounded-[6px] border text-[13.5px] leading-[1.65] ${
                                    section.callout.tone === 'warning'
                                      ? 'border-amber-700/45 bg-amber-500/12'
                                      : section.callout.tone === 'law'
                                        ? 'border-emerald-700/45 bg-emerald-500/12'
                                        : 'border-sky-700/45 bg-sky-500/12'
                                  }`}
                                >
                                  <p className="font-tech text-[10.5px] uppercase tracking-wider font-semibold mb-1">
                                    [ {section.callout.label} ]
                                  </p>
                                  <p className="font-body">{section.callout.content}</p>
                                </div>
                              )}
                            </div>
                          ))}

                          {/* Side-by-Side Legal Diff Table */}
                          {chapter.legalDiffs && chapter.legalDiffs.length > 0 && (
                            <div className="pt-4 space-y-3">
                              <p className="sp-bracket opacity-80">
                                [ BẢNG SO SÁNH ĐIỂM MỚI PHÁP LUẬT VIỆT NAM ]
                              </p>
                              {chapter.legalDiffs.map((diff, dIdx) => (
                                <div
                                  key={dIdx}
                                  className="rounded-[6px] border border-[var(--sp-border-strong)] overflow-hidden bg-[var(--sp-card-bg)]"
                                >
                                  <div className="px-4 py-2.5 border-b border-[var(--sp-border)] flex flex-wrap items-center justify-between gap-2">
                                    <span className="font-body text-[14px] font-medium">
                                      {diff.topic}
                                    </span>
                                    <span className="font-tech text-[10px] uppercase opacity-75">
                                      {diff.legalBasis}
                                    </span>
                                  </div>
                                  <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-dotted divide-[var(--sp-border-strong)] text-[13px] leading-[1.6]">
                                    <div className="p-4 space-y-1">
                                      <p className="font-tech text-[10px] uppercase opacity-65">
                                        QUY ĐỊNH TRƯỚC ĐÂY
                                      </p>
                                      <p className="opacity-80">{diff.previousRule}</p>
                                    </div>
                                    <div className="p-4 space-y-1 bg-emerald-500/8">
                                      <p className="font-tech text-[10px] uppercase font-semibold text-emerald-900 dark:text-emerald-200">
                                        HIỆN HÀNH (2025–2026)
                                      </p>
                                      <p>{diff.currentRule}</p>
                                    </div>
                                    <div className="p-4 space-y-1 bg-indigo-500/8">
                                      <p className="font-tech text-[10px] uppercase font-semibold text-indigo-900 dark:text-indigo-200">
                                        {diff.upcoming2027Rule
                                          ? 'LỘ TRÌNH 01/03/2027'
                                          : 'TÁC ĐỘNG THỰC TIỄN'}
                                      </p>
                                      <p>{diff.upcoming2027Rule ?? diff.practicalImpact}</p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* =====================================================
              SECTION 2: ILLUSTRATED CASE STUDIES (IMAGE + SVG DIAGRAM)
              ===================================================== */}
          <section ref={caseSectionRef} className="mt-20 pt-6 sp-rule-solid space-y-8">
            <div>
              <p className="sp-bracket opacity-80">
                [ VÍ DỤ MINH HỌA THỰC TẾ · HÌNH ẢNH &amp; SƠ ĐỒ ]
              </p>
              <h2 className="font-editorial text-[34px] sm:text-[42px] leading-[1.08] mt-2">
                Học qua tình huống thực chiến dễ hiểu
              </h2>
            </div>
            <CaseStudyShowcase caseStudies={book.caseStudies} />
          </section>

          {/* =====================================================
              SECTION 3: RELATED GUIDED VIDEO WALKTHROUGHS
              ===================================================== */}
          <section ref={videoSectionRef} className="mt-20 pt-6 sp-rule-solid space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="sp-bracket opacity-80">
                  [ VIDEO DẪN DẮT &amp; HƯỚNG DẪN THỰC HÀNH ]
                </p>
                <h2 className="font-editorial text-[34px] sm:text-[42px] leading-[1.08] mt-2">
                  Xem trực quan thao tác &amp; phân tích chuyên sâu
                </h2>
              </div>
              <Link to="/video-minh-hoa" className="sp-pill text-[11px]">
                <PlayCircle className="w-3.5 h-3.5" />
                <span>Xem toàn bộ thư viện video ↗</span>
              </Link>
            </div>
            <VideoGuideShelf videos={book.videos} plateImageUrl={book.plateImageUrl} />
          </section>

          {/* =====================================================
              SECTION 4: INTERACTIVE PRACTICE QUIZ ENGINE + 340-BANK BRIDGE
              ===================================================== */}
          <section ref={quizSectionRef} className="mt-20 pt-6 sp-rule-solid space-y-8">
            <QuizEngine
              key={book.id}
              bookId={book.id}
              bookTitle={book.shortTitle}
              questions={book.quizQuestions}
              savedAttempt={savedQuizAttempt}
              onComplete={(attempt) => void saveQuizAttempt(attempt)}
            />

            {/* Direct Bridge to the 340-Question Certification Studio */}
            <div className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="sp-bracket opacity-75">
                  [ MỞ RỘNG · PHÂN HỆ SÁT HẠCH 340 CÂU &amp; MẸO LỤI CHUẨN ]
                </p>
                <h3 className="font-editorial text-[26px] leading-tight">
                  Muốn luyện sâu hơn chuyên đề này trong Bộ 340 câu Chứng chỉ?
                </h3>
                <p className="font-body text-[13.5px] opacity-82">
                  Học siêu tốc từ khóa 3 giây, lật thẻ Flashcard 3D, xem 7 bảng bí kíp con số và thi
                  thử bấm giờ 60 câu có Quân Sư soi xác suất.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Link
                  to={`/bai-tap?tab=practice&topic=${
                    book.id === 'book-01'
                      ? 'T1'
                      : book.id === 'book-02'
                        ? 'T2'
                        : book.id === 'book-03'
                          ? 'T9'
                          : book.id === 'book-04'
                            ? 'T4'
                            : book.id === 'book-05'
                              ? 'T5'
                              : 'T6'
                  }`}
                  className="sp-pill sp-pill-primary text-[11px]"
                >
                  <span>Luyện bộ 340 câu chuyên đề này ↗</span>
                </Link>
                <Link to="/bai-tap?tab=tips" className="sp-pill text-[11px]">
                  <span>7 Bảng Bí Kíp &amp; Lụi Chuẩn</span>
                </Link>
              </div>
            </div>
          </section>

          {/* =====================================================
              SECTION 5: [ GÓC NHÌN CHUYÊN GIA ] (Exact Stripe Press [ PRAISE ] 2-Column Grid!)
              ===================================================== */}
          <section className="mt-20 pt-6 sp-rule-solid space-y-8">
            <p className="sp-bracket opacity-80">[ GÓC NHÌN CHUYÊN GIA &amp; ỨNG DỤNG ]</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10">
              {book.endorsements.map((item, idx) => (
                <blockquote
                  key={idx}
                  className="pb-8 border-b border-dotted border-[var(--sp-border-strong)] space-y-4"
                >
                  <div className="font-editorial text-[56px] leading-[0.65] select-none opacity-85">
                    “
                  </div>
                  <p className="font-tech text-[11px] uppercase tracking-[0.08em] underline underline-offset-4">
                    {item.role}
                  </p>
                  <p className="font-body text-[15.5px] leading-[1.68] opacity-92">{item.quote}</p>
                  <p className="font-tech text-[10.5px] uppercase tracking-[0.08em] opacity-65">
                    {item.source} · {item.highlightTag}
                  </p>
                </blockquote>
              ))}
            </div>
          </section>

          {/* =====================================================
              SECTION 6: [ COLOPHON ] (Exact Stripe Press Asymmetric Details + 01–04 Gallery!)
              ===================================================== */}
          <section className="mt-20 pt-6 sp-rule-solid">
            <p className="sp-bracket opacity-80 pb-4 border-b border-dotted border-[var(--sp-border-strong)]">
              [ THÔNG SỐ XUẤT BẢN &amp; NHẬT KÝ CẬP NHẬT · COLOPHON ]
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-6 items-start">
              {/* Left Spec List */}
              <div className="lg:col-span-6 divide-y divide-dotted divide-[var(--sp-border-strong)]">
                <div className="pb-6 grid grid-cols-12 gap-4">
                  <div className="col-span-4 sp-bracket opacity-75">[ CHI TIẾT ]</div>
                  <ul className="col-span-8 space-y-1.5 font-body text-[14px]">
                    <li>– {book.colophon.edition}</li>
                    <li>– Đồng bộ luật: {book.colophon.lastLegalSync}</li>
                    <li>– Quy mô: {book.colophon.pageCount} trang biên soạn</li>
                    <li>– Độ dài: {book.colophon.wordCount}</li>
                    <li>– Cấp độ: {book.colophon.difficulty}</li>
                  </ul>
                </div>

                <div className="py-6 grid grid-cols-12 gap-4">
                  <div className="col-span-4 sp-bracket opacity-75">[ VĂN BẢN LUẬT ]</div>
                  <ul className="col-span-8 space-y-1.5 font-body text-[14px]">
                    {book.colophon.legalBasisList.map((law, idx) => (
                      <li key={idx}>– {law}</li>
                    ))}
                  </ul>
                </div>

                <div className="py-6 grid grid-cols-12 gap-4">
                  <div className="col-span-4 sp-bracket opacity-75">[ HỌC PHẦN ]</div>
                  <ul className="col-span-8 space-y-1.5 font-body text-[14px]">
                    {book.colophon.learningModules.map((mod, idx) => (
                      <li key={idx}>– {mod}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 grid grid-cols-12 gap-4">
                  <div className="col-span-4 sp-bracket opacity-75">[ LỊCH SỬ CẬP NHẬT ]</div>
                  <ul className="col-span-8 space-y-1.5 font-body text-[13.5px] opacity-90">
                    {book.colophon.changelog.map((entry, idx) => (
                      <li key={idx}>– {entry}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Visual Specimen Gallery with 01–04 Thumbnail Strip */}
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-[8px] overflow-hidden border border-[var(--sp-border-strong)] bg-[#F7F5EE] text-[#1C1B19] min-h-[340px] flex items-center justify-center p-4">
                  {colophonSlide === 0 && (
                    <img
                      src={book.plateImageUrl}
                      alt={book.colophon.galleryLabels[0]}
                      className="w-full h-[320px] object-cover rounded-[4px]"
                    />
                  )}
                  {colophonSlide === 1 && book.caseStudies[0] && (
                    <div className="w-full">
                      <SchematicDiagram variant={book.caseStudies[0].diagramVariant} />
                    </div>
                  )}
                  {colophonSlide === 2 && book.caseStudies[0] && (
                    <img
                      src={book.caseStudies[0].imageUrl}
                      alt={book.colophon.galleryLabels[2]}
                      className="w-full h-[320px] object-cover rounded-[4px]"
                    />
                  )}
                  {colophonSlide === 3 && (
                    <div className="p-6 space-y-4 w-full">
                      <p className="sp-bracket opacity-65">
                        [ PHIẾU TÓM TẮT NHANH · {book.volumeNumber} ]
                      </p>
                      <h4 className="font-editorial text-[30px] leading-tight">{book.title}</h4>
                      <ul className="space-y-2 font-body text-[13.5px]">
                        {book.chapters.map((c) => (
                          <li key={c.id} className="pb-2 border-b border-dotted border-black/25">
                            <strong>Chương {c.number}:</strong> {c.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* 01–04 Interactive Thumbnail Switcher (exact Nomad Letters colophon bar!) */}
                <div className="grid grid-cols-4 gap-3">
                  {book.colophon.galleryLabels.map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setColophonSlide(idx)}
                      className={`text-left space-y-1.5 cursor-pointer transition ${
                        colophonSlide === idx ? 'opacity-100' : 'opacity-55 hover:opacity-85'
                      }`}
                    >
                      <div
                        className={`h-16 rounded-[4px] overflow-hidden border ${
                          colophonSlide === idx
                            ? 'border-[var(--sp-fg)] ring-1 ring-[var(--sp-fg)]'
                            : 'border-[var(--sp-border)]'
                        }`}
                      >
                        <img
                          src={
                            idx === 2 && book.caseStudies[0]
                              ? book.caseStudies[0].imageUrl
                              : book.plateImageUrl
                          }
                          alt={label}
                          className={`w-full h-full object-cover ${
                            idx === 1 ? 'grayscale contrast-125' : idx === 3 ? 'sepia-[.35]' : ''
                          }`}
                        />
                      </div>
                      <p
                        className={`font-tech text-[10px] truncate ${
                          colophonSlide === idx ? 'font-semibold' : ''
                        }`}
                      >
                        0{idx + 1} · {label}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* PREVIOUS / NEXT VOLUME FOOTER NAVIGATION */}
          <nav className="mt-20 pt-6 sp-rule-solid flex flex-wrap items-center justify-between gap-4">
            {prevBook ? (
              <Link
                to={`/book/${prevBook.slug}`}
                className="group inline-flex items-center gap-3 hover:opacity-75 transition"
              >
                <ArrowLeft className="w-4 h-4" />
                <div>
                  <p className="sp-bracket opacity-65">[ TẬP TRƯỚC · {prevBook.volumeNumber} ]</p>
                  <p className="font-editorial text-[24px] leading-tight">{prevBook.title}</p>
                </div>
              </Link>
            ) : (
              <Link to="/" className="sp-pill text-[11px]">
                ← Về Tủ sách 3D
              </Link>
            )}

            {nextBook && (
              <Link
                to={`/book/${nextBook.slug}`}
                className="group inline-flex items-center gap-3 text-right hover:opacity-75 transition ml-auto"
              >
                <div>
                  <p className="sp-bracket opacity-65">[ TẬP TIẾP THEO · {nextBook.volumeNumber} ]</p>
                  <p className="font-editorial text-[24px] leading-tight">{nextBook.title}</p>
                </div>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </nav>
        </div>

        {/* 2-PAGE INTERACTIVE OPEN-BOOK SPREAD READER MODAL */}
        {readerOpen && (
          <SpreadReaderModal
            book={book}
            initialChapterIndex={readerChapterIdx}
            completedChapterIds={progress.completedChapterIds}
            onToggleChapterComplete={(chapterId) => void toggleChapterCompleted(chapterId)}
            onClose={() => setReaderOpen(false)}
          />
        )}
      </EditorialChrome>
    </div>
  );
};
