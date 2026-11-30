import React, { useState, useEffect } from 'react';
import { InviteData } from '../types/invite';
import { AuspiciousMedallion } from './FloralAndMotifs';
import { Sparkles } from 'lucide-react';

interface VelvetBookCoverProps {
  data: InviteData;
  isOpening: boolean;
  onOpenBook: () => void;
}

export const VelvetBookCover: React.FC<VelvetBookCoverProps> = ({
  data,
  isOpening,
  onOpenBook,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoaded(true);
    }, 450);
    return () => clearTimeout(timer);
  }, []);

  // Use the best traditional close-up couple photo for the cover medallion
  const coverPortraitUrl =
    data.photos?.[1]?.url ||
    data.heroPhotoUrl ||
    '/assets/aistudio/IMG_20261130_184105_4e93bd8a.jpg';

  return (
    <div
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 py-10 select-none overflow-hidden"
      style={{
        // Fade out the cover stage background smoothly during the second half of the camera zoom
        background: isOpening
          ? 'transparent'
          : 'linear-gradient(180deg, #fdf8f4 0%, #f8e9e4 35%, #fdf6f0 70%, #f6e3dd 100%)',
        transition: 'background-color 900ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Soft ambient radial glow behind the 3D book */}
      <div
        className={`pointer-events-none absolute w-80 h-80 rounded-full blur-3xl transition-opacity duration-700 ${
          isOpening ? 'opacity-0' : 'opacity-50'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.45) 0%, rgba(110,31,47,0.2) 70%, transparent 100%)',
        }}
      />

      {/* Top Subtle Bengali & English Kicker */}
      <div
        className={`mb-6 text-center z-20 transition-all duration-500 ${
          isOpening ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
        }`}
      >
        <p className="font-bengali text-xs tracking-widest text-[#6e1f2f]/85 font-semibold">
          ॥ শ্রী গণেশায় নমঃ · শুভ আশীর্বাদ ও আংটি বদল ॥
        </p>
      </div>

      {/* 3D Perspective Stage — Smoothly zooms camera into the open book while cross-fading */}
      <div
        className="relative z-20 cursor-pointer group transition-all ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          perspective: '1500px',
          transitionDuration: '1250ms',
          transform: isOpening
            ? 'scale(1.26) translateY(8px)'
            : 'scale(1) translateY(0px)',
          opacity: isOpening ? 0 : 1,
          transitionDelay: isOpening ? '0ms, 380ms' : '0ms',
          transitionProperty: 'transform, opacity',
        }}
        onClick={() => {
          if (isLoaded && !isOpening) {
            onOpenBook();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label="Tap the 3D book to open Ring Ceremony invitation"
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && isLoaded && !isOpening) {
            e.preventDefault();
            onOpenBook();
          }
        }}
      >
        {/* Inside Arch Preview Page underneath the swinging cover (matches the First Page Arch Hero) */}
        <div className="absolute inset-0 rounded-r-2xl rounded-l-md bg-[#fdf6f0] border border-[#d4af37]/70 shadow-inner p-3 flex flex-col items-center justify-center text-center overflow-hidden">
          <div className="w-full h-full rounded-t-[130px] rounded-b-xl border border-[#d4af37]/60 px-4 py-5 flex flex-col items-center justify-center bg-gradient-to-b from-[#fdf8f4] via-[#f8e9e4]/60 to-[#fdf6f0]">
            <p className="font-bengali text-[10px] font-semibold text-[#6e1f2f]">
              {data.inviteHeadingBengali}
            </p>
            <AuspiciousMedallion
              className="w-16 h-16 my-2.5"
              photoUrl={data.heroPhotoUrl}
              photoAlt={`${data.groomName} & ${data.brideName}`}
            />
            <p className="font-serif-display text-xl text-[#6e1f2f] font-semibold">
              {data.groomName}
            </p>
            <span className="font-serif-display italic text-sm text-[#b8860b] my-0.5">
              &amp;
            </span>
            <p className="font-serif-display text-xl text-[#6e1f2f] font-semibold">
              {data.brideName}
            </p>
            <p className="text-[9px] tracking-widest uppercase text-[#8c584c] mt-2 font-semibold">
              Sunday · 6th Dec 2026
            </p>
          </div>
        </div>

        {/* 3D Wine-Velvet Book Cover */}
        <div
          className="relative w-[280px] sm:w-[305px] h-[405px] sm:h-[430px] rounded-r-2xl rounded-l-md wine-velvet-bg shadow-[0_25px_50px_-12px_rgba(70,16,27,0.65)] origin-left"
          style={{
            transformStyle: 'preserve-3d',
            transition: 'transform 1150ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 1150ms ease',
            transform: isOpening
              ? 'rotateY(-162deg)'
              : 'rotateY(-8deg) rotateX(3deg)',
          }}
        >
          {/* Book Spine Ridges on the left edge */}
          <div className="absolute top-0 bottom-0 left-0 w-5 rounded-l-md bg-gradient-to-r from-[#2e0810] via-[#591523] to-[#420e19] border-r border-[#d4af37]/30 flex flex-col justify-evenly py-8">
            <div className="w-full h-[2px] bg-[#d4af37]/40" />
            <div className="w-full h-[2px] bg-[#d4af37]/40" />
            <div className="w-full h-[2px] bg-[#d4af37]/40" />
            <div className="w-full h-[2px] bg-[#d4af37]/40" />
          </div>

          {/* Outer & Inner Gold Foil Frame Borders */}
          <div className="absolute inset-3.5 left-6 rounded-r-xl rounded-l-sm border-[1.5px] border-[#d4af37]/80 p-2 flex flex-col items-center justify-between">
            <div className="w-full h-full border border-[#d4af37]/45 rounded-r-lg p-4 flex flex-col items-center justify-between relative">
              {/* Ornate Gold Corner Flourishes */}
              <CornerFlourish className="absolute top-1.5 left-1.5 w-6 h-6" />
              <CornerFlourish className="absolute top-1.5 right-1.5 w-6 h-6 rotate-90" />
              <CornerFlourish className="absolute bottom-1.5 left-1.5 w-6 h-6 -rotate-90" />
              <CornerFlourish className="absolute bottom-1.5 right-1.5 w-6 h-6 rotate-180" />

              {/* Top Arch Ornament */}
              <div className="text-center pt-1.5">
                <div className="text-[10px] tracking-[0.25em] text-[#f3e5ab]/90 uppercase font-medium">
                  Ring Ceremony
                </div>
                <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mt-1.5" />
              </div>

              {/* Center Gold-Framed Couple Portrait Medallion on the Book Cover */}
              <div className="my-auto flex flex-col items-center">
                <div className="relative group-hover:scale-105 transition-transform duration-500">
                  <AuspiciousMedallion
                    className="w-24 h-24"
                    photoUrl={coverPortraitUrl}
                    photoAlt={`${data.groomName} & ${data.brideName}`}
                  />
                  {/* Small Golden Crown / Ring Crest Badge at bottom of circle */}
                  <div className=" -bottom-2 left-1/2 -translate-x-1/2 absolute px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#b8860b] via-[#f3e5ab] to-[#b8860b] text-[#3c0d17] text-[8.5px] font-bold tracking-widest uppercase shadow-md whitespace-nowrap">
                    06 · 12 · 2026
                  </div>
                </div>

                {/* Bengali Title */}
                <h1 className="font-bengali text-xl sm:text-2xl font-semibold gold-gradient-text mt-5 tracking-wide text-center leading-snug">
                  {data.bookTitleBengali}
                </h1>

                {/* English Title */}
                <p className="font-serif-display text-sm sm:text-base tracking-[0.18em] text-[#f3e5ab] mt-1 font-medium text-center">
                  {data.bookTitleEnglish}
                </p>

                {/* Subtitle */}
                <p className="text-[9px] tracking-[0.2em] text-[#d4af37]/90 uppercase mt-1.5 text-center">
                  {data.bookSubtitle}
                </p>
              </div>

              {/* Couple Monogram Footer on Book Cover */}
              <div className="text-center pb-1">
                <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/70 to-transparent mx-auto mb-1.5" />
                <p className="font-serif-display italic text-xs text-[#f3e5ab]/95 tracking-wider">
                  {data.groomName} &amp; {data.brideName}
                </p>
              </div>
            </div>
          </div>

          {/* Book Page Thickness Edge on the Right */}
          <div
            className="absolute top-2 bottom-2 -right-2 w-2 rounded-r-sm"
            style={{
              background:
                'repeating-linear-gradient(90deg, #fdf6f0 0px, #e6d5c3 1px, #fdf6f0 2px)',
              boxShadow: '2px 0 6px rgba(0,0,0,0.25)',
            }}
          />
        </div>
      </div>

      {/* Loader or "TAP THE BOOK TO OPEN" indicator */}
      <div
        className={`mt-9 flex flex-col items-center z-20 min-h-[56px] transition-all duration-500 ${
          isOpening ? 'opacity-0 translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'
        }`}
      >
        {!isLoaded ? (
          <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-[#6e1f2f] uppercase">
            <Sparkles className="w-4 h-4 animate-spin text-[#d4af37]" />
            <span>Preparing Invitation...</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={onOpenBook}
            className="group flex flex-col items-center gap-2 focus:outline-none"
          >
            <div className="w-8 h-8 rounded-full border border-[#d4af37] bg-white/80 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <div className="w-3 h-3 rounded-full bg-[#6e1f2f] animate-ping opacity-75 absolute" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#6e1f2f]" />
            </div>
            <span className="text-[11px] tracking-[0.24em] uppercase font-semibold text-[#6e1f2f]">
              Tap the book to open
            </span>
            <span className="font-bengali text-xs text-[#6e1f2f]/80">
              আমন্ত্রণপত্রটি খুলতে বইটির উপর স্পর্শ করুন
            </span>
          </button>
        )}
      </div>
    </div>
  );
};

const CornerFlourish: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M2 24 V6 C2 3.79 3.79 2 6 2 H24"
      stroke="#D4AF37"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M6 16 V8 C6 6.9 6.9 6 8 6 H16"
      stroke="#D4AF37"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <circle cx="5" cy="5" r="1.5" fill="#F3E5AB" />
  </svg>
);
