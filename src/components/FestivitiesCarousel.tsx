import React, { useState, useRef } from 'react';
import { CeremonyFunction } from '../types/invite';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface FestivitiesCarouselProps {
  functions: CeremonyFunction[];
}

export const FestivitiesCarousel: React.FC<FestivitiesCarouselProps> = ({
  functions,
}) => {
  const [activeIndex, setActiveIndex] = useState(1); // Start on main "The Ring Exchange" card in center
  const touchStartX = useRef<number | null>(null);

  const count = functions.length;
  const safeIndex = count > 0 ? ((activeIndex % count) + count) % count : 0;

  const handlePrev = () => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const handleNext = () => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > 40) handlePrev();
    if (diff < -40) handleNext();
    touchStartX.current = null;
  };

  if (count === 0) return null;

  return (
    <section
      className="relative w-full py-12 px-3 flex flex-col items-center text-center overflow-hidden select-none"
      aria-label="Ring Ceremony Schedule Carousel"
    >
      <p className="text-[10px] tracking-[0.26em] uppercase text-[#8c584c] font-semibold">
        RING CEREMONY MOMENTS · অনুষ্ঠান সূচি
      </p>
      <h2 className="font-serif-display text-3xl text-[#6e1f2f] font-semibold mt-1">
        Auspicious Celebrations
      </h2>
      <p className="font-bengali text-xs text-[#6e1f2f]/75 mt-1">
        কার্ডগুলি সোয়াইপ করে অনুষ্ঠানের পর্বগুলি দেখুন
      </p>

      {/* 3D Carousel Stage */}
      <div
        className="relative w-full max-w-[390px] h-[365px] mt-7 flex items-center justify-center"
        style={{ perspective: '1100px' }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {functions.map((fn, idx) => {
          // Determine relative position (-1 = left neighbor, 0 = active center, 1 = right neighbor)
          let offset = idx - safeIndex;
          if (count > 2) {
            if (offset > Math.floor(count / 2)) offset -= count;
            if (offset < -Math.floor(count / 2)) offset += count;
          }

          const isCenter = offset === 0;
          const isLeft = offset === -1;
          const isRight = offset === 1;
          const isVisible = isCenter || isLeft || isRight;

          if (!isVisible) return null;

          const translateX = isCenter ? '0px' : isLeft ? '-105px' : '105px';
          const scale = isCenter ? 1 : 0.84;
          const rotateY = isCenter ? '0deg' : isLeft ? '18deg' : '-18deg';
          const zIndex = isCenter ? 30 : 15;
          const isDarkCard = fn.iconType === 'rings';

          return (
            <div
              key={fn.id}
              onClick={() => setActiveIndex(idx)}
              role="button"
              tabIndex={0}
              aria-label={`${fn.titleEnglish} card`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIndex(idx);
                }
              }}
              className={`absolute w-[265px] h-[340px] rounded-3xl border-[1.5px] border-[#d4af37] shadow-[0_18px_40px_rgba(110,31,47,0.2)] overflow-hidden flex flex-col justify-between transition-all duration-500 ease-out cursor-pointer ${
                isCenter ? 'opacity-100 blur-0' : 'opacity-65 blur-[1.5px]'
              }`}
              style={{
                transform: `translate3d(${translateX}, 0, 0) scale(${scale}) rotateY(${rotateY})`,
                zIndex,
                background: isDarkCard ? '#5d1725' : '#fdf9f5',
              }}
            >
              {/* Top Blurred Illustrated Scene Backdrop */}
              <div
                className="relative h-40 w-full overflow-hidden flex items-center justify-center"
                style={{ background: fn.themeBg }}
              >
                <IllustratedFunctionScene iconType={fn.iconType} />
                {/* Soft bottom curve wave */}
                <div
                  className=" -bottom-5 left-1/2 -translate-x-1/2 absolute w-12 h-12 rounded-full border border-[#d4af37]/60 bg-white shadow-md flex items-center justify-center z-20"
                >
                  <FunctionAnimatedBadgeIcon iconType={fn.iconType} />
                </div>
              </div>

              {/* Card Details Content */}
              <div
                className={`pt-8 pb-6 px-4 flex-1 flex flex-col items-center justify-center text-center ${
                  isDarkCard ? 'text-[#fdf6f0]' : 'text-[#2c1810]'
                }`}
              >
                {fn.dayAndDate && (
                  <p
                    className={`text-[9.5px] tracking-[0.18em] uppercase font-semibold ${
                      isDarkCard ? 'text-[#f3e5ab]' : 'text-[#8c584c]'
                    }`}
                  >
                    {fn.dayAndDate}
                  </p>
                )}
                <h3
                  className={`font-serif-display text-2xl font-semibold mt-1 leading-tight ${
                    isDarkCard ? 'text-[#f3e5ab]' : 'text-[#6e1f2f]'
                  }`}
                >
                  {fn.titleEnglish}
                </h3>
                <p
                  className={`font-bengali text-sm font-medium mt-0.5 ${
                    isDarkCard ? 'text-white/90' : 'text-[#6e1f2f]/85'
                  }`}
                >
                  {fn.titleBengali}
                </p>
                <p
                  className={`text-xs mt-2.5 font-medium leading-snug ${
                    isDarkCard ? 'text-[#fdf6f0]/80' : 'text-[#5c3327]'
                  }`}
                >
                  {fn.venue}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Arrows & Dots */}
      {count > 1 && (
        <div className="mt-4 flex items-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous ceremony event"
            className="w-11 h-11 rounded-full border border-[#d4af37]/80 bg-white/80 hover:bg-[#6e1f2f] text-[#6e1f2f] hover:text-white flex items-center justify-center shadow-sm transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {functions.map((fn, idx) => (
              <button
                key={fn.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select ${fn.titleEnglish}`}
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
            aria-label="Next ceremony event"
            className="w-11 h-11 rounded-full border border-[#d4af37]/80 bg-white/80 hover:bg-[#6e1f2f] text-[#6e1f2f] hover:text-white flex items-center justify-center shadow-sm transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
};

const IllustratedFunctionScene: React.FC<{
  iconType: CeremonyFunction['iconType'];
}> = ({ iconType }) => {
  if (iconType === 'rings') {
    return (
      <svg viewBox="0 0 260 150" className="w-full h-full">
        {/* Soft blurred royal arch & fairy lights */}
        <circle cx="50" cy="35" r="18" fill="#f3e5ab" opacity="0.22" />
        <circle cx="210" cy="40" r="22" fill="#f3e5ab" opacity="0.18" />
        <circle cx="130" cy="25" r="12" fill="#ffd166" opacity="0.3" />
        <path
          d="M35 150 V75 C35 30, 225 30, 225 75 V150"
          stroke="#d4af37"
          strokeWidth="2"
          fill="none"
          opacity="0.5"
        />
        {/* Glowing Interlocking Golden Rings Illustration */}
        <circle
          cx="112"
          cy="82"
          r="24"
          stroke="#f3e5ab"
          strokeWidth="4.5"
          fill="none"
        />
        <circle
          cx="148"
          cy="82"
          r="24"
          stroke="#d4af37"
          strokeWidth="4.5"
          fill="none"
        />
        <polygon points="112,46 120,54 112,60 104,54" fill="#fff3b0" />
      </svg>
    );
  }

  if (iconType === 'ashirwad') {
    return (
      <svg viewBox="0 0 260 150" className="w-full h-full">
        {/* Warm Marigold garlands & brass Diya lamps */}
        <circle cx="70" cy="40" r="24" fill="#fb8500" opacity="0.25" />
        <circle cx="190" cy="45" r="26" fill="#ffb703" opacity="0.28" />
        <path
          d="M0 20 Q65 55 130 20 Q195 55 260 20"
          stroke="#e76f51"
          strokeWidth="5"
          strokeDasharray="6 6"
          fill="none"
        />
        {/* Brass Mangalik Kalash & Diya */}
        <path
          d="M100 95 Q130 122 160 95 Z"
          fill="#b8860b"
        />
        <path
          d="M130 62 C138 75, 138 88, 130 93 C122 88, 122 75, 130 62 Z"
          fill="#ff9f1c"
        />
        <circle cx="130" cy="80" r="5" fill="#fff3b0" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 150" className="w-full h-full">
      {/* Royal Chandelier & Celebration Toast */}
      <circle cx="130" cy="35" r="32" fill="#d4af37" opacity="0.22" />
      <circle cx="65" cy="70" r="18" fill="#b56576" opacity="0.25" />
      <circle cx="195" cy="70" r="18" fill="#b56576" opacity="0.25" />
      <path
        d="M90 15 Q130 55 170 15"
        stroke="#d4af37"
        strokeWidth="2"
        fill="none"
      />
      {/* Two festive goblets */}
      <path d="M112 65 L122 92 L104 92 Z" fill="#6e1f2f" opacity="0.85" />
      <path d="M148 65 L156 92 L138 92 Z" fill="#6e1f2f" opacity="0.85" />
      <circle cx="130" cy="55" r="3" fill="#d4af37" />
    </svg>
  );
};

const FunctionAnimatedBadgeIcon: React.FC<{
  iconType: CeremonyFunction['iconType'];
}> = ({ iconType }) => {
  if (iconType === 'rings') {
    return (
      <svg viewBox="0 0 36 36" className="w-6 h-6 animate-pulse">
        <circle cx="14" cy="20" r="7" stroke="#6e1f2f" strokeWidth="2.2" fill="none" />
        <circle cx="22" cy="20" r="7" stroke="#b8860b" strokeWidth="2.2" fill="none" />
        <polygon points="14,9 17,12 14,14 11,12" fill="#d4af37" />
      </svg>
    );
  }
  if (iconType === 'ashirwad') {
    return (
      <svg viewBox="0 0 36 36" className="w-6 h-6">
        <path d="M9 22 Q18 30 27 22 Z" fill="#b8860b" />
        <path d="M18 10 C21 15, 21 20, 18 22 C15 20, 15 15, 18 10 Z" fill="#fb8500" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="w-6 h-6">
      <path d="M12 11 H17 L16 20 H13 Z" fill="#6e1f2f" />
      <path d="M19 11 H24 L23 20 H20 Z" fill="#b8860b" />
      <path d="M14.5 20 V26 M21.5 20 V26 M12 26 H24" stroke="#6e1f2f" strokeWidth="1.6" />
    </svg>
  );
};
