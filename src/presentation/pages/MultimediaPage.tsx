import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useAppContainer } from '@application/context/AppContainerContext';
import { EditorialChrome } from '../components/chrome/EditorialChrome';
import { CaseStudyShowcase } from '../components/learning/CaseStudyShowcase';
import { VideoGuideShelf } from '../components/learning/VideoGuideShelf';

export const MultimediaPage: React.FC = () => {
  const { books } = useAppContainer();
  const [selectedSlug, setSelectedSlug] = useState<string>('all');

  const visibleBooks =
    selectedSlug === 'all' ? books : books.filter((b) => b.slug === selectedSlug);

  return (
    <EditorialChrome currentBookTitle="Thư viện Video & Ví dụ Minh họa" currentBookVolume="MEDIA">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 space-y-12">
        <header className="sp-rule-solid pt-4 space-y-3">
          <p className="sp-bracket opacity-80">
            [ VÍ DỤ MINH HỌA TRỰC QUAN · HÌNH ẢNH · SƠ ĐỒ &amp; VIDEO HƯỚNG DẪN ]
          </p>
          <h1 className="font-editorial text-[40px] sm:text-[52px] leading-[1.04]">
            Học Đấu Thầu Qua Tình Huống &amp; Video Thực Chiến
          </h1>
          <p className="font-body text-[15.5px] leading-[1.7] max-w-3xl opacity-88">
            Tổng hợp 06 tình huống thực tế có biểu đồ phân tích số liệu, hình ảnh minh họa và 12
            video dẫn dắt thao tác trực tiếp trên Hệ thống mạng đấu thầu quốc gia.
          </p>
        </header>

        {/* Filter by Volume */}
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-[var(--sp-border)]">
          <button
            type="button"
            onClick={() => setSelectedSlug('all')}
            className={`sp-pill text-[11px] ${selectedSlug === 'all' ? 'sp-pill-primary' : ''}`}
          >
            Tất cả 06 tập sách
          </button>
          {books.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedSlug(b.slug)}
              className={`sp-pill text-[11px] ${selectedSlug === b.slug ? 'sp-pill-primary' : ''}`}
            >
              {b.volumeNumber}: {b.shortTitle}
            </button>
          ))}
        </div>

        {/* Grouped by Book */}
        <div className="space-y-16">
          {visibleBooks.map((book) => (
            <section key={book.id} className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-3 pb-3 border-b border-dotted border-[var(--sp-border-strong)]">
                <div>
                  <p className="sp-bracket opacity-75">
                    [ {book.volumeNumber} · {book.editionBadge} ]
                  </p>
                  <h2 className="font-editorial text-[32px] leading-tight mt-1">{book.title}</h2>
                </div>
                <Link to={`/book/${book.slug}`} className="sp-pill text-[11px]">
                  <span>Mở sách đọc lý thuyết</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <CaseStudyShowcase caseStudies={book.caseStudies} />
              <VideoGuideShelf videos={book.videos} plateImageUrl={book.plateImageUrl} />
            </section>
          ))}
        </div>
      </div>
    </EditorialChrome>
  );
};
