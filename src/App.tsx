/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { DEFAULT_INVITE_DATA, InviteData, GuestWish } from './types/invite';
import {
  AuspiciousMedallion,
  HangingMarigoldStrings,
  ParallaxCornerRoses,
  FallingPetalsOverlay,
} from './components/FloralAndMotifs';
import { VelvetBookCover } from './components/VelvetBookCover';
import { FirstPageArchHero } from './components/FirstPageArchHero';
import { PullToRevealScroll } from './components/PullToRevealScroll';
import { FestivitiesCarousel } from './components/FestivitiesCarousel';
import { OurStoryCarousel } from './components/OurStoryCarousel';
import { HighlightAndLocationSection } from './components/HighlightAndLocationSection';
import { CustomizeInviteDrawer } from './components/CustomizeInviteDrawer';
import { romanticAudio } from './utils/audioEngine';
import { downloadStandaloneInviteHtml } from './utils/exportStandaloneHtml';
import {
  Volume2,
  VolumeX,
  ExternalLink,
  SlidersHorizontal,
  BookOpen,
  Share2,
  Check,
  Download,
  Sparkles,
} from 'lucide-react';

const STORAGE_KEY = 'ring_ceremony_invite_data_v4';
const WISHES_STORAGE_KEY = 'ring_ceremony_guest_wishes_v2';

export default function App() {
  const [inviteData, setInviteData] = useState<InviteData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_INVITE_DATA, ...JSON.parse(saved) };
      }
    } catch {
      // ignore localStorage read errors
    }
    return DEFAULT_INVITE_DATA;
  });

  const [wishes, setWishes] = useState<GuestWish[]>(() => {
    try {
      const saved = localStorage.getItem(WISHES_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [
      {
        id: 'w-1',
        name: 'Saurav & Family',
        attending: 'yes',
        guestsCount: 2,
        message:
          'চন্দ্রজিৎ ও স্মৃতিকে শুভ আশীর্বাদ ও আংটি বদলের অনেক অনেক শুভেচ্ছা ও ভালোবাসা! ৬ই ডিসেম্বর দেখা হচ্ছে।',
        createdAt: 'Just now',
      },
    ];
  });

  const [isBookOpening, setIsBookOpening] = useState(false);
  const [isBookOpened, setIsBookOpened] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [petalBurstKey, setPetalBurstKey] = useState(0);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const phoneScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(inviteData));
    } catch {
      // ignore quota errors if large base64 photo is uploaded
    }
  }, [inviteData]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // ignore
    }
  }, [wishes]);

  useEffect(() => {
    const handleWindowScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleWindowScroll);
  }, []);

  const handleOpenBook = () => {
    if (isBookOpening || isBookOpened) return;
    setIsBookOpening(true);
    setPetalBurstKey((prev) => prev + 1);

    // Start music fade-in
    romanticAudio.startWithFadeIn(inviteData.customMp3DataUrl || undefined);
    setIsAudioPlaying(true);

    window.setTimeout(() => {
      setIsBookOpened(true);
      setIsBookOpening(false);
    }, 1220);
  };

  const handleCloseBookToCover = () => {
    setIsBookOpened(false);
    setIsBookOpening(false);
  };

  const handleToggleAudio = () => {
    if (isAudioPlaying) {
      romanticAudio.pause();
      setIsAudioPlaying(false);
    } else {
      romanticAudio.startWithFadeIn(inviteData.customMp3DataUrl || undefined);
      setIsAudioPlaying(true);
    }
  };

  const handleTriggerRevealBurst = () => {
    setPetalBurstKey((prev) => prev + 1);
    romanticAudio.playCelebrationChime();
  };

  const handleScrollToSaveTheDate = () => {
    const el = document.getElementById('save-the-date-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddWish = (newWish: Omit<GuestWish, 'id' | 'createdAt'>) => {
    const item: GuestWish = {
      ...newWish,
      id: `wish-${Date.now()}`,
      createdAt: 'Just now',
    };
    setWishes((prev) => [item, ...prev]);
    setPetalBurstKey((prev) => prev + 1);
  };

  const handleShareInvite = async () => {
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleResetDefault = () => {
    setInviteData(DEFAULT_INVITE_DATA);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="relative min-h-screen w-full wine-velvet-bg text-[#2c1810] flex flex-col lg:flex-row items-center lg:items-start justify-center lg:justify-between max-w-[1440px] mx-auto lg:px-10 lg:py-8">
      {/* Falling Rose Petals & Confetti Overlay */}
      <FallingPetalsOverlay burstKey={petalBurstKey} active={petalBurstKey > 0} />

      {/* =======================================================================
          LEFT DESKTOP CONCIERGE & CUSTOMIZATION PANEL (Visible on Desktop lg:)
          Ensures full 1440px desktop viewport presence while keeping mobile pure
      ======================================================================== */}
      <aside className="hidden lg:flex flex-col justify-between w-[340px] xl:w-[370px] sticky top-8 rounded-3xl bg-[#3c0d17]/90 border border-[#d4af37]/50 p-7 text-[#fdf6f0] shadow-2xl shrink-0">
        <div>
          <div className="flex items-center gap-2.5">
            <AuspiciousMedallion className="w-10 h-10 shrink-0" showRings />
            <div>
              <p className="font-bengali text-xs text-[#d4af37] font-medium">
                {inviteData.inviteHeadingBengali}
              </p>
              <h1 className="font-serif-display text-xl text-[#f3e5ab] font-semibold tracking-wide">
                {inviteData.groomName} &amp; {inviteData.brideName}
              </h1>
            </div>
          </div>

          <div className="w-full h-[1px] bg-gradient-to-r from-[#d4af37]/60 via-[#d4af37]/20 to-transparent my-5" />

          <p className="text-xs text-[#fdf6f0]/85 leading-relaxed">
            Interactive 3D Ring Ceremony &amp; Ashirwad Invitation designed in a royal Bengali &amp; English blend.
          </p>

          {/* Interactive Step Jump List */}
          <div className="mt-5 space-y-2 text-xs">
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#d4af37] font-semibold mb-2">
              Interactive Guide Features
            </p>
            <div className="flex items-center justify-between py-1.5 border-b border-white/10 text-[#f3e5ab]/90">
              <span>01. 3D Velvet Book Cover</span>
              <button
                type="button"
                onClick={
                  isBookOpened ? handleCloseBookToCover : handleOpenBook
                }
                className="text-[11px] underline text-[#d4af37] hover:text-white"
              >
                {isBookOpened ? 'Replay Cover' : 'Open Book'}
              </button>
            </div>
            <div className="py-1.5 border-b border-white/10 text-[#fdf6f0]/80">
              02. Gold Arch Hero &amp; Typewriter Names
            </div>
            <div className="py-1.5 border-b border-white/10 text-[#fdf6f0]/80">
              03. Pull-to-Reveal Golden Scroll &amp; Countdown
            </div>
            <div className="py-1.5 border-b border-white/10 text-[#fdf6f0]/80">
              04. 3D Ring Ceremony Schedule Carousel
            </div>
            <div className="py-1.5 border-b border-white/10 text-[#fdf6f0]/80">
              05. 3D &ldquo;Our Story&rdquo; Photo Carousel
            </div>
            <div className="py-1.5 text-[#fdf6f0]/80">
              06. Royal Wine Card, Map &amp; RSVP
            </div>
          </div>
        </div>

        {/* Host Customization & Share Controls */}
        <div className="mt-7 pt-5 border-t border-[#d4af37]/30 space-y-2.5">
          <button
            type="button"
            onClick={() => setIsCustomizeOpen(true)}
            className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#d4af37] via-[#e8c86b] to-[#c59b27] text-[#380b15] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:brightness-105 transition-all"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Enter Names, Date &amp; Venue</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleShareInvite}
              className="py-2.5 px-3 rounded-xl border border-[#d4af37]/50 bg-white/10 hover:bg-white/15 text-[#f3e5ab] text-xs font-medium flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => downloadStandaloneInviteHtml(inviteData)}
              className="py-2.5 px-3 rounded-xl border border-[#d4af37]/50 bg-white/10 hover:bg-white/15 text-[#f3e5ab] text-xs font-medium flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export HTML</span>
            </button>
          </div>
        </div>
      </aside>

      {/* =======================================================================
          CENTER MOBILE INVITATION VIEWPORT (Full-screen on Mobile, Framed on lg:)
      ======================================================================== */}
      <main
        ref={phoneScrollRef}
        onScroll={(e) => setScrollY(e.currentTarget.scrollTop)}
        className="relative w-full max-w-[430px] min-h-screen lg:min-h-[820px] lg:rounded-[42px] lg:border-[3px] lg:border-[#d4af37] lg:shadow-[0_30px_80px_rgba(0,0,0,0.65)] parchment-bg overflow-hidden mx-auto"
      >
        {/* Top Hanging Marigold Strings that gently sway */}
        <HangingMarigoldStrings />

        {/* Parallax Corner 3D Roses */}
        <ParallaxCornerRoses scrollY={scrollY} />

        {/* Mobile Floating Customize Trigger Pill at Top-Right (Under 15% sticky cap) */}
        <div className="fixed lg:absolute top-3.5 right-3.5 z-30 flex items-center gap-2">
          {isBookOpened && (
            <button
              type="button"
              onClick={handleCloseBookToCover}
              title="Back to 3D Book Cover"
              aria-label="Back to 3D Book Cover"
              className="h-10 px-3 rounded-full bg-white/90 backdrop-blur-md border border-[#d4af37] text-[#6e1f2f] text-[11px] font-semibold shadow-md flex items-center gap-1.5 hover:bg-[#6e1f2f] hover:text-white transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Cover</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsCustomizeOpen(true)}
            aria-label="Edit Names, Date, Venue, Photos & Music"
            className="h-10 px-3.5 rounded-full bg-[#6e1f2f]/95 backdrop-blur-md border border-[#d4af37] text-[#f3e5ab] text-[11px] font-semibold shadow-md flex items-center gap-1.5 hover:bg-[#4c121e] transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Edit Details</span>
          </button>
        </div>

        {/* STAGE 1 & 2: LAYERED 3D BOOK COVER + SMOOTH CAMERA ZOOM INTO INVITATION */}
        {!isBookOpened && (
          <div
            className={`relative z-30 w-full transition-opacity duration-700 ease-out ${
              isBookOpening ? 'pointer-events-none' : ''
            }`}
          >
            <VelvetBookCover
              data={inviteData}
              isOpening={isBookOpening}
              onOpenBook={handleOpenBook}
            />
          </div>
        )}

        {(isBookOpening || isBookOpened) && (
          <div
            className={`relative z-20 flex flex-col items-center w-full transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isBookOpening
                ? 'fixed lg:absolute inset-0 opacity-100 scale-100'
                : 'opacity-100 scale-100'
            }`}
            style={{
              animation: isBookOpening
                ? 'smoothPageReveal 1220ms cubic-bezier(0.22, 1, 0.36, 1) forwards'
                : undefined,
            }}
          >
            {/* STEP 2: First Page (Gold Arch Frame + Typewriter Names + Blurred Couple Photo) */}
            <FirstPageArchHero
              data={inviteData}
              isActive={isBookOpening || isBookOpened}
              onScrollNext={handleScrollToSaveTheDate}
            />

            {/* STEP 3: Save the Date — Pull-to-Reveal Golden Scroll + Countdown */}
            <PullToRevealScroll
              data={inviteData}
              onRevealBurst={handleTriggerRevealBurst}
            />

            {/* STEP 4: Ring Ceremony Festivities — 3D Swipeable Card Carousel */}
            <FestivitiesCarousel functions={inviteData.functions} />

            {/* STEP 5: Our Story — 3D Swipeable Photo Carousel */}
            <OurStoryCarousel
              photos={inviteData.photos}
              coupleTitle={`${inviteData.groomName} & ${inviteData.brideName}`}
            />

            {/* STEPS 6, 7, 8: Wine Highlight Card, Illustrated Map & Directions, Closing & RSVP */}
            <HighlightAndLocationSection
              data={inviteData}
              wishes={wishes}
              onAddWish={handleAddWish}
            />
          </div>
        )}

        {/* =====================================================================
            BOTTOM FLOATING MUSIC & "OUR SONG" YOUTUBE CONTROLS
            (Matches PDF Page 2 & 3 specification: Play/Pause button + "Our song" YouTube button)
        ====================================================================== */}
        <div className="fixed lg:absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-none">
          {/* "Our Song" YouTube Link Button */}
          {inviteData.youtubeSongUrl ? (
            <a
              href={inviteData.youtubeSongUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto h-11 px-4 rounded-full bg-white/95 backdrop-blur-md border border-[#d4af37] text-[#6e1f2f] hover:bg-[#6e1f2f] hover:text-[#fdf6f0] shadow-lg flex items-center gap-2 text-xs font-semibold transition-all"
              aria-label="Open Our Song on YouTube"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#b8860b]" />
              <span className="truncate max-w-[155px]">
                {inviteData.youtubeSongTitle || 'Our Song'}
              </span>
            </a>
          ) : (
            <div />
          )}

          {/* In-App Background Music Play/Pause Equalizer Button */}
          <button
            type="button"
            onClick={handleToggleAudio}
            aria-label={
              isAudioPlaying ? 'Pause background music' : 'Play background music'
            }
            className="pointer-events-auto w-11 h-11 rounded-full bg-white/95 backdrop-blur-md border border-[#d4af37] text-[#6e1f2f] hover:bg-[#6e1f2f] hover:text-white shadow-lg flex items-center justify-center transition-all"
          >
            {isAudioPlaying ? (
              <Volume2 className="w-5 h-5 text-[#6e1f2f] group-hover:text-white animate-pulse" />
            ) : (
              <VolumeX className="w-5 h-5 text-[#8c584c]" />
            )}
          </button>
        </div>
      </main>

      {/* =======================================================================
          RIGHT DESKTOP QUICK OVERVIEW CARD (Visible on wide screens xl:)
      ======================================================================== */}
      <aside className="hidden xl:flex flex-col w-[300px] sticky top-8 rounded-3xl bg-[#3c0d17]/90 border border-[#d4af37]/50 p-6 text-[#fdf6f0] shadow-2xl shrink-0">
        <div className="flex items-center gap-2 text-[#f3e5ab]">
          <Sparkles className="w-4 h-4 text-[#d4af37]" />
          <h2 className="font-serif-display text-base font-semibold">
            Ceremony At a Glance
          </h2>
        </div>

        <div className="mt-4 space-y-3 text-xs">
          <div className="p-3 rounded-2xl bg-white/5 border border-[#d4af37]/30">
            <p className="text-[10px] uppercase tracking-wider text-[#d4af37]">
              Couple · পাত্র ও পাত্রী
            </p>
            <p className="font-serif-display text-base text-white font-semibold mt-0.5">
              {inviteData.groomName} &amp; {inviteData.brideName}
            </p>
            <p className="font-bengali text-xs text-[#f3e5ab]/85">
              {inviteData.groomBengaliName} ও {inviteData.brideBengaliName}
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-white/5 border border-[#d4af37]/30">
            <p className="text-[10px] uppercase tracking-wider text-[#d4af37]">
              Date &amp; Muhurat · শুভ দিনক্ষণ
            </p>
            <p className="font-serif-display text-sm text-white font-semibold mt-0.5">
              {inviteData.eventDayNumber} {inviteData.eventMonthYear}
            </p>
            <p className="text-[11px] text-[#fdf6f0]/80 mt-0.5">
              {inviteData.muhuratTimeLine}
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-white/5 border border-[#d4af37]/30">
            <p className="text-[10px] uppercase tracking-wider text-[#d4af37]">
              Venue · অনুষ্ঠান স্থল
            </p>
            <p className="font-semibold text-white mt-0.5">
              {inviteData.venueName}
            </p>
            <p className="text-[11px] text-[#fdf6f0]/75 mt-0.5 leading-snug">
              {inviteData.venueAddress}
            </p>
          </div>
        </div>
      </aside>

      {/* Host Customization Drawer Modal */}
      <CustomizeInviteDrawer
        isOpen={isCustomizeOpen}
        onClose={() => setIsCustomizeOpen(false)}
        data={inviteData}
        onChange={setInviteData}
        onResetDefault={handleResetDefault}
        onDownloadStandaloneHtml={() => downloadStandaloneInviteHtml(inviteData)}
      />
    </div>
  );
}
