import React, { useRef, useState } from 'react';
import { ZoomIn, ZoomOut, BookOpen, RotateCcw } from 'lucide-react';
import type { Book } from '@domain/entities/Book';
import { BookCoverMotifSvg } from './BookCoverMotifSvg';

interface Interactive3DBookProps {
  book: Book;
  onOpenReader: () => void;
  compact?: boolean;
}

const DEFAULT_ROTATION = { x: -7, y: 26 };

/**
 * Stripe Press-inspired interactive 3D Hardcover Book mounted over a painterly editorial plate.
 * - Clicking directly on the book opens the 2-page "Mở sách đọc" Spread Reader immediately.
 * - Dragging smoothly orbits the 3D hardcover (front, spine, recessed cream pages, back cover).
 * - Includes dynamic specular lighting, cast shadow, and circular magnifier loupe.
 */
export const Interactive3DBook: React.FC<Interactive3DBookProps> = ({
  book,
  onOpenReader,
  compact = false,
}) => {
  // Positive rotateY turns the left spine toward the viewer (+X -> -Z, -X -> +Z),
  // showing front jacket + crisp cloth spine on the left just like Nomad Letters!
  const [rotation, setRotation] = useState(DEFAULT_ROTATION);
  const [isDragging, setIsDragging] = useState(false);
  const [isHoveringBook, setIsHoveringBook] = useState(false);
  const [magnifierActive, setMagnifierActive] = useState(false);
  const [loupePos, setLoupePos] = useState({ x: 50, y: 50 });

  const dragStartRef = useRef<{
    x: number;
    y: number;
    rotX: number;
    rotY: number;
    moved: boolean;
    startedOnBook: boolean;
  } | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;

    const startedOnBook = Boolean(target.closest('[data-book3d-clickable="true"]'));
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rotX: rotation.x,
      rotY: rotation.y,
      moved: false,
      startedOnBook,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (magnifierActive && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      const xPct = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
      const yPct = Math.max(8, Math.min(92, ((e.clientY - rect.top) / rect.height) * 100));
      setLoupePos({ x: xPct, y: yPct });
    }

    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
      dragStartRef.current.moved = true;
    }

    // Dragging left/right orbits naturally around the vertical axis (-65° right page view to +160° spine & back view)
    const nextY = Math.max(-72, Math.min(165, dragStartRef.current.rotY + dx * 0.48));
    const nextX = Math.max(-24, Math.min(28, dragStartRef.current.rotX - dy * 0.34));
    setRotation({ x: nextX, y: nextY });
  };

  const handlePointerUp = () => {
    const drag = dragStartRef.current;
    setIsDragging(false);
    dragStartRef.current = null;

    // Clicking on the book (without dragging) directly opens the "Mở sách đọc" spread reader!
    if (drag && !drag.moved && (drag.startedOnBook || magnifierActive)) {
      onOpenReader();
    }
  };

  const resetAngle = () => setRotation(DEFAULT_ROTATION);

  const effectiveRotX = isHoveringBook && !isDragging ? rotation.x + 2 : rotation.x;
  const effectiveRotY = isHoveringBook && !isDragging ? rotation.y - 4 : rotation.y;

  const shadowOffsetX = Math.round(rotation.y * 0.52);
  const shadowOffsetY = Math.round(28 + rotation.x * 0.55);
  const sheenPos = Math.max(0, Math.min(100, 35 + rotation.y * 0.65));

  return (
    <div
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative w-full overflow-hidden rounded-[8px] select-none ${
        compact ? 'h-[470px] sm:h-[510px]' : 'h-[500px] lg:h-[calc(100vh-204px)] lg:min-h-[490px]'
      } ${isDragging ? 'cursor-grabbing' : magnifierActive ? 'cursor-zoom-in' : 'cursor-grab'}`}
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(28, 27, 25, 0.16)',
      }}
    >
      {/* Painterly Fine-Art Landscape Plate */}
      <img
        src={book.plateImageUrl}
        alt={`Tranh nền ấn bản ${book.title}`}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
        style={{
          transform: magnifierActive ? 'scale(1.08)' : 'scale(1.02)',
        }}
        draggable={false}
      />

      {/* Subtle atmospheric editorial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.03) 0%, rgba(18,16,14,0.26) 100%)',
        }}
      />

      {/* Top-right Controls: Angle Presets + Reset + Magnifier */}
      <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setRotation({ x: 8, y: -34 })}
          title="Xem cạnh trang giấy"
          className="h-8 px-2.5 rounded-full hidden sm:inline-flex items-center justify-center bg-black/30 text-white/92 hover:bg-black/55 backdrop-blur-sm border border-white/25 font-tech text-[9.5px] tracking-wider uppercase transition cursor-pointer"
        >
          Trang giấy
        </button>
        <button
          type="button"
          onClick={resetAngle}
          title="Đặt lại góc nhìn gáy & bìa sách 3D"
          className="h-8 w-8 rounded-full flex items-center justify-center bg-black/30 text-white/92 hover:bg-black/55 backdrop-blur-sm border border-white/25 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setMagnifierActive((v) => !v)}
          title={magnifierActive ? 'Tắt kính lúp soi bìa' : 'Bật kính lúp soi chi tiết'}
          className={`h-8 w-8 rounded-full flex items-center justify-center backdrop-blur-sm border transition cursor-pointer ${
            magnifierActive
              ? 'bg-white text-[#1C1B19] border-white'
              : 'bg-black/30 text-white/92 hover:bg-black/55 border-white/25'
          }`}
        >
          {magnifierActive ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
        </button>
      </div>

      {/* Top-left interaction cue */}
      <div className="absolute top-4 left-4 z-20 pointer-events-none">
        <span className="sp-bracket px-2.5 py-1 rounded-full bg-black/38 text-white/94 backdrop-blur-sm border border-white/20">
          NHẤP SÁCH ĐỂ ĐỌC · KÉO ĐỂ XOAY 3D
        </span>
      </div>

      {/* Interactive 3D Hardcover Book Centerpiece */}
      <div className="relative z-10 w-full h-full flex items-center justify-center book3d-scene">
        {/* Live cast drop shadow onto the painted plate */}
        <div
          className="absolute w-[235px] h-[350px] xl:w-[265px] xl:h-[390px] rounded-md pointer-events-none transition-transform duration-150"
          style={{
            background: 'rgba(12, 10, 8, 0.42)',
            filter: 'blur(26px)',
            transform: `translate(${shadowOffsetX}px, ${shadowOffsetY}px) scale(0.95)`,
          }}
        />

        <div
          data-book3d-clickable="true"
          role="button"
          tabIndex={0}
          aria-label={`Mở sách đọc: ${book.title}`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenReader();
            }
          }}
          onMouseEnter={() => setIsHoveringBook(true)}
          onMouseLeave={() => setIsHoveringBook(false)}
          className={`book3d-object ${isDragging ? 'is-dragging' : ''} ${
            !isDragging && !magnifierActive ? 'cursor-pointer' : ''
          }`}
          style={{
            transform: `rotateX(${effectiveRotX}deg) rotateY(${effectiveRotY}deg) scale(${
              magnifierActive ? 1.07 : isHoveringBook && !isDragging ? 1.025 : 1
            })`,
          }}
        >
          {/* 1. FRONT HARDCOVER OUTER JACKET */}
          <div
            className="book3d-face book3d-front flex flex-col justify-between"
            style={{
              backgroundColor: book.theme.coverBg,
              color: book.theme.coverInk,
            }}
          >
            {/* Debossed spine hinge groove */}
            <div className="book3d-crease" />

            {/* Subtle buckram cloth texture */}
            <div
              className="absolute inset-0 pointer-events-none opacity-22"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(45deg, rgba(255,255,255,0.08) 0, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 3px)',
              }}
            />

            {/* Dynamic specular lighting sheen responding to 3D orbit angle */}
            <div
              className="absolute inset-0 pointer-events-none z-10"
              style={{
                background: `linear-gradient(108deg, transparent ${sheenPos - 28}%, rgba(255,255,255,0.14) ${sheenPos}%, transparent ${sheenPos + 26}%)`,
              }}
            />

            {/* Top editorial typography header on jacket */}
            <div className="relative z-10 pl-8 pr-6 pt-7 pb-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-tech text-[9.5px] tracking-[0.14em] uppercase opacity-75">
                    {book.volumeNumber} · ĐẤU THẦU PRESS
                  </p>
                  <div
                    className="w-8 h-[1px] my-2.5"
                    style={{ backgroundColor: book.theme.coverInk, opacity: 0.45 }}
                  />
                </div>
                {/* Signature Foil Seal Emblem */}
                <div
                  className="w-8 h-9 rounded-[2px] flex items-center justify-center font-editorial italic text-base font-semibold shrink-0 shadow-sm"
                  style={{
                    backgroundColor: book.theme.coverInk,
                    color: book.theme.coverBg,
                  }}
                >
                  Đ
                </div>
              </div>

              <h3 className="font-editorial text-[25px] xl:text-[28px] leading-[1.08] font-medium tracking-[-0.01em] mt-1">
                {book.title}
              </h3>
              <p className="font-body text-[11px] leading-[1.45] opacity-80 mt-2 line-clamp-2">
                {book.editionBadge}
              </p>
            </div>

            {/* Bottom engraved artwork plate */}
            <div className="relative h-[50%] w-full overflow-hidden mt-auto">
              <BookCoverMotifSvg
                motif={book.theme.motif}
                ink={book.theme.coverInk}
                accent={book.theme.coverAccent}
              />
              {/* Bottom embossed legal code stamp */}
              <div className="absolute bottom-3 left-8 right-5 flex items-center justify-between text-[9px] font-tech tracking-[0.1em] uppercase">
                <span
                  className="px-2 py-0.5 rounded-[2px]"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    color: '#1C1B19',
                  }}
                >
                  {book.legalCitations[0]?.code}
                </span>
                <span
                  className="px-1.5 py-0.5 rounded-[2px]"
                  style={{
                    backgroundColor: 'rgba(0,0,0,0.48)',
                    color: '#FFFFFF',
                  }}
                >
                  VN · 2026
                </span>
              </div>
            </div>
          </div>

          {/* 2. FRONT COVER INNER ENDPAPER */}
          <div className="book3d-front-inner" />

          {/* 3. CLOTHBOUND SPINE (Exact seam at x = -W/2, facing left -X) */}
          <div
            className="book3d-spine flex flex-col items-center justify-between py-5 px-1"
            style={{
              backgroundColor: book.theme.spineBg,
              color: book.theme.spineInk,
            }}
          >
            {/* Curved spine cylindrical shading */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(0,0,0,0.22) 0%, rgba(255,255,255,0.16) 28%, transparent 56%, rgba(0,0,0,0.28) 100%)',
              }}
            />

            {/* Top decorative foil band */}
            <div className="relative z-10 flex flex-col items-center gap-2.5">
              <div
                className="w-6 h-[2px] rounded-full opacity-75"
                style={{ backgroundColor: book.theme.coverAccent }}
              />
              <span className="font-tech text-[8.5px] tracking-[0.12em] uppercase opacity-85 [writing-mode:vertical-rl]">
                {book.volumeNumber}
              </span>
            </div>

            <span className="relative z-10 font-editorial text-[14px] tracking-[0.03em] [writing-mode:vertical-rl] truncate max-h-[220px]">
              {book.shortTitle}
            </span>

            {/* Bottom crest + decorative foil band */}
            <div className="relative z-10 flex flex-col items-center gap-2">
              <span
                className="w-5 h-5 rounded-[2px] flex items-center justify-center font-editorial italic text-[11px] font-semibold"
                style={{
                  backgroundColor: book.theme.spineInk,
                  color: book.theme.spineBg,
                }}
              >
                Đ
              </span>
              <div
                className="w-6 h-[2px] rounded-full opacity-75"
                style={{ backgroundColor: book.theme.coverAccent }}
              />
            </div>
          </div>

          {/* 4. BACK COVER OUTER + INNER ENDPAPER */}
          <div
            className="book3d-face book3d-back p-7 flex flex-col justify-between"
            style={{
              backgroundColor: book.theme.spineBg,
              color: book.theme.spineInk,
            }}
          >
            <div>
              <p className="font-tech text-[10px] tracking-[0.12em] uppercase opacity-75">
                [ TÓM TẮT ẤN BẢN ]
              </p>
              <p className="font-body text-[12px] leading-[1.65] mt-4 opacity-90">
                {book.aboutScope}
              </p>
            </div>
            <div className="border-t border-current/25 pt-3 flex items-center justify-between font-tech text-[10px] opacity-80">
              <span>
                {book.chapters.length} CHƯƠNG · {book.quizQuestions.length} BÀI TẬP
              </span>
              <span>ĐẤU THẦU PRESS</span>
            </div>
          </div>
          <div className="book3d-back-inner" />

          {/* 5. RECESSED CREAM PAPER BLOCK EDGES (Right, Top, Bottom) */}
          <div className="book3d-pages-right" />
          <div className="book3d-pages-top" />
          <div className="book3d-pages-bottom" />
        </div>
      </div>

      {/* Circular Magnifier Loupe Overlay */}
      {magnifierActive && (
        <div
          className="absolute z-30 w-36 h-36 rounded-full border-2 border-white/90 pointer-events-none flex items-center justify-center shadow-2xl"
          style={{
            left: `${loupePos.x}%`,
            top: `${loupePos.y}%`,
            transform: 'translate(-50%, -50%)',
            backdropFilter: 'brightness(1.08) contrast(1.06)',
            background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, rgba(0,0,0,0.12) 100%)',
          }}
        >
          <span className="px-3 py-1 rounded-full bg-[#1C1B19]/90 text-white font-tech text-[11px] tracking-wider shadow">
            + Mở sách
          </span>
        </div>
      )}

      {/* Bottom Floating Open Reader CTA Pill */}
      <div className="absolute bottom-4 right-4 z-20">
        <button
          type="button"
          onClick={onOpenReader}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 bg-[#1C1B19]/90 text-[#F7F5EE] hover:bg-[#1C1B19] backdrop-blur-md border border-white/20 font-tech text-[11px] tracking-[0.06em] uppercase shadow-lg transition cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>+ Mở sách đọc +</span>
        </button>
      </div>
    </div>
  );
};
