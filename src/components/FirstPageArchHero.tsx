import React, { useState, useEffect } from 'react';
import { InviteData } from '../types/invite';
import { AuspiciousMedallion } from './FloralAndMotifs';
import { ChevronsDown, Calendar, Clock, MapPin } from 'lucide-react';

interface FirstPageArchHeroProps {
  data: InviteData;
  isActive?: boolean;
  onScrollNext: () => void;
}

export const FirstPageArchHero: React.FC<FirstPageArchHeroProps> = ({
  data,
  isActive = true,
  onScrollNext,
}) => {
  const [typedGroom, setTypedGroom] = useState(data.groomName);
  const [typedBride, setTypedBride] = useState(data.brideName);
  const [imgFailed, setImgFailed] = useState(false);

  // Smooth typewriter letter-by-letter reveal when the page becomes active
  useEffect(() => {
    if (!isActive) {
      setTypedGroom(data.groomName);
      setTypedBride(data.brideName);
      return;
    }

    setTypedGroom('');
    setTypedBride('');

    const groomChars = data.groomName.split('');
    const brideChars = data.brideName.split('');

    let gIdx = 0;
    let groomInterval: number | null = null;
    let brideInterval: number | null = null;

    // Slight delay so the camera zoom-in settles before typing begins
    const startDelay = window.setTimeout(() => {
      groomInterval = window.setInterval(() => {
        gIdx++;
        setTypedGroom(groomChars.slice(0, gIdx).join(''));
        if (gIdx >= groomChars.length && groomInterval) {
          clearInterval(groomInterval);
        }
      }, 75);
    }, 320);

    let bIdx = 0;
    const brideDelay = window.setTimeout(() => {
      brideInterval = window.setInterval(() => {
        bIdx++;
        setTypedBride(brideChars.slice(0, bIdx).join(''));
        if (bIdx >= brideChars.length && brideInterval) {
          clearInterval(brideInterval);
        }
      }, 75);
    }, 320 + groomChars.length * 75 + 220);

    return () => {
      clearTimeout(startDelay);
      clearTimeout(brideDelay);
      if (groomInterval) clearInterval(groomInterval);
      if (brideInterval) clearInterval(brideInterval);
    };
  }, [data.groomName, data.brideName, isActive]);

  const showParentsInfo =
    data.groomFather &&
    data.groomFather !== 'Our Beloved Parents' &&
    data.groomFather.trim().length > 0;

  return (
    <section
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-10 overflow-hidden"
      aria-label="Couple Introduction"
    >
      {/* Thin Champagne Gold Arch Frame (Matching Page 1 Phone 2 of PDF) */}
      <div className="relative w-full max-w-[365px] min-h-[615px] sm:min-h-[640px] rounded-t-[185px] rounded-b-3xl border-[1.5px] border-[#d4af37] shadow-[0_18px_45px_rgba(110,31,47,0.14)] overflow-hidden flex flex-col items-center justify-between px-6 pt-12 pb-7 text-center bg-[#fdf6f0]">
        {/* Soft, blurred, slowly zooming couple background photo inside the arch */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {!imgFailed && data.heroPhotoUrl ? (
            <img
              src={data.heroPhotoUrl}
              alt={`${data.groomName} and ${data.brideName}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover animate-slow-zoom opacity-30 blur-[2px] scale-105"
            />
          ) : (
            <div
              className="w-full h-full animate-slow-zoom"
              style={{
                background:
                  'radial-gradient(circle at 50% 35%, rgba(212,175,55,0.25), rgba(110,31,47,0.12) 70%, transparent)',
              }}
            />
          )}
          {/* Creamy ivory & blush scrim overlay so typography has crisp > 4.5:1 contrast */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(253,246,240,0.88) 0%, rgba(253,246,240,0.68) 45%, rgba(253,246,240,0.92) 100%)',
            }}
          />
        </div>

        {/* Inner Delicate Gold Arch Inset Line */}
        <div className="pointer-events-none absolute inset-2.5 rounded-t-[176px] rounded-b-2xl border border-[#d4af37]/45" />

        {/* Top Gold Ganesh Ji / Auspicious Medallion */}
        <div className="relative z-10 flex flex-col items-center">
          <AuspiciousMedallion className="w-12 h-12" />
          <p className="font-bengali text-sm font-semibold text-[#6e1f2f] mt-2">
            {data.inviteHeadingBengali}
          </p>
          <p className="text-[9.5px] tracking-[0.2em] uppercase text-[#7a4b3a] font-semibold mt-1 max-w-[250px] leading-relaxed">
            {data.inviteHeadingEnglish}
          </p>
        </div>

        {/* Center Couple Circular Portrait Thumbnail + Letter-by-Letter Names */}
        <div className="relative z-10 my-auto py-2 flex flex-col items-center">
          {/* Framed Couple Portrait Medallion inside the Arch */}
          {!imgFailed && data.heroPhotoUrl && (
            <div className="w-24 h-24 rounded-full p-1 border-[1.5px] border-[#d4af37] bg-white/90 shadow-md mb-3 overflow-hidden">
              <img
                src={data.heroPhotoUrl}
                alt={`${data.groomName} & ${data.brideName}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top rounded-full"
              />
            </div>
          )}

          {/* Groom Name */}
          <h2 className="font-serif-display text-4xl sm:text-[42px] font-semibold text-[#6e1f2f] tracking-tight leading-tight min-h-[46px] flex items-center justify-center transition-opacity duration-300">
            <span>{typedGroom}</span>
            {typedGroom.length < data.groomName.length && (
              <span className="inline-block w-[2px] h-8 bg-[#d4af37] ml-1 animate-pulse" />
            )}
          </h2>
          {data.groomBengaliName && (
            <span className="font-bengali text-sm text-[#6e1f2f]/85 font-medium">
              ({data.groomBengaliName})
            </span>
          )}
          {showParentsInfo && (
            <>
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#8c584c] font-semibold mt-1.5">
                SON OF
              </p>
              <p className="text-xs text-[#4a2c23] font-medium mt-0.5 max-w-[260px]">
                {data.groomFather} &amp; {data.groomMother}
              </p>
            </>
          )}

          {/* Interlocking Rings & Ampersand Divider */}
          <div className="my-2.5 flex items-center gap-3">
            <div className="w-10 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]" />
            <span className="font-serif-display italic text-2xl text-[#b8860b]">&amp;</span>
            <div className="w-10 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]" />
          </div>

          {/* Bride Name */}
          <h2 className="font-serif-display text-4xl sm:text-[42px] font-semibold text-[#6e1f2f] tracking-tight leading-tight min-h-[46px] flex items-center justify-center transition-opacity duration-300">
            <span>{typedBride}</span>
            {typedGroom.length >= data.groomName.length &&
              typedBride.length < data.brideName.length && (
                <span className="inline-block w-[2px] h-8 bg-[#d4af37] ml-1 animate-pulse" />
              )}
          </h2>
          {data.brideBengaliName && (
            <span className="font-bengali text-sm text-[#6e1f2f]/85 font-medium">
              ({data.brideBengaliName})
            </span>
          )}
          {showParentsInfo && (
            <>
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#8c584c] font-semibold mt-1.5">
                DAUGHTER OF
              </p>
              <p className="text-xs text-[#4a2c23] font-medium mt-0.5 max-w-[260px]">
                {data.brideFather} &amp; {data.brideMother}
              </p>
            </>
          )}

          {/* Event Date & Time Summary Line (Matching user's screenshot card) */}
          <div className="mt-3.5 pt-2.5 border-t border-[#d4af37]/50 flex flex-col items-center gap-1 text-[#6e1f2f]">
            <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase">
              <Calendar className="w-3.5 h-3.5 text-[#b8860b]" />
              <span>
                SUNDAY, {data.eventDayNumber}TH {data.eventMonthYear.toUpperCase()}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#7a4b3a]">
              <Clock className="w-3 h-3 text-[#b8860b]" />
              <span>{data.muhuratTimeLine}</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-[#5c3327] font-medium">
              <MapPin className="w-3 h-3 text-[#6e1f2f] shrink-0" />
              <span className="truncate max-w-[240px]">{data.venueName}</span>
            </div>
          </div>
        </div>

        {/* Invite Pleasure Line & Animated Scroll-Down Arrow */}
        <div className="relative z-10 flex flex-col items-center">
          <p className="font-bengali text-xs sm:text-sm text-[#6e1f2f] font-medium max-w-[275px] leading-relaxed">
            {data.inviteLineBengali}
          </p>
          <p className="font-serif-display italic text-xs text-[#5c3327] mt-0.5 max-w-[260px] leading-snug">
            {data.inviteLineEnglish}
          </p>

          <button
            type="button"
            onClick={onScrollNext}
            className="mt-4 flex flex-col items-center gap-1 text-[#6e1f2f]/80 hover:text-[#6e1f2f] transition-colors focus:outline-none min-h-[44px] min-w-[44px] justify-center"
            aria-label="Scroll down to Save the Date"
          >
            <span className="text-[9.5px] tracking-[0.25em] uppercase font-semibold">
              Scroll
            </span>
            <ChevronsDown className="w-4 h-4 text-[#b8860b] animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};
