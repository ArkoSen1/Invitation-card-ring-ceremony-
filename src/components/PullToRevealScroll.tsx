import React, { useState, useEffect, useRef } from 'react';
import { InviteData } from '../types/invite';
import { AuspiciousMedallion } from './FloralAndMotifs';
import { CalendarPlus, Hand } from 'lucide-react';

interface PullToRevealScrollProps {
  data: InviteData;
  onRevealBurst: () => void;
}

export const PullToRevealScroll: React.FC<PullToRevealScrollProps> = ({
  data,
  onRevealBurst,
}) => {
  const [pullProgress, setPullProgress] = useState(0); // 0 to 100
  const [isRevealed, setIsRevealed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const startYRef = useRef<number | null>(null);
  const startProgressRef = useRef<number>(0);

  // Live countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    days: 83,
    hours: 5,
    minutes: 11,
    seconds: 58,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const target = new Date(data.eventFullDateISO).getTime();
      const now = Date.now();
      const diff = Math.max(0, target - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [data.eventFullDateISO]);

  const completeReveal = () => {
    setPullProgress(100);
    if (!isRevealed) {
      setIsRevealed(true);
      onRevealBurst();
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (isRevealed) return;
    setIsDragging(true);
    startYRef.current = e.clientY;
    startProgressRef.current = pullProgress;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || startYRef.current === null || isRevealed) return;
    const deltaY = e.clientY - startYRef.current;
    const nextProgress = Math.min(100, Math.max(0, startProgressRef.current + (deltaY / 170) * 100));
    setPullProgress(nextProgress);
    if (nextProgress >= 85) {
      setIsDragging(false);
      completeReveal();
    }
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (pullProgress >= 45) {
      completeReveal();
    } else {
      // If user tapped instead of dragging far, also reveal smoothly for accessibility
      completeReveal();
    }
  };

  const handleAddToCalendar = () => {
    const startDate = new Date(data.eventFullDateISO);
    const validStart = isNaN(startDate.getTime())
      ? new Date(Date.now() + 30 * 86400000)
      : startDate;
    const endDate = new Date(validStart.getTime() + 4 * 60 * 60 * 1000);

    const formatICSDate = (d: Date) =>
      d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const title = `Ring Ceremony & Ashirwad: ${data.groomName} & ${data.brideName}`;
    const description = `${data.inviteHeadingBengali} — ${data.muhuratTimeLine} at ${data.venueName}, ${data.venueAddress}`;

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `DTSTART:${formatICSDate(validStart)}`,
      `DTEND:${formatICSDate(endDate)}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${data.venueName}, ${data.venueAddress}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.groomName}-${data.brideName}-Ring-Ceremony.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Calculate dynamic unrolled height from 28px (rolled) to 285px (fully unrolled)
  const scrollHeight = 28 + (pullProgress / 100) * 265;

  return (
    <section
      id="save-the-date-section"
      className="relative w-full py-14 px-4 flex flex-col items-center text-center select-none"
      aria-label="Save the Date Pull to Reveal"
    >
      {/* Top Heading (Matching Page 1 bottom 4-panel sequence in PDF) */}
      <p className="text-[10px] tracking-[0.28em] uppercase text-[#8c584c] font-semibold">
        SAVE THE DATE · শুভ দিনক্ষণ
      </p>
      <h2 className="font-serif-display text-3xl sm:text-4xl text-[#6e1f2f] font-semibold mt-1">
        Pull to Reveal
      </h2>
      <p className="font-bengali text-xs text-[#6e1f2f]/75 mt-1">
        শুভ আংটি বদলের তারিখ দেখতে নিচের ট্যাসেলটি টানুন বা স্পর্শ করুন
      </p>

      {/* Golden Scroll Assembly */}
      <div className="relative w-full max-w-[335px] mt-7 flex flex-col items-center">
        {/* Top Ornate Golden Rod */}
        <GoldenScrollRod />

        {/* Unrolling Parchment Scroll Body */}
        <div
          className="relative w-[88%] overflow-hidden bg-gradient-to-b from-[#f9ebd9] via-[#fdf8f2] to-[#f7e5ce] border-x-2 border-[#d4af37] shadow-[0_14px_30px_rgba(110,31,47,0.14)] transition-all duration-300 ease-out"
          style={{ height: `${scrollHeight}px` }}
        >
          {/* Inner Gold Border & Corner Roses */}
          <div className="absolute inset-2 border border-[#d4af37]/60 rounded-sm p-4 flex flex-col items-center justify-center">
            {/* Subtle Corner Rose Flourishes */}
            <div className="absolute top-1.5 left-1.5 w-3 h-3 rounded-full bg-[#e5989b]/50" />
            <div className="absolute top-1.5 right-1.5 w-3 h-3 rounded-full bg-[#e5989b]/50" />
            <div className="absolute bottom-1.5 left-1.5 w-3 h-3 rounded-full bg-[#e5989b]/50" />
            <div className="absolute bottom-1.5 right-1.5 w-3 h-3 rounded-full bg-[#e5989b]/50" />

            <AuspiciousMedallion
              className="w-11 h-11 mb-1 shrink-0"
              photoUrl={data.photos?.[2]?.url || data.heroPhotoUrl}
              photoAlt={`${data.groomName} & ${data.brideName}`}
            />

            <p className="text-[10px] tracking-[0.24em] uppercase text-[#8c584c] font-semibold">
              {data.eventDayOfWeek}
            </p>

            {/* Big Date Numeral (Like "12 February 2027" in PDF) */}
            <div className="font-serif-display text-5xl font-bold text-[#6e1f2f] leading-none mt-1.5">
              {data.eventDayNumber}
            </div>

            <div className="font-serif-display italic text-xl text-[#6e1f2f] font-medium mt-1">
              {data.eventMonthYear}
            </div>

            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent my-2.5" />

            <p className="text-[11px] text-[#5c3327] font-medium leading-snug max-w-[230px]">
              {data.muhuratTimeLine}
            </p>
            <p className="text-[10.5px] text-[#8c584c] mt-0.5 font-semibold">
              {data.venueName}
            </p>
          </div>
        </div>

        {/* Bottom Golden Rod that moves down as scroll unrolls */}
        <GoldenScrollRod />

        {/* Hanging Crimson & Gold Tassel (Draggable & Tappable) */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onClick={completeReveal}
          role="button"
          tabIndex={0}
          aria-label="Pull or tap tassel to reveal Ring Ceremony date"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              completeReveal();
            }
          }}
          className="relative flex flex-col items-center cursor-grab active:cursor-grabbing py-1 px-6 focus:outline-none min-h-[84px]"
        >
          {/* Golden Cord */}
          <div className="w-[2.5px] h-7 bg-gradient-to-b from-[#b8860b] to-[#d4af37]" />
          {/* Golden Knot Cap */}
          <div className="w-4 h-3.5 rounded-full bg-gradient-to-r from-[#aa801c] via-[#f3e5ab] to-[#aa801c] border border-[#8a620a] shadow-sm" />
          {/* Crimson Wine & Gold Fringe Skirt */}
          <div
            className="w-6 h-11 rounded-t-sm rounded-b-md shadow-md relative overflow-hidden"
            style={{
              background:
                'linear-gradient(180deg, #8f253c 0%, #6e1f2f 75%, #d4af37 92%, #f3e5ab 100%)',
            }}
          >
            {/* Vertical thread lines */}
            <div
              className="absolute inset-0 opacity-35"
              style={{
                background:
                  'repeating-linear-gradient(90deg, transparent 0px, transparent 2px, rgba(243,229,171,0.6) 3px)',
              }}
            />
          </div>

          {/* Animated Hand Hint before reveal */}
          {!isRevealed && (
            <div className="absolute -right-7 top-6 flex items-center gap-1 text-[#6e1f2f] animate-finger-pull pointer-events-none">
              <Hand className="w-6 h-6 text-[#6e1f2f] fill-[#fdf6f0] -rotate-12 drop-shadow" />
            </div>
          )}
        </div>
      </div>

      {/* Status text below tassel */}
      <p className="text-xs italic font-serif-display text-[#7a4b3a] mt-1">
        {!isRevealed
          ? 'Drag or tap the tassel down · ট্যাসেলটি নিচে টানুন'
          : `See you on ${data.eventDayNumber} ${data.eventMonthYear}!`}
      </p>

      {/* One-Line Live Countdown & Add to Calendar Button (Reveals with soft blur-in) */}
      <div
        className={`mt-6 flex flex-col items-center transition-all duration-700 ${
          isRevealed
            ? 'opacity-100 translate-y-0 blur-0'
            : 'opacity-65 translate-y-1'
        }`}
      >
        {/* Tabular one-line live countdown matching PDF: 83 DAYS · 05 HRS · 11 MIN · 58 SEC */}
        <div className="flex items-baseline justify-center gap-2 sm:gap-3 text-[#6e1f2f] tabular-nums">
          <div>
            <span className="font-serif-display text-2xl sm:text-3xl font-bold">
              {String(timeLeft.days).padStart(2, '0')}
            </span>
            <span className="text-[9.5px] tracking-[0.18em] uppercase text-[#8c584c] ml-1 font-semibold">
              DAYS
            </span>
          </div>
          <span className="text-[#d4af37] font-bold">·</span>
          <div>
            <span className="font-serif-display text-2xl sm:text-3xl font-bold">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="text-[9.5px] tracking-[0.18em] uppercase text-[#8c584c] ml-1 font-semibold">
              HRS
            </span>
          </div>
          <span className="text-[#d4af37] font-bold">·</span>
          <div>
            <span className="font-serif-display text-2xl sm:text-3xl font-bold">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="text-[9.5px] tracking-[0.18em] uppercase text-[#8c584c] ml-1 font-semibold">
              MIN
            </span>
          </div>
          <span className="text-[#d4af37] font-bold">·</span>
          <div>
            <span className="font-serif-display text-2xl sm:text-3xl font-bold">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="text-[9.5px] tracking-[0.18em] uppercase text-[#8c584c] ml-1 font-semibold">
              SEC
            </span>
          </div>
        </div>

        {/* Add to Calendar CTA */}
        <button
          type="button"
          onClick={handleAddToCalendar}
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#d4af37] bg-white/85 hover:bg-[#6e1f2f] text-[#6e1f2f] hover:text-[#fdf6f0] text-xs font-semibold tracking-wider uppercase shadow-sm transition-all duration-200 min-h-[44px]"
        >
          <CalendarPlus className="w-4 h-4" />
          <span>Add to Calendar</span>
        </button>
      </div>
    </section>
  );
};

const GoldenScrollRod: React.FC = () => (
  <div className="w-full flex items-center justify-center z-10">
    {/* Left Finial Cap */}
    <div className="w-4 h-5 rounded-l-full bg-gradient-to-b from-[#f9e7a8] via-[#b8860b] to-[#7a5605] border border-[#8a620a] shadow" />
    {/* Main Cylindrical Gold Bar */}
    <div
      className="flex-1 h-3.5 border-y border-[#9c7212] shadow-md"
      style={{
        background:
          'linear-gradient(180deg, #fff3b0 0%, #d4af37 45%, #9e7411 85%, #f3e5ab 100%)',
      }}
    />
    {/* Right Finial Cap */}
    <div className="w-4 h-5 rounded-r-full bg-gradient-to-b from-[#f9e7a8] via-[#b8860b] to-[#7a5605] border border-[#8a620a] shadow" />
  </div>
);
