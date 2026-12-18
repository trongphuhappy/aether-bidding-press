import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Book } from '@domain/entities/Book';

interface BookTitleCarouselProps {
  books: Book[];
  currentPath: string;
}

const AUTO_SCROLL_PX_PER_SEC = 24;
const DRAG_CLICK_THRESHOLD_PX = 6;

/**
 * Seamless infinite editorial book-title carousel:
 * - Glides slowly by default (pauses gracefully on hover so titles are effortless to click).
 * - Supports pointer press-and-drag scrubbing (mouse & touch) with soft momentum glide.
 * - Captures pointer ONLY after drag threshold (> 6px) so normal clicks always navigate cleanly.
 */
export const BookTitleCarousel: React.FC<BookTitleCarouselProps> = ({ books, currentPath }) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstSetRef = useRef<HTMLDivElement | null>(null);

  const offsetRef = useRef(0);
  const singleWidthRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isPointerDownRef = useRef(false);
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const velocityRef = useRef(0);

  const dragStartRef = useRef<{
    clientX: number;
    startOffset: number;
    lastX: number;
    lastTime: number;
  } | null>(null);

  const [isDraggingUI, setIsDraggingUI] = useState(false);

  const wrapOffset = (val: number, width: number): number => {
    if (width <= 0) return 0;
    return ((val % width) + width) % width;
  };

  // Measure one cycle width accurately on mount, book load & resize
  useEffect(() => {
    const measure = () => {
      if (firstSetRef.current) {
        singleWidthRef.current = firstSetRef.current.getBoundingClientRect().width;
      }
    };
    measure();

    const ro = new ResizeObserver(measure);
    if (firstSetRef.current) ro.observe(firstSetRef.current);
    return () => ro.disconnect();
  }, [books]);

  // Smooth requestAnimationFrame loop for gentle auto-scroll + post-drag inertia
  useEffect(() => {
    let rafId = 0;
    let prevTime = performance.now();

    const tick = (now: number) => {
      const dtSec = Math.min(0.05, Math.max(0, (now - prevTime) / 1000));
      prevTime = now;

      let width = singleWidthRef.current;
      if (width <= 0 && firstSetRef.current) {
        width = firstSetRef.current.getBoundingClientRect().width;
        singleWidthRef.current = width;
      }

      if (width > 0 && !isDraggingRef.current) {
        if (Math.abs(velocityRef.current) > 4) {
          offsetRef.current = wrapOffset(offsetRef.current + velocityRef.current * dtSec, width);
          velocityRef.current *= Math.pow(0.08, dtSec);
        } else {
          velocityRef.current = 0;
          if (!isHoveredRef.current) {
            offsetRef.current = wrapOffset(
              offsetRef.current + AUTO_SCROLL_PX_PER_SEC * dtSec,
              width,
            );
          }
        }
      }

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isPointerDownRef.current = true;
    isDraggingRef.current = false;
    didDragRef.current = false;
    velocityRef.current = 0;

    dragStartRef.current = {
      clientX: e.clientX,
      startOffset: offsetRef.current,
      lastX: e.clientX,
      lastTime: performance.now(),
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current || !dragStartRef.current) return;
    const dxTotal = e.clientX - dragStartRef.current.clientX;

    if (!didDragRef.current && Math.abs(dxTotal) > DRAG_CLICK_THRESHOLD_PX) {
      didDragRef.current = true;
      isDraggingRef.current = true;
      setIsDraggingUI(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer already released
      }
    }

    if (!didDragRef.current) return;

    const now = performance.now();
    const dt = Math.max(8, now - dragStartRef.current.lastTime);
    const dxStep = e.clientX - dragStartRef.current.lastX;
    velocityRef.current = (-dxStep / dt) * 1000;

    dragStartRef.current.lastX = e.clientX;
    dragStartRef.current.lastTime = now;

    const width = singleWidthRef.current;
    if (width > 0) {
      offsetRef.current = wrapOffset(dragStartRef.current.startOffset - dxTotal, width);
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      }
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;
    isDraggingRef.current = false;
    setIsDraggingUI(false);
    dragStartRef.current = null;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (didDragRef.current) {
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 0);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
    if (delta === 0) return;
    e.preventDefault();
    const width = singleWidthRef.current;
    if (width > 0) {
      offsetRef.current = wrapOffset(offsetRef.current + delta, width);
    }
  };

  if (books.length === 0) return null;

  const renderGroup = (copyIndex: number) => (
    <div
      key={copyIndex}
      ref={copyIndex === 0 ? firstSetRef : undefined}
      aria-hidden={copyIndex > 0}
      className="flex items-baseline gap-8 sm:gap-11 pr-8 sm:pr-11 shrink-0"
    >
      {books.map((b) => {
        const isActive = currentPath === `/book/${b.slug}`;
        return (
          <Link
            key={`${copyIndex}-${b.id}`}
            to={`/book/${b.slug}`}
            tabIndex={copyIndex === 0 ? 0 : -1}
            draggable={false}
            onClick={(e) => {
              if (didDragRef.current) {
                e.preventDefault();
                didDragRef.current = false;
              }
            }}
            className={`group inline-flex items-baseline gap-1.5 transition ${
              isActive ? 'opacity-100' : 'opacity-52 hover:opacity-95'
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
  );

  return (
    <div
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      title="Giữ chuột kéo trái/phải để lựa tựa sách · Nhấp để mở sách"
      className={`relative py-2.5 overflow-hidden border-b border-[var(--sp-border)] select-none touch-pan-y ${
        isDraggingUI ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{
        WebkitMaskImage:
          'linear-gradient(90deg, transparent 0%, black 3.5%, black 96.5%, transparent 100%)',
        maskImage:
          'linear-gradient(90deg, transparent 0%, black 3.5%, black 96.5%, transparent 100%)',
      }}
    >
      <div
        ref={trackRef}
        className="flex items-baseline whitespace-nowrap will-change-transform"
      >
        {renderGroup(0)}
        {renderGroup(1)}
        {renderGroup(2)}
      </div>
    </div>
  );
};
