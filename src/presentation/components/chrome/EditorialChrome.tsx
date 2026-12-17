import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Sun,
  Moon,
  Sparkles,
  Search,
  X,
  ChevronDown,
  BookOpen,
  Scale,
  Coffee,
  Copy,
  Check,
  QrCode,
} from 'lucide-react';
import { useAppContainer } from '@application/context/AppContainerContext';
import { searchKnowledgeBase } from '@domain/services/searchService';

interface EditorialChromeProps {
  currentBookTitle?: string;
  currentBookVolume?: string;
  onQuickOpenReader?: () => void;
  onQuickJumpQuiz?: () => void;
  children: React.ReactNode;
}

/**
 * Persistent Stripe Press editorial chrome:
 * - 2-tier split header (Wordmark | Progress & Legal Version Switcher + Sub-bar ESC/Theme)
 * - Horizontal clickable editorial book title marquee
 * - Pinned bottom bar with 2-column dark Site Menu Drawer ([▸] LIBRARY + SECTIONS)
 * - Signature dark slate + vivid mint editorial footer
 */
export const EditorialChrome: React.FC<EditorialChromeProps> = ({
  currentBookTitle,
  currentBookVolume,
  onQuickOpenReader,
  onQuickJumpQuiz,
  children,
}) => {
  const {
    books,
    mastery,
    surfaceMode,
    cycleSurfaceMode,
    legalLens,
    setLegalLens,
  } = useAppContainer();
  const location = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [lensDropdownOpen, setLensDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [kofiModalOpen, setKofiModalOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<'momo' | 'bidv' | null>(null);

  const handleCopyAccount = (field: 'momo' | 'bidv', value: string) => {
    void navigator.clipboard?.writeText(value);
    setCopiedField(field);
    window.setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2000);
  };

  const isHome = location.pathname === '/';

  useEffect(() => {
    setMenuOpen(false);
    setLensDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === 'Escape') {
        if (kofiModalOpen) setKofiModalOpen(false);
        else if (searchOpen) setSearchOpen(false);
        else if (menuOpen) setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [kofiModalOpen, menuOpen, searchOpen]);

  const searchHits = searchKnowledgeBase(books, searchQuery);

  const surfaceClass =
    surfaceMode === 'paper'
      ? 'sp-surface-paper'
      : surfaceMode === 'nocturne'
        ? 'sp-surface-nocturne'
        : 'sp-surface-foil';

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${surfaceClass}`}>
      {/* TOP 2-TIER EDITORIAL HEADER */}
      <header
        className="sticky top-0 z-30 backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--sp-bg) 86%, transparent)',
        }}
      >
        {/* Tier 1: Wordmark | Progress & Legal Version Selector */}
        <div className="px-4 sm:px-6 lg:px-8 pt-3 pb-2.5 flex items-center justify-between gap-4 border-b border-[var(--sp-border-strong)]">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="font-tech text-[13px] sm:text-[14px] tracking-[0.14em] uppercase font-medium hover:opacity-75 transition"
            >
              ĐẤU THẦU PRESS
            </Link>
            <span className="hidden md:inline-block font-tech text-[10px] tracking-[0.08em] uppercase px-2 py-0.5 rounded-full border border-[var(--sp-border)] opacity-75">
              CHXHCN VIỆT NAM
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 font-tech text-[11px] tracking-[0.06em] uppercase">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 hover:opacity-70 transition cursor-pointer"
              title="Tìm kiếm luật, điều khoản, ví dụ (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">[ TRA CỨU ]</span>
            </button>

            <Link
              to="/bai-tap"
              className="hover:opacity-70 transition"
              title="Trung tâm bài tập & tiến độ học tập"
            >
              [ TIẾN ĐỘ {mastery.overallCompletionPct}% ]
            </Link>

            {/* Legal Version Switcher (mirrors Stripe Press's VN ▾ selector!) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLensDropdownOpen((v) => !v)}
                className="inline-flex items-center gap-1 border-b border-dotted border-current pb-0.5 hover:opacity-75 transition cursor-pointer"
              >
                <span>{legalLens === 'current-2026' ? 'LUẬT 2026' : 'LUẬT 2027'}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {lensDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-[6px] bg-[#24202B] text-[#EFE6D0] border border-white/15 shadow-2xl p-2 z-50 normal-case tracking-normal font-body text-[12px]">
                  <p className="font-tech text-[10px] uppercase tracking-wider text-[#EFE6D0]/60 px-2.5 py-1.5">
                    [ CHẾ ĐỘ CHIẾU PHÁP LÝ ]
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setLegalLens('current-2026');
                      setLensDropdownOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded transition cursor-pointer ${
                      legalLens === 'current-2026' ? 'bg-white/12 text-white' : 'hover:bg-white/8'
                    }`}
                  >
                    <p className="font-medium">Hiện hành 2026 (Mặc định)</p>
                    <p className="text-[11px] opacity-70">Luật 22/2023 + NĐ 214/2025 + TT 79/2025</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLegalLens('upcoming-2027');
                      setLensDropdownOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded mt-1 transition cursor-pointer ${
                      legalLens === 'upcoming-2027' ? 'bg-emerald-500/20 text-emerald-200' : 'hover:bg-white/8'
                    }`}
                  >
                    <p className="font-medium">Lộ trình 01/03/2027 ★</p>
                    <p className="text-[11px] opacity-75">Nổi bật điểm mới Luật 60/2026/QH16</p>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tier 2: Editorial Subtitle | ESC Home + Foil/Paper/Nocturne Toggle */}
        <div className="px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4 border-b border-[var(--sp-border)]">
          <div className="flex items-center gap-4">
            <span className="sp-bracket opacity-85">[ TỦ SÁCH PHÁP LUẬT ĐẤU THẦU ]</span>
            <nav className="hidden lg:flex items-center gap-5 font-tech text-[11px] tracking-[0.06em] uppercase opacity-80">
              <Link to="/cap-nhat-luat" className="hover:opacity-100 hover:underline underline-offset-4">
                Cập nhật luật
              </Link>
              <Link to="/bai-tap" className="hover:opacity-100 hover:underline underline-offset-4">
                Bài tập kiểm tra
              </Link>
              <Link to="/video-minh-hoa" className="hover:opacity-100 hover:underline underline-offset-4">
                Video & Ví dụ
              </Link>
              <Link to="/kien-truc" className="hover:opacity-100 hover:underline underline-offset-4">
                Kiến trúc hệ thống
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {!isHome && (
              <Link
                to="/"
                className="sp-bracket hover:opacity-65 transition inline-flex items-center gap-1"
              >
                ← [ESC] TỦ SÁCH
              </Link>
            )}

            <button
              type="button"
              onClick={cycleSurfaceMode}
              title={`Chế độ nền: ${
                surfaceMode === 'foil'
                  ? 'Ánh kim buổi sáng (Foil)'
                  : surfaceMode === 'paper'
                    ? 'Giấy in lưu trữ'
                    : 'Đêm cổ điển (Nocturne)'
              }`}
              className="inline-flex items-center gap-1.5 font-tech text-[10px] tracking-[0.08em] uppercase opacity-80 hover:opacity-100 cursor-pointer"
            >
              {surfaceMode === 'foil' && <Sparkles className="w-4 h-4" />}
              {surfaceMode === 'paper' && <Sun className="w-4 h-4" />}
              {surfaceMode === 'nocturne' && <Moon className="w-4 h-4" />}
              <span className="hidden sm:inline">
                {surfaceMode === 'foil' ? 'Ánh kim' : surfaceMode === 'paper' ? 'Giấy in' : 'Đêm'}
              </span>
            </button>
          </div>
        </div>

        {/* Horizontal Clickable Editorial Title Marquee (iconic Stripe Press touch!) */}
        <div className="px-4 sm:px-6 lg:px-8 py-2.5 overflow-x-auto sp-marquee-scroll border-b border-[var(--sp-border)]">
          <div className="flex items-baseline gap-7 sm:gap-10 whitespace-nowrap">
            {books.map((b) => {
              const isActive = location.pathname === `/book/${b.slug}`;
              return (
                <Link
                  key={b.id}
                  to={`/book/${b.slug}`}
                  className={`group inline-flex items-baseline gap-1.5 transition ${
                    isActive ? 'opacity-100' : 'opacity-50 hover:opacity-95'
                  }`}
                >
                  <span
                    className={`font-editorial text-[24px] sm:text-[29px] leading-none tracking-[-0.01em] ${
                      isActive ? 'italic font-medium' : 'italic font-normal'
                    }`}
                  >
                    {b.shortTitle}
                  </span>
                  <sup className="font-editorial text-[11px] opacity-80">({b.volumeNumber})</sup>
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* MAIN PAGE CONTENT */}
      <main className="flex-1">{children}</main>

      {/* ICONIC STRIPE PRESS FOOTER (Dark Slate #383E4C + Vivid Mint #5BE3A8) */}
      <footer
        className="mt-16 px-4 sm:px-6 lg:px-8 pt-12 pb-24"
        style={{
          backgroundColor: 'var(--sp-footer-bg)',
          color: 'var(--sp-footer-fg)',
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="border-t border-[#5BE3A8]/35 pt-4">
            <p className="sp-bracket">[ THÔNG TIN XUẤT BẢN & SỨ MỆNH ]</p>
          </div>

          <p className="font-editorial text-[26px] sm:text-[34px] lg:text-[38px] leading-[1.2] max-w-4xl mt-7 font-normal">
            Đấu Thầu Press biên soạn và chuẩn hóa toàn bộ tri thức đấu thầu theo hệ thống pháp luật
            nước CHXHCN Việt Nam — kết hợp giữa tính chính xác của văn bản quy phạm pháp luật, ví dụ
            minh họa trực quan và bài tập thực chiến để mọi nhà thầu và chủ đầu tư làm đúng ngay từ
            lần đầu tiên.
          </p>

          {/* Newsletter + Subtle "Buy me a kofi" 2-Column Editorial Row */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Newsletter Update Subscription */}
            <div className="lg:col-span-7">
              <p className="sp-bracket">[ NHẬN BẢN TIN CẬP NHẬT PHÁP LUẬT ĐẤU THẦU ]</p>
              <p className="font-body text-[14px] mt-2 text-[#5BE3A8]/90 max-w-xl">
                Thông báo ngay khi có Nghị định, Thông tư hướng dẫn Luật Đấu thầu 60/2026/QH16 (hiệu
                lực 01/03/2027).
              </p>

              {subscribed ? (
                <div className="mt-4 py-3 px-4 rounded border border-[#5BE3A8]/50 bg-[#5BE3A8]/10 font-tech text-[12px] max-w-xl">
                  ✓ Đã đăng ký nhận bản tin pháp luật đấu thầu Việt Nam thành công!
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="mt-5 flex flex-col sm:flex-row sm:items-end gap-4 max-w-xl"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="tenban@doanhnghiep.vn"
                    className="flex-1 bg-transparent border-b border-[#5BE3A8]/55 pb-2 font-tech text-[14px] text-[#5BE3A8] placeholder:text-[#5BE3A8]/45 focus:outline-none focus:border-[#5BE3A8]"
                  />
                  <button
                    type="submit"
                    className="rounded-full border border-[#5BE3A8]/70 px-6 py-2 font-tech text-[12px] hover:bg-[#5BE3A8] hover:text-[#232934] transition cursor-pointer shrink-0"
                  >
                    + Đăng ký +
                  </button>
                </form>
              )}
            </div>

            {/* Right: Tasteful Editorial "Buy me a kofi" Corner */}
            <div className="lg:col-span-5 lg:border-l lg:border-dotted lg:border-[#5BE3A8]/30 lg:pl-8">
              <div className="flex items-center gap-2">
                <Coffee className="w-3.5 h-3.5 opacity-85" />
                <p className="sp-bracket">[ BUY ME A KOFI ]</p>
              </div>
              <p className="font-body text-[13.5px] mt-2 text-[#5BE3A8]/85 leading-relaxed">
                Nếu tủ sách giúp ích cho công việc hoặc kỳ thi của bạn, mời tác giả một tách cà phê
                nhỏ để tiếp tục cập nhật luật miễn phí.
              </p>

              <div className="mt-4 flex items-center gap-4">
                {/* Refined Miniature BIDV QR Tile (click to enlarge for easy scanning) */}
                <button
                  type="button"
                  onClick={() => setKofiModalOpen(true)}
                  title="Phóng to mã BIDV VietQR để quét nhanh"
                  className="group relative w-[76px] h-[76px] rounded-[6px] bg-white p-1.5 shrink-0 border border-[#5BE3A8]/40 shadow-md overflow-hidden cursor-pointer transition hover:scale-105"
                >
                  <img
                    src="/images/bidv-kofi-qr.jpg"
                    alt="Mã BIDV VietQR — NGUYEN TRONG PHU"
                    className="w-full h-full object-contain"
                  />
                  <span className="absolute inset-0 bg-[#1F242E]/75 text-[#5BE3A8] opacity-0 group-hover:opacity-100 transition flex items-center justify-center font-tech text-[9px] uppercase tracking-wider">
                    Phóng to
                  </span>
                </button>

                <div className="flex-1 min-w-0 space-y-2 font-tech text-[11px]">
                  <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-dotted border-[#5BE3A8]/25">
                    <div className="truncate">
                      <span className="opacity-65 mr-1.5">MOMO:</span>
                      <span className="font-medium tracking-wider">0838972219</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyAccount('momo', '0838972219')}
                      className="inline-flex items-center gap-1 text-[10px] opacity-80 hover:opacity-100 cursor-pointer shrink-0"
                    >
                      {copiedField === 'momo' ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Đã chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Chép</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-dotted border-[#5BE3A8]/25">
                    <div className="truncate">
                      <span className="opacity-65 mr-1.5">BIDV:</span>
                      <span className="font-medium tracking-wider">7290244605</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyAccount('bidv', '7290244605')}
                      className="inline-flex items-center gap-1 text-[10px] opacity-80 hover:opacity-100 cursor-pointer shrink-0"
                    >
                      {copiedField === 'bidv' ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Đã chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Chép</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setKofiModalOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[10.5px] underline underline-offset-4 opacity-90 hover:opacity-100 cursor-pointer"
                  >
                    <QrCode className="w-3 h-3" />
                    <span>Mở mã BIDV VietQR (NGUYEN TRONG PHU) ↗</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Dotted Footer Meta Row */}
          <div className="mt-14 pt-6 border-t border-dotted border-[#5BE3A8]/35 flex flex-col md:flex-row md:items-center justify-between gap-4 font-tech text-[11px] leading-relaxed">
            <div className="space-y-1 text-[#5BE3A8]/85">
              <p>© 2026 ĐẤU THẦU PRESS · Tủ sách Tri thức & Pháp luật Đấu thầu Việt Nam</p>
              <p>
                Đồng bộ dữ liệu đến 17/12/2026: Luật 22/2023 · Luật 90/2025 · NĐ 214/2025 · TT
                79/2025 · Luật 60/2026/QH16.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[#5BE3A8] shrink-0">
              <a
                href="https://muasamcong.mof.gov.vn"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:opacity-80 whitespace-nowrap"
              >
                muasamcong.mof.gov.vn ↗
              </a>
              <Link
                to="/cap-nhat-luat"
                className="underline underline-offset-4 hover:opacity-80 whitespace-nowrap"
              >
                Lộ trình Luật 2027
              </Link>
              <Link
                to="/kien-truc"
                className="underline underline-offset-4 hover:opacity-80 whitespace-nowrap"
              >
                Clean Architecture
              </Link>
              <button
                type="button"
                onClick={() => setKofiModalOpen(true)}
                className="inline-flex items-center gap-1 underline underline-offset-4 hover:opacity-80 whitespace-nowrap cursor-pointer"
              >
                <Coffee className="w-3 h-3" />
                <span>Buy me a kofi</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* PINNED BOTTOM BAR + 2-COLUMN DARK SITE MENU DRAWER (Exact Stripe Press Signature!) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between backdrop-blur-md bg-[var(--sp-bg)]/88 border-t border-[var(--sp-border-strong)] font-tech text-[11px] tracking-[0.06em] uppercase">
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="inline-flex items-center gap-2 hover:opacity-70 transition cursor-pointer"
        >
          <span className="font-semibold">[ {menuOpen ? '▾' : '▸'} ]</span>
          <span className="truncate max-w-[220px] sm:max-w-md">
            {currentBookTitle
              ? `${currentBookVolume ?? ''} · ${currentBookTitle}`
              : 'MỤC LỤC TỦ SÁCH ĐẤU THẦU'}
          </span>
        </button>

        <div className="flex items-center gap-3 sm:gap-5">
          {onQuickOpenReader ? (
            <button
              type="button"
              onClick={onQuickOpenReader}
              className="hover:opacity-70 transition cursor-pointer inline-flex items-center gap-1"
            >
              <span>MỞ SÁCH [+]</span>
            </button>
          ) : (
            <Link to={`/book/${books[0]?.slug ?? ''}`} className="hover:opacity-70 transition">
              BẮT ĐẦU HỌC [+]
            </Link>
          )}
          <span className="opacity-35 hidden sm:inline">|</span>
          {onQuickJumpQuiz ? (
            <button
              type="button"
              onClick={onQuickJumpQuiz}
              className="hidden sm:inline hover:opacity-70 transition cursor-pointer"
            >
              LÀM BÀI TẬP [+]
            </button>
          ) : (
            <Link to="/cap-nhat-luat" className="hidden sm:inline hover:opacity-70 transition">
              LUẬT MỚI 2027 [+]
            </Link>
          )}
        </div>
      </div>

      {/* FLOATING 2-COLUMN DARK SITE MENU DRAWER (matches step_40_shot_1.png!) */}
      {menuOpen && (
        <div className="fixed bottom-12 left-4 right-4 sm:right-auto sm:w-[680px] z-50 rounded-[6px] shadow-[0_24px_70px_rgba(0,0,0,0.55)] border border-white/15 overflow-hidden bg-[#26222E] text-[#EFE6D0] font-tech text-[11px] tracking-[0.05em]">
          <div className="grid grid-cols-1 sm:grid-cols-12">
            {/* Left Column: LIBRARY (All 6 Books) */}
            <div className="sm:col-span-7 border-b sm:border-b-0 sm:border-r border-white/15">
              <div className="px-4 py-2.5 border-b border-white/15 text-[#EFE6D0]/60 uppercase">
                TỦ SÁCH (06 TẬP CHUYÊN ĐỀ)
              </div>
              <div className="divide-y divide-dotted divide-white/15">
                {books.map((book) => {
                  const active = location.pathname === `/book/${book.slug}`;
                  return (
                    <Link
                      key={book.id}
                      to={`/book/${book.slug}`}
                      className={`flex items-center justify-between gap-2 px-4 py-2.5 uppercase transition ${
                        active
                          ? 'bg-white/12 text-white font-medium'
                          : 'hover:bg-white/8 text-[#EFE6D0]/90'
                      }`}
                    >
                      <span className="truncate">
                        [▸] {book.volumeNumber}: {book.shortTitle}
                      </span>
                      <span className="text-[10px] opacity-60 shrink-0">
                        {book.chapters.length}C
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right Column: SECTIONS & PORTALS */}
            <div className="sm:col-span-5 flex flex-col justify-between">
              <div>
                <div className="px-4 py-2.5 border-b border-white/15 text-[#EFE6D0]/60 uppercase">
                  CHUYÊN MỤC
                </div>
                <div className="divide-y divide-dotted divide-white/15">
                  <Link to="/" className="block px-4 py-2.5 hover:bg-white/8">
                    [ T ]Ủ SÁCH 3D TRANG CHỦ
                  </Link>
                  <Link to="/cap-nhat-luat" className="block px-4 py-2.5 hover:bg-white/8">
                    [ C ]ẬP NHẬT PHÁP LUẬT 2023–2027
                  </Link>
                  <Link to="/bai-tap" className="block px-4 py-2.5 hover:bg-white/8">
                    [ B ]ÀI KIỂM TRA TỔNG HỢP
                  </Link>
                  <Link to="/video-minh-hoa" className="block px-4 py-2.5 hover:bg-white/8">
                    [ V ]IDEO & VÍ DỤ THỰC TẾ
                  </Link>
                  <Link to="/kien-truc" className="block px-4 py-2.5 hover:bg-white/8">
                    [ K ]IẾN TRÚC CLEAN ARCHITECTURE
                  </Link>
                </div>
              </div>

              <div className="border-t border-white/15 px-4 py-3 bg-black/20">
                <p className="text-[10px] text-[#EFE6D0]/55 uppercase mb-1.5">CỔNG CHÍNH THỨC</p>
                <a
                  href="https://muasamcong.mof.gov.vn"
                  target="_blank"
                  rel="noreferrer"
                  className="block text-emerald-300 hover:underline"
                >
                  /MUASAMCONG.MOF.GOV.VN ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BUY ME A KOFI MODAL (High-Contrast Scannable BIDV VietQR + MoMo) */}
      {kofiModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/72 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setKofiModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Buy me a kofi — Ủng hộ tác giả"
        >
          <div
            className="w-full max-w-md rounded-[10px] bg-[#F7F5EE] text-[#1C1B19] border border-[#1C1B19]/25 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#1C1B19]/15 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Coffee className="w-4 h-4 opacity-80" />
                <span className="sp-bracket">[ BUY ME A KOFI · ỦNG HỘ TÁC GIẢ ]</span>
              </div>
              <button
                type="button"
                onClick={() => setKofiModalOpen(false)}
                aria-label="Đóng"
                className="p-1 rounded hover:bg-black/8 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="font-editorial italic text-[20px] leading-snug text-center text-[#1C1B19]/85">
                Cảm ơn bạn đã đồng hành cùng Đấu Thầu Press!
              </p>

              {/* High-contrast white frame for effortless banking-app QR scan */}
              <div className="rounded-[8px] bg-white p-3 border border-[#1C1B19]/15 shadow-inner flex items-center justify-center">
                <img
                  src="/images/bidv-kofi-qr.jpg"
                  alt="BIDV VietQR — NGUYEN TRONG PHU — 7290244605"
                  className="w-full max-w-[270px] h-auto object-contain"
                />
              </div>

              <div className="divide-y divide-dotted divide-[#1C1B19]/25 border-y border-dotted border-[#1C1B19]/25 font-tech text-[12px]">
                <div className="py-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] uppercase opacity-60">VÍ MOMO</p>
                    <p className="font-semibold tracking-wider text-[14px]">0838972219</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyAccount('momo', '0838972219')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#1C1B19]/45 px-3 py-1 text-[11px] hover:bg-[#1C1B19] hover:text-white transition cursor-pointer"
                  >
                    {copiedField === 'momo' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Đã chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Sao chép</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="py-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] uppercase opacity-60">BIDV · NGUYEN TRONG PHU</p>
                    <p className="font-semibold tracking-wider text-[14px]">7290244605</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyAccount('bidv', '7290244605')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#1C1B19]/45 px-3 py-1 text-[11px] hover:bg-[#1C1B19] hover:text-white transition cursor-pointer"
                  >
                    {copiedField === 'bidv' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Đã chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Sao chép</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* QUICK KNOWLEDGE SEARCH MODAL (Ctrl+K) */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-[8px] bg-[#F6F4EC] text-[#1C1B19] border border-[#1C1B19]/25 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#1C1B19]/20">
              <Search className="w-4 h-4 opacity-60" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tra cứu nhanh: chỉ định thầu, 214/2025, bảo đảm dự thầu, 60/2026, vượt giá..."
                className="flex-1 bg-transparent font-body text-[14px] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 rounded hover:bg-black/8 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              {!searchQuery.trim() ? (
                <div className="p-4 space-y-3">
                  <p className="sp-bracket opacity-60">[ GỢI Ý TRA CỨU NHANH ]</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'chỉ định thầu',
                      'bảo đảm dự thầu',
                      '60/2026',
                      '79/2025',
                      'quy trình 02',
                      'vượt giá',
                      'máy đặt',
                    ].map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setSearchQuery(term)}
                        className="sp-pill text-[11px]"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : searchHits.length === 0 ? (
                <p className="p-6 text-center font-body text-[14px] opacity-70">
                  Không tìm thấy mục nào khớp với “{searchQuery}”. Hãy thử từ khóa ngắn hơn (ví dụ:
                  “hợp đồng”, “ưu đãi”, “E-HSMT”).
                </p>
              ) : (
                <ul className="divide-y divide-dotted divide-[#1C1B19]/25">
                  {searchHits.map((hit, idx) => (
                    <li key={`${hit.bookSlug}-${idx}`}>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          navigate(`/book/${hit.bookSlug}`);
                        }}
                        className="w-full text-left px-3 py-3 hover:bg-black/5 rounded transition flex items-start gap-3 cursor-pointer"
                      >
                        {hit.type === 'case-study' ? (
                          <Scale className="w-4 h-4 mt-1 shrink-0 opacity-70" />
                        ) : (
                          <BookOpen className="w-4 h-4 mt-1 shrink-0 opacity-70" />
                        )}
                        <div>
                          <p className="font-tech text-[10px] uppercase tracking-wider opacity-60">
                            {hit.bookVolume} ·{' '}
                            {hit.type === 'book'
                              ? 'TẬP SÁCH'
                              : hit.type === 'chapter'
                                ? 'CHƯƠNG HỌC'
                                : 'VÍ DỤ MINH HỌA'}
                          </p>
                          <p className="font-body text-[14px] font-medium mt-0.5">{hit.title}</p>
                          <p className="font-body text-[12.5px] opacity-75 line-clamp-2 mt-0.5">
                            {hit.snippet}
                          </p>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
