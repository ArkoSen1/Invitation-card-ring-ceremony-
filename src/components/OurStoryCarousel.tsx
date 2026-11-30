import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { StoryPhoto } from '../types/invite';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react';

interface OurStoryCarouselProps {
  photos: StoryPhoto[];
  coupleTitle: string;
}

export const OurStoryCarousel: React.FC<OurStoryCarouselProps> = ({
  photos,
  coupleTitle,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomScale, setZoomScale] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const panStartRef = useRef<{ x: number; y: number; originX: number; originY: number } | null>(null);

  const count = photos.length;
  const safeIndex = count > 0 ? ((activeIndex % count) + count) % count : 0;

  const resetZoom = () => {
    setZoomScale(1);
    setPanOffset({ x: 0, y: 0 });
  };

  const handlePrev = () => {
    if (count <= 1) return;
    resetZoom();
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const handleNext = () => {
    if (count <= 1) return;
    resetZoom();
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (zoomScale > 1) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (zoomScale > 1 || touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > 40) handlePrev();
    if (diff < -40) handleNext();
    touchStartX.current = null;
  };

  const openLightboxAt = (idx: number) => {
    setActiveIndex(idx);
    resetZoom();
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    resetZoom();
  };

  const handleZoomIn = () => {
    setZoomScale((prev) => Math.min(3, Number((prev + 0.5).toFixed(1))));
  };

  const handleZoomOut = () => {
    setZoomScale((prev) => {
      const next = Math.max(1, Number((prev - 0.5).toFixed(1)));
      if (next === 1) setPanOffset({ x: 0, y: 0 });
      return next;
    });
  };

  const handleToggleDoubleTapZoom = () => {
    if (zoomScale > 1) {
      resetZoom();
    } else {
      setZoomScale(2);
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (zoomScale <= 1) return;
    setIsPanning(true);
    panStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      originX: panOffset.x,
      originY: panOffset.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isPanning || !panStartRef.current || zoomScale <= 1) return;
    const dx = e.clientX - panStartRef.current.x;
    const dy = e.clientY - panStartRef.current.y;
    setPanOffset({
      x: Math.max(-220, Math.min(220, panStartRef.current.originX + dx)),
      y: Math.max(-220, Math.min(220, panStartRef.current.originY + dy)),
    });
  };

  const handlePointerUp = () => {
    setIsPanning(false);
    panStartRef.current = null;
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === '+' || e.key === '=') handleZoomIn();
      if (e.key === '-') handleZoomOut();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, count]);

  if (count === 0) return null;

  const currentPhoto = photos[safeIndex];

  return (
    <section
      className="relative w-full py-12 px-4 flex flex-col items-center text-center select-none overflow-hidden"
      aria-label="Our Story Photo Carousel"
    >
      <p className="text-[10px] tracking-[0.26em] uppercase text-[#8c584c] font-semibold">
        OUR STORY · আমাদের গল্প
      </p>
      <h2 className="font-serif-display text-3xl text-[#6e1f2f] font-semibold mt-1">
        Moments of Togetherness
      </h2>
      <p className="font-bengali text-xs text-[#6e1f2f]/75 mt-1">
        আমাদের কিছু প্রিয় মুহূর্ত · Tap any photo to view full-screen
      </p>

      {/* 3D Photo Carousel Viewport */}
      <div
        className="relative w-full max-w-[380px] h-[390px] mt-7 flex items-center justify-center"
        style={{ perspective: '1200px' }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {photos.map((photo, idx) => {
          let offset = idx - safeIndex;
          if (count > 2) {
            if (offset > Math.floor(count / 2)) offset -= count;
            if (offset < -Math.floor(count / 2)) offset += count;
          }

          const isCenter = offset === 0;
          const isLeft = offset === -1;
          const isRight = offset === 1;
          if (!isCenter && !isLeft && !isRight) return null;

          const translateX = isCenter ? '0px' : isLeft ? '-88px' : '88px';
          const scale = isCenter ? 1 : 0.82;
          const rotateY = isCenter ? '0deg' : isLeft ? '16deg' : '-16deg';
          const zIndex = isCenter ? 30 : 10;

          return (
            <div
              key={photo.id}
              onClick={() => openLightboxAt(idx)}
              role="button"
              tabIndex={0}
              aria-label={`Open ${photo.captionEnglish} in full-screen lightbox`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openLightboxAt(idx);
                }
              }}
              className={`group absolute w-[265px] h-[365px] rounded-3xl p-2 bg-[#fdf8f2] border-[1.5px] border-[#d4af37] shadow-[0_18px_40px_rgba(110,31,47,0.2)] transition-all duration-500 ease-out cursor-zoom-in overflow-hidden ${
                isCenter ? 'opacity-100 blur-0' : 'opacity-60 blur-[1.5px]'
              }`}
              style={{
                transform: `translate3d(${translateX}, 0, 0) scale(${scale}) rotateY(${rotateY})`,
                zIndex,
              }}
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#4c121e]">
                {!failedIds[photo.id] && photo.url ? (
                  <img
                    src={photo.url}
                    alt={photo.captionEnglish || coupleTitle}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedIds((prev) => ({ ...prev, [photo.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full wine-velvet-bg flex flex-col items-center justify-center p-6 text-center text-[#f3e5ab]">
                    <Heart className="w-10 h-10 text-[#d4af37] mb-3" />
                    <p className="font-serif-display text-lg">{coupleTitle}</p>
                  </div>
                )}

                {/* Top-Right Fullscreen Zoom Affordance Badge */}
                <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/45 backdrop-blur-xs border border-[#d4af37]/60 text-[#f3e5ab] flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-[#6e1f2f] transition-all">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                {/* Measured Gradient Scrim for 4.5:1 Caption Contrast */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent pt-12 pb-4 px-4 text-center">
                  <p className="font-bengali text-xs text-[#f3e5ab] font-medium leading-snug">
                    {photo.captionBengali}
                  </p>
                  <p className="text-[11px] text-white/95 font-medium mt-0.5 leading-snug">
                    {photo.captionEnglish}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Caption Summary & Carousel Controls */}
      <div className="mt-4 flex flex-col items-center">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photo"
            className="w-11 h-11 rounded-full border border-[#d4af37]/80 bg-white/80 hover:bg-[#6e1f2f] text-[#6e1f2f] hover:text-white flex items-center justify-center shadow-sm transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {photos.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View photo ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === safeIndex
                    ? 'w-7 bg-[#6e1f2f]'
                    : 'w-2.5 bg-[#d4af37]/60 hover:bg-[#d4af37]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photo"
            className="w-11 h-11 rounded-full border border-[#d4af37]/80 bg-white/80 hover:bg-[#6e1f2f] text-[#6e1f2f] hover:text-white flex items-center justify-center shadow-sm transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {currentPhoto && (
          <button
            type="button"
            onClick={() => openLightboxAt(safeIndex)}
            className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] text-[#6e1f2f] hover:underline font-semibold"
          >
            <ZoomIn className="w-3.5 h-3.5 text-[#b8860b]" />
            <span>
              Photo {safeIndex + 1} of {count} · Tap to Zoom Full-Screen
            </span>
          </button>
        )}
      </div>

      {/* =====================================================================
          FULL-SCREEN LIGHTBOX ZOOM MODAL (Rendered via Portal to document.body)
      ====================================================================== */}
      {lightboxOpen &&
        currentPhoto &&
        createPortal(
          <div
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col justify-between select-none"
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen photo lightbox"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Top Lightbox Toolbar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-gradient-to-b from-black/80 to-transparent border-b border-[#d4af37]/25 z-20">
              <div className="text-left">
                <p className="font-serif-display text-sm sm:text-base text-[#f3e5ab] font-semibold">
                  {coupleTitle}
                </p>
                <p className="text-[11px] text-white/70 tabular-nums">
                  Photo {safeIndex + 1} of {count} · {Math.round(zoomScale * 100)}%
                </p>
              </div>

              {/* Zoom & Close Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoomScale <= 1}
                  aria-label="Zoom out"
                  className="w-11 h-11 rounded-full border border-[#d4af37]/50 bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white flex items-center justify-center transition-colors"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoomScale >= 3}
                  aria-label="Zoom in"
                  className="w-11 h-11 rounded-full border border-[#d4af37]/50 bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white flex items-center justify-center transition-colors"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>

                {zoomScale > 1 && (
                  <button
                    type="button"
                    onClick={resetZoom}
                    aria-label="Reset zoom"
                    className="w-11 h-11 rounded-full border border-[#d4af37]/50 bg-white/10 hover:bg-white/20 text-[#f3e5ab] flex items-center justify-center transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close full-screen photo view"
                  className="w-11 h-11 rounded-full border border-[#d4af37] bg-[#6e1f2f] hover:bg-[#8a283c] text-white flex items-center justify-center shadow-lg transition-colors ml-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Center Zoomable & Pannable Image Viewport */}
            <div
              className="relative flex-1 w-full flex items-center justify-center overflow-hidden px-3 sm:px-14"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  closeLightbox();
                }
              }}
            >
              {/* Left Prev Button */}
              {count > 1 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photo"
                  className="absolute left-3 sm:left-6 z-20 w-11 h-11 rounded-full border border-[#d4af37]/70 bg-black/60 hover:bg-[#6e1f2f] text-[#f3e5ab] flex items-center justify-center shadow-lg transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              {/* Image Wrapper with Zoom & Drag-to-Pan */}
              <div
                onDoubleClick={handleToggleDoubleTapZoom}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`relative max-w-full max-h-[72vh] rounded-2xl border-2 border-[#d4af37]/80 shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden bg-[#2b0910] transition-transform ${
                  isPanning ? 'duration-0 cursor-grabbing' : 'duration-200 ease-out'
                } ${zoomScale > 1 ? 'cursor-grab' : 'cursor-zoom-in'}`}
                style={{
                  transform: `translate3d(${panOffset.x}px, ${panOffset.y}px, 0) scale(${zoomScale})`,
                  touchAction: zoomScale > 1 ? 'none' : 'pan-y',
                }}
              >
                {!failedIds[currentPhoto.id] && currentPhoto.url ? (
                  <img
                    src={currentPhoto.url}
                    alt={currentPhoto.captionEnglish || coupleTitle}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="max-h-[72vh] w-auto max-w-[90vw] sm:max-w-[75vw] object-contain block select-none"
                  />
                ) : (
                  <div className="w-72 h-96 wine-velvet-bg flex flex-col items-center justify-center p-6 text-center text-[#f3e5ab]">
                    <Heart className="w-12 h-12 text-[#d4af37] mb-3" />
                    <p className="font-serif-display text-xl">{coupleTitle}</p>
                  </div>
                )}
              </div>

              {/* Right Next Button */}
              {count > 1 && (
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photo"
                  className="absolute right-3 sm:right-6 z-20 w-11 h-11 rounded-full border border-[#d4af37]/70 bg-black/60 hover:bg-[#6e1f2f] text-[#f3e5ab] flex items-center justify-center shadow-lg transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>

            {/* Bottom Caption & Thumbnail Strip */}
            <div className="px-4 py-4 bg-gradient-to-t from-black/90 via-black/75 to-transparent border-t border-[#d4af37]/25 flex flex-col items-center text-center z-20">
              <p className="font-bengali text-sm sm:text-base text-[#f3e5ab] font-medium">
                {currentPhoto.captionBengali}
              </p>
              <p className="text-xs sm:text-sm text-white/90 mt-0.5 max-w-lg">
                {currentPhoto.captionEnglish}
              </p>

              {/* Thumbnail Strip for instant switching */}
              <div className="mt-3 flex items-center justify-center gap-2.5 overflow-x-auto max-w-full py-1 px-2">
                {photos.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => {
                      resetZoom();
                      setActiveIndex(idx);
                    }}
                    aria-label={`Select photo ${idx + 1}`}
                    className={`relative w-12 h-14 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      idx === safeIndex
                        ? 'border-[#d4af37] scale-110 shadow-[0_0_12px_rgba(212,175,55,0.6)]'
                        : 'border-white/25 opacity-60 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={thumb.url}
                      alt={thumb.captionEnglish}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
