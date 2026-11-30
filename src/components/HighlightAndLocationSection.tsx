import React, { useState, useEffect } from 'react';
import { InviteData, GuestWish } from '../types/invite';
import { AuspiciousMedallion, RoyalSectionDivider } from './FloralAndMotifs';
import {
  Navigation,
  Copy,
  Check,
  Heart,
  Send,
  Phone,
  Bus,
  MessageCircleHeart,
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudFog,
  Droplets,
  Wind,
  RefreshCw,
} from 'lucide-react';

interface VenueWeatherInfo {
  locationName: string;
  currentTempC: number;
  feelsLikeC: number;
  humidity: number;
  windSpeedKmh: number;
  conditionText: string;
  conditionBengali: string;
  iconCode: 'clear' | 'partly-cloudy' | 'cloudy' | 'rain' | 'mist';
  ceremonyDayForecast: {
    dateLabel: string;
    highC: number;
    lowC: number;
    summary: string;
  };
  updatedAt: string;
}

interface HighlightAndLocationProps {
  data: InviteData;
  wishes: GuestWish[];
  onAddWish: (wish: Omit<GuestWish, 'id' | 'createdAt'>) => void;
}

export const HighlightAndLocationSection: React.FC<HighlightAndLocationProps> = ({
  data,
  wishes,
  onAddWish,
}) => {
  const [copied, setCopied] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'maybe'>('yes');
  const [guestsCount, setGuestsCount] = useState(2);
  const [message, setMessage] = useState('');
  const [submittedRsvp, setSubmittedRsvp] = useState(false);

  // Venue Weather State
  const [weather, setWeather] = useState<VenueWeatherInfo | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [tempUnit, setTempUnit] = useState<'C' | 'F'>('C');

  const loadWeather = async () => {
    setWeatherLoading(true);
    try {
      const res = await fetch('/api/venue-weather');
      if (res.ok) {
        const json = (await res.json()) as VenueWeatherInfo;
        setWeather(json);
        setWeatherLoading(false);
        return;
      }
    } catch {
      // Fallback to client-side Open-Meteo if static preview is used
    }

    try {
      const meteoRes = await fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=22.5937&longitude=88.4079&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FKolkata&forecast_days=3'
      );
      if (meteoRes.ok) {
        const m = await meteoRes.json();
        const code = m.current?.weather_code ?? 0;
        const isCloudy = code >= 1 && code <= 3;
        const isRain = code >= 51;
        setWeather({
          locationName: 'Salt Lake Sector 1, Kolkata',
          currentTempC: Math.round(m.current?.temperature_2m ?? 25),
          feelsLikeC: Math.round(m.current?.apparent_temperature ?? 25),
          humidity: Math.round(m.current?.relative_humidity_2m ?? 55),
          windSpeedKmh: Math.round(m.current?.wind_speed_10m ?? 9),
          conditionText: isRain
            ? 'Light Showers'
            : isCloudy
              ? 'Pleasant & Partly Sunny'
              : 'Clear & Sunny Sky',
          conditionBengali: isRain
            ? 'হালকা বৃষ্টির সম্ভাবনা'
            : isCloudy
              ? 'মনোরম ও হালকা মেঘলা'
              : 'পরিষ্কার ও রৌদ্রোজ্জ্বল আকাশ',
          iconCode: isRain ? 'rain' : isCloudy ? 'partly-cloudy' : 'clear',
          ceremonyDayForecast: {
            dateLabel: 'Sun, 6 Dec · 11:00 AM',
            highC: Math.round(m.daily?.temperature_2m_max?.[0] ?? 26),
            lowC: Math.round(m.daily?.temperature_2m_min?.[0] ?? 17),
            summary: 'Pleasant December morning sunshine (~25°C at 11 AM)',
          },
          updatedAt: new Date().toISOString(),
        });
        setWeatherLoading(false);
        return;
      }
    } catch {
      // Fallback
    }

    setWeather({
      locationName: 'Salt Lake Sector 1, Kolkata',
      currentTempC: 25,
      feelsLikeC: 25,
      humidity: 54,
      windSpeedKmh: 9,
      conditionText: 'Pleasant Winter Sunshine',
      conditionBengali: 'মনোরম শীতের রৌদ্রোজ্জ্বল আবহাওয়া',
      iconCode: 'clear',
      ceremonyDayForecast: {
        dateLabel: 'Sun, 6 Dec · 11:00 AM',
        highC: 26,
        lowC: 17,
        summary: 'Pleasant December morning sunshine (~25°C at 11 AM)',
      },
      updatedAt: new Date().toISOString(),
    });
    setWeatherLoading(false);
  };

  useEffect(() => {
    loadWeather();
  }, []);

  const formatTemp = (c: number) => {
    if (tempUnit === 'F') {
      return `${Math.round((c * 9) / 5 + 32)}°F`;
    }
    return `${c}°C`;
  };

  const handleCopyAddress = async () => {
    const fullText = `${data.venueName}, ${data.venueHall}. ${data.venueAddress}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSubmitWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    onAddWish({
      name: guestName.trim(),
      attending,
      guestsCount,
      message:
        message.trim() ||
        'চন্দ্রজিৎ ও স্মৃতিকে শুভ আশীর্বাদ ও আংটি বদলের অনেক অনেক শুভেচ্ছা ও ভালোবাসা! Wishing you both a lifetime of happiness.',
    });
    setGuestName('');
    setMessage('');
    setSubmittedRsvp(true);
  };

  const contactList = data.contactNumbers || [
    '9830594542',
    '8582876100',
    '6291646948',
    '8444898616',
    '7003522993',
  ];

  // Select the romantic couple portrait for the Wine Highlight Card circle
  const highlightPortraitUrl =
    data.photos?.[0]?.url ||
    data.heroPhotoUrl ||
    '/assets/aistudio/IMG_20261130_184114_a226fa1f.jpg';

  const secondPortraitUrl =
    data.photos?.[1]?.url ||
    '/assets/aistudio/IMG_20261130_184105_4e93bd8a.jpg';

  const whatsappShareText = encodeURIComponent(
    `💍 শুভ আশীর্বাদ ও আংটি বদল · ${data.groomName} & ${data.brideName}\n📅 Sunday, ${data.eventDayNumber}th ${data.eventMonthYear} (${data.muhuratTimeLine})\n📍 ${data.venueName}, ${data.venueHall}\n🗺️ Map: ${data.googleMapsUrl}`
  );

  return (
    <div className="w-full flex flex-col items-center px-4 pb-24">
      <RoyalSectionDivider />

      {/* =====================================================================
          STEP 6: GRAND RING CEREMONY HIGHLIGHT CARD
          Deep wine card with gold text, couple portrait in the center circle,
          sparkles and flowers blooming in two corners
      ====================================================================== */}
      <section
        className="relative w-full max-w-[360px] my-8 rounded-3xl wine-velvet-bg p-2 shadow-[0_22px_50px_rgba(70,16,27,0.5)] overflow-hidden text-center"
        aria-label="Grand Ring Ceremony Highlight"
      >
        <div className="relative rounded-2xl border-[1.5px] border-[#d4af37]/85 px-6 py-9 flex flex-col items-center overflow-hidden">
          {/* Top-Left & Bottom-Right Blooming Corner Flowers SVG */}
          <CornerBloomSVG className="absolute -top-4 -left-4 w-24 h-24 opacity-85 pointer-events-none" />
          <CornerBloomSVG className="absolute -bottom-4 -right-4 w-24 h-24 opacity-85 rotate-180 pointer-events-none" />

          {/* Gold Sparkle Dots */}
          <div className="w-1.5 h-1.5 rounded-full bg-[#f3e5ab] animate-ping absolute top-8 right-10" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse absolute bottom-10 left-10" />

          <p className="text-[9.5px] tracking-[0.26em] uppercase text-[#f3e5ab]/90 font-semibold">
            WE INVITE YOU ON OUR
          </p>

          <h2 className="font-serif-display text-3xl text-[#f3e5ab] font-semibold mt-1.5 leading-tight">
            {data.highlightTitleEnglish}
          </h2>
          <p className="font-bengali text-sm text-[#d4af37] font-medium mt-1">
            {data.highlightTitleBengali}
          </p>

          {/* Center Gold-Framed Couple Portrait Circle */}
          <div className="my-6 relative flex items-center justify-center">
            <AuspiciousMedallion
              className="w-28 h-28"
              photoUrl={highlightPortraitUrl}
              photoAlt={`${data.groomName} & ${data.brideName}`}
            />
            {/* Interlocking Gold Rings Badge overlapping bottom-right of portrait */}
            <div className=" -bottom-2 -right-2 absolute w-9 h-9 rounded-full bg-gradient-to-br from-[#f9e7a8] via-[#d4af37] to-[#9c7212] p-0.5 shadow-lg flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-[#4c121e] flex items-center justify-center">
                <svg viewBox="0 0 28 28" className="w-5 h-5" fill="none">
                  <circle cx="11" cy="15" r="5.5" stroke="#F3E5AB" strokeWidth="2" />
                  <circle cx="17" cy="15" r="5.5" stroke="#D4AF37" strokeWidth="2" />
                  <polygon points="11,6 13,8.5 11,10.5 9,8.5" fill="#F3E5AB" />
                </svg>
              </div>
            </div>
          </div>

          {/* Couple Names & Date */}
          <p className="font-serif-display text-xl tracking-wider text-[#f3e5ab] font-semibold uppercase">
            {data.groomName} &amp; {data.brideName}
          </p>
          <p className="font-bengali text-xs text-[#d4af37] mt-0.5">
            {data.groomBengaliName} ও {data.brideBengaliName}
          </p>

          <div className="mt-3 px-4 py-1.5 rounded-full bg-[#380b15]/80 border border-[#d4af37]/50">
            <p className="font-serif-display text-lg text-white font-bold">
              Sunday, {data.eventDayNumber}th {data.eventMonthYear}
            </p>
          </div>

          <p className="text-xs text-[#f3e5ab]/95 mt-2.5 font-medium leading-relaxed max-w-[260px]">
            {data.muhuratTimeLine}
          </p>
          <p className="text-xs text-[#d4af37] font-semibold mt-1.5">
            {data.venueName}, {data.venueHall}
          </p>
        </div>
      </section>

      <RoyalSectionDivider />

      {/* =====================================================================
          STEP 7: LOCATION · HOW TO REACH + WEATHER AT VENUE WIDGET
      ====================================================================== */}
      <section
        className="relative w-full max-w-[360px] my-8 flex flex-col items-center text-center"
        aria-label="Location and Directions"
      >
        <p className="text-[10px] tracking-[0.26em] uppercase text-[#8c584c] font-semibold">
          LOCATION · অনুষ্ঠান স্থল
        </p>
        <h2 className="font-serif-display text-3xl text-[#6e1f2f] font-semibold mt-1">
          How to Reach
        </h2>
        <p className="font-bengali text-xs text-[#6e1f2f]/75 mt-1">
          গুগল ম্যাপে লোকেশন খুলতে নিচের ম্যাপে বা বাটনে ক্লিক করুন
        </p>

        {/* Illustrated Interactive Map Card */}
        <div className="w-full mt-6 rounded-3xl bg-[#fdf9f4] border-[1.5px] border-[#d4af37] shadow-[0_16px_36px_rgba(110,31,47,0.12)] p-4 flex flex-col items-center">
          <a
            href={data.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-full h-44 rounded-2xl bg-[#f4eadc] border border-[#d4af37]/50 overflow-hidden group block focus:outline-none"
            aria-label={`Open ${data.venueName} in Google Maps`}
          >
            {/* Illustrated Vintage Map Roads & River SVG */}
            <svg viewBox="0 0 320 180" className="w-full h-full">
              <rect width="320" height="180" fill="#f6efe4" />
              <path
                d="M0 130 Q90 110 170 145 T320 120 L320 180 L0 180 Z"
                fill="#e4ece8"
              />
              <circle cx="65" cy="45" r="32" fill="#e9eedf" />
              <circle cx="265" cy="135" r="38" fill="#e9eedf" />

              {/* Map Grid Streets (Salt Lake Sector 1 block pattern) */}
              <path
                d="M0 40 H320 M0 95 H320 M85 0 V180 M215 0 V180"
                stroke="#e5d7c3"
                strokeWidth="5"
              />
              <path
                d="M25 160 Q110 120 185 85 T295 30"
                stroke="#dcc9ae"
                strokeWidth="8"
                fill="none"
              />

              {/* Animated Golden Route Dashed Line */}
              <path
                d="M35 148 Q115 120 185 82"
                stroke="#6e1f2f"
                strokeWidth="3"
                strokeDasharray="6 5"
                fill="none"
              />
              <circle cx="35" cy="148" r="4.5" fill="#b8860b" />

              {/* Pulsing Destination Pin */}
              <g transform="translate(185, 82)">
                <circle r="16" fill="#6e1f2f" opacity="0.2">
                  <animate
                    attributeName="r"
                    values="8;20;8"
                    dur="2.2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.45;0.05;0.45"
                    dur="2.2s"
                    repeatCount="indefinite"
                  />
                </circle>
                <path
                  d="M0 -24 C-9 -24 -15 -17 -15 -9 C-15 2 0 14 0 14 C0 14 15 2 15 -9 C15 -17 9 -24 0 -24 Z"
                  fill="#6e1f2f"
                  stroke="#f3e5ab"
                  strokeWidth="1.5"
                />
                <circle cy="-10" r="4.5" fill="#f3e5ab" />
              </g>
            </svg>

            {/* Floating Venue Callout Card inside Map */}
            <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm border border-[#d4af37]/60 rounded-xl px-3 py-2 text-left shadow-sm group-hover:scale-[1.01] transition-transform">
              <p className="font-serif-display text-xs font-bold text-[#6e1f2f] truncate">
                {data.venueName}
              </p>
              <p className="text-[10px] text-[#8c584c] font-medium">
                {data.venueHall} · Tap to open Google Maps
              </p>
            </div>
          </a>

          {/* Venue Name & Full Address */}
          <h3 className="font-serif-display text-2xl text-[#6e1f2f] font-semibold mt-5 leading-snug">
            {data.venueName}
          </h3>
          <p className="text-xs font-bold text-[#8c584c] mt-0.5 uppercase tracking-wider">
            {data.venueHall}
          </p>

          {/* Bus Stop & Landmark Box */}
          <div className="mt-3 w-full rounded-2xl bg-[#fdf6f0] border border-[#d4af37]/50 p-3 text-left space-y-1.5">
            <div className="flex items-start gap-2">
              <Bus className="w-4 h-4 text-[#6e1f2f] shrink-0 mt-0.5" />
              <div className="text-xs text-[#4a2c23] leading-relaxed">
                <span className="font-semibold text-[#6e1f2f]">Bus Stop: </span>
                Saltlake Gate (Also Known As Hariyana Vidya Mandir School Bus Stop)
                <div className="font-semibold text-[#6e1f2f] mt-0.5">
                  Near Hariyana Vidya Mandir School
                </div>
              </div>
            </div>
          </div>

          {/* =================================================================
              ELEGANT "WEATHER AT VENUE" WIDGET (Salt Lake Sector 1, Kolkata)
          ================================================================== */}
          <div
            className="mt-3.5 w-full rounded-2xl bg-gradient-to-br from-[#fdf8f2] via-[#f9efe6] to-[#f5e4d7] border border-[#d4af37]/70 p-3.5 text-left shadow-xs"
            aria-label="Weather at Venue"
          >
            <div className="flex items-center justify-between border-b border-[#d4af37]/35 pb-2">
              <div>
                <span className="text-[9.5px] tracking-[0.2em] uppercase font-bold text-[#6e1f2f] block">
                  WEATHER AT VENUE · আবহাওয়া
                </span>
                <span className="text-[10.5px] text-[#7a4b3a] font-medium">
                  {weather?.locationName || 'Salt Lake Sector 1, Kolkata'}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {/* °C / °F Unit Toggle */}
                <button
                  type="button"
                  onClick={() => setTempUnit((u) => (u === 'C' ? 'F' : 'C'))}
                  aria-label="Toggle Celsius and Fahrenheit"
                  className="px-2 py-0.5 rounded-md border border-[#d4af37]/70 bg-white/80 hover:bg-[#6e1f2f] text-[#6e1f2f] hover:text-white text-[10px] font-bold tabular-nums transition-colors"
                >
                  °{tempUnit}
                </button>
                <button
                  type="button"
                  onClick={loadWeather}
                  aria-label="Refresh venue weather"
                  className="p-1 rounded-md text-[#8c584c] hover:text-[#6e1f2f] transition-colors"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${weatherLoading ? 'animate-spin' : ''}`}
                  />
                </button>
              </div>
            </div>

            {weatherLoading && !weather ? (
              <div className="py-3 text-center text-xs text-[#7a4b3a] animate-pulse">
                Fetching live venue weather...
              </div>
            ) : (
              weather && (
                <div className="pt-2.5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-[#6e1f2f] text-[#f3e5ab] flex items-center justify-center shadow-xs shrink-0">
                        <WeatherConditionIcon code={weather.iconCode} />
                      </div>
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-serif-display text-2xl font-bold text-[#6e1f2f] tabular-nums leading-none">
                            {formatTemp(weather.currentTempC)}
                          </span>
                          <span className="text-[10.5px] text-[#8c584c] font-medium tabular-nums">
                            Feels {formatTemp(weather.feelsLikeC)}
                          </span>
                        </div>
                        <p className="text-[11px] font-semibold text-[#4a2c23] mt-0.5">
                          {weather.conditionText}
                        </p>
                        <p className="font-bengali text-[10.5px] text-[#6e1f2f]/85">
                          {weather.conditionBengali}
                        </p>
                      </div>
                    </div>

                    {/* Humidity & Breeze Metrics (Clean unboxed metadata) */}
                    <div className="text-right text-[10.5px] text-[#5c3327] space-y-1 tabular-nums">
                      <div className="flex items-center justify-end gap-1">
                        <Droplets className="w-3 h-3 text-[#b8860b]" />
                        <span>{weather.humidity}% Hum</span>
                      </div>
                      <div className="flex items-center justify-end gap-1">
                        <Wind className="w-3 h-3 text-[#b8860b]" />
                        <span>{weather.windSpeedKmh} km/h</span>
                      </div>
                    </div>
                  </div>

                  {/* Ceremony Day Outlook Bar */}
                  <div className="pt-2 border-t border-[#d4af37]/30 flex items-center justify-between text-[10.5px] text-[#5c3327]">
                    <span className="font-semibold text-[#6e1f2f]">
                      Ceremony Outlook ({weather.ceremonyDayForecast.dateLabel}):
                    </span>
                    <span className="font-bold text-[#6e1f2f] tabular-nums">
                      H: {formatTemp(weather.ceremonyDayForecast.highC)} · L:{' '}
                      {formatTemp(weather.ceremonyDayForecast.lowC)}
                    </span>
                  </div>
                </div>
              )
            )}
          </div>

          {/* Action Buttons: GET DIRECTIONS & COPY ADDRESS */}
          <div className="mt-4 w-full flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <a
              href={data.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#6e1f2f] hover:bg-[#521420] text-[#fdf6f0] text-xs font-semibold tracking-wider uppercase shadow-sm transition-colors min-h-[44px]"
            >
              <Navigation className="w-3.5 h-3.5 text-[#f3e5ab]" />
              <span>Get Directions</span>
            </a>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#6e1f2f]/60 bg-white hover:bg-[#fdf6f0] text-[#6e1f2f] text-xs font-semibold tracking-wider uppercase transition-colors min-h-[44px]"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span className="text-emerald-800">Address Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>

          {/* Contact Numbers Section (Tap to Call) */}
          {contactList.length > 0 && (
            <div className="mt-5 pt-4 border-t border-[#d4af37]/40 w-full">
              <div className="flex items-center justify-center gap-1.5 text-[10px] tracking-[0.22em] uppercase text-[#8c584c] font-semibold mb-2.5">
                <Phone className="w-3 h-3 text-[#6e1f2f]" />
                <span>Contacts · যোগাযোগ (Tap to Call)</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                {contactList.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#fdf6f0] hover:bg-[#6e1f2f] text-[#6e1f2f] hover:text-white border border-[#d4af37]/50 font-semibold tabular-nums transition-colors"
                  >
                    <Phone className="w-2.5 h-2.5" />
                    <span>{phone}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <RoyalSectionDivider />

      {/* =====================================================================
          STEP 8: KINDLY RESPOND (Will You Join Us?) & CLOSING BLESSINGS
      ====================================================================== */}
      <section
        className="relative w-full max-w-[360px] mt-8 flex flex-col items-center text-center"
        aria-label="RSVP and Family Closing"
      >
        <p className="text-[10px] tracking-[0.26em] uppercase text-[#8c584c] font-semibold">
          KINDLY RESPOND · শুভেচ্ছা বার্তা
        </p>
        <h2 className="font-serif-display text-3xl text-[#6e1f2f] font-semibold mt-1">
          Will You Join Us?
        </h2>
        <p className="font-bengali text-xs text-[#6e1f2f]/75 mt-1">
          ৬ই ডিসেম্বর ২০২৬-এ আপনাদের উপস্থিতি ও আশীর্বাদ একান্ত কাম্য
        </p>

        {/* RSVP & Blessing Form Card */}
        <form
          onSubmit={handleSubmitWish}
          className="w-full mt-5 rounded-3xl bg-[#fdf9f4] border-[1.5px] border-[#d4af37] shadow-sm p-5 text-left"
        >
          <label className="block text-[10px] tracking-[0.18em] uppercase text-[#6e1f2f] font-semibold mb-1.5">
            Your Name · আপনার নাম
          </label>
          <input
            type="text"
            required
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="e.g. Subhajit & Family"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#d4af37]/60 bg-white text-xs text-[#2c1810] focus:outline-none focus:border-[#6e1f2f]"
          />

          <div className="grid grid-cols-2 gap-2.5 mt-3.5">
            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-[#6e1f2f] font-semibold mb-1">
                Attending
              </label>
              <select
                value={attending}
                onChange={(e) => setAttending(e.target.value as 'yes' | 'maybe')}
                className="w-full px-3 py-2.5 rounded-xl border border-[#d4af37]/60 bg-white text-xs text-[#2c1810] focus:outline-none"
              >
                <option value="yes">Joyfully Attending</option>
                <option value="maybe">Sending Warm Wishes</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-[#6e1f2f] font-semibold mb-1">
                Guests
              </label>
              <select
                value={guestsCount}
                onChange={(e) => setGuestsCount(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-[#d4af37]/60 bg-white text-xs text-[#2c1810] focus:outline-none"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label className="block text-[10px] tracking-[0.18em] uppercase text-[#6e1f2f] font-semibold mt-3.5 mb-1.5">
            Blessings for {data.groomName} &amp; {data.brideName}
          </label>
          <textarea
            rows={2}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a short blessing or note..."
            className="w-full px-3.5 py-2 rounded-xl border border-[#d4af37]/60 bg-white text-xs text-[#2c1810] focus:outline-none focus:border-[#6e1f2f]"
          />

          <button
            type="submit"
            className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#6e1f2f] hover:bg-[#521420] text-[#fdf6f0] text-xs font-semibold tracking-wider uppercase shadow-sm transition-colors min-h-[44px]"
          >
            <Send className="w-3.5 h-3.5 text-[#f3e5ab]" />
            <span>Send RSVP &amp; Blessings</span>
          </button>

          {submittedRsvp && (
            <p className="mt-2.5 text-center font-bengali text-xs text-emerald-800 font-medium">
              ধন্যবাদ! আপনার শুভেচ্ছা বার্তা যুক্ত হয়েছে।
            </p>
          )}
        </form>

        {/* Recent Guest Blessings Feed */}
        {wishes.length > 0 && (
          <div className="w-full mt-5 space-y-2.5 text-left">
            {wishes.slice(0, 3).map((w) => (
              <div
                key={w.id}
                className="rounded-2xl bg-white/85 border border-[#d4af37]/45 px-4 py-3 shadow-xs"
              >
                <div className="flex items-center justify-between text-xs font-semibold text-[#6e1f2f]">
                  <span>{w.name}</span>
                  <span className="text-[10px] text-[#8c584c] font-normal">
                    {w.attending === 'yes'
                      ? `Attending · ${w.guestsCount} Guest(s)`
                      : 'Warm Wishes'}
                  </span>
                </div>
                <p className="text-xs text-[#4a2c23] mt-1 leading-relaxed">
                  “{w.message}”
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Step 8 Closing Couple Medallion, WhatsApp Share & Family Names */}
        <div className="mt-12 pt-8 border-t border-[#d4af37]/45 w-full flex flex-col items-center">
          <AuspiciousMedallion
            className="w-20 h-20"
            photoUrl={secondPortraitUrl}
            photoAlt={`${data.groomName} & ${data.brideName}`}
          />
          <p className="font-bengali text-base text-[#6e1f2f] font-semibold mt-4">
            আপনাদের অপেক্ষায় রইলাম
          </p>
          <h3 className="font-serif-display italic text-xl text-[#6e1f2f] mt-1">
            We can&apos;t wait to celebrate with you
          </h3>
          <p className="text-xs text-[#7a4b3a] font-medium mt-2">
            {data.closingFamilyLine}
          </p>

          {/* Share on WhatsApp CTA */}
          <a
            href={`https://wa.me/?text=${whatsappShareText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#d4af37] bg-white hover:bg-[#6e1f2f] text-[#6e1f2f] hover:text-white text-xs font-semibold shadow-sm transition-colors min-h-[44px]"
          >
            <MessageCircleHeart className="w-4 h-4 text-[#b8860b]" />
            <span>Share Invitation on WhatsApp</span>
          </a>

          <div className="mt-5 flex items-center gap-1.5 text-xs text-[#8c584c] font-semibold">
            <span>{data.groomName}</span>
            <Heart className="w-3.5 h-3.5 text-[#6e1f2f] fill-[#6e1f2f]" />
            <span>{data.brideName}</span>
          </div>
        </div>
      </section>
    </div>
  );
};

const WeatherConditionIcon: React.FC<{
  code: VenueWeatherInfo['iconCode'];
}> = ({ code }) => {
  if (code === 'rain') return <CloudRain className="w-5 h-5" />;
  if (code === 'cloudy') return <Cloud className="w-5 h-5" />;
  if (code === 'partly-cloudy') return <CloudSun className="w-5 h-5" />;
  if (code === 'mist') return <CloudFog className="w-5 h-5" />;
  return <Sun className="w-5 h-5" />;
};

const CornerBloomSVG: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
    <circle cx="20" cy="20" r="28" fill="#d4af37" opacity="0.18" />
    <path
      d="M5 45 C25 45, 45 25, 45 5 C30 12, 12 30, 5 45 Z"
      stroke="#d4af37"
      strokeWidth="1.5"
      fill="#8f253c"
    />
    <path
      d="M15 62 C38 55, 55 38, 62 15"
      stroke="#f3e5ab"
      strokeWidth="1.2"
      strokeDasharray="3 3"
    />
    <circle cx="24" cy="24" r="6" fill="#f3e5ab" opacity="0.7" />
  </svg>
);
