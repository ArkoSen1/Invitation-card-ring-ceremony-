import React, { useEffect, useState } from 'react';

/**
 * Gold Ganesh ji & Auspicious Ring Ceremony Medallion SVG
 * Uses solid champagne-gold (#D4AF37 & #F3E5AB) strokes and optional couple photo
 * so it never suffers from duplicate SVG gradient ID bugs on mobile browsers.
 */
export const AuspiciousMedallion: React.FC<{
  className?: string;
  showRings?: boolean;
  photoUrl?: string;
  photoAlt?: string;
}> = ({
  className = 'w-14 h-14',
  showRings = false,
  photoUrl,
  photoAlt = 'Chandrajit & Smrithi',
}) => {
  const [imgErr, setImgErr] = useState(false);

  if (photoUrl && !imgErr) {
    return (
      <div
        className={`relative rounded-full p-1 bg-gradient-to-br from-[#f9e7a8] via-[#d4af37] to-[#9c7212] shadow-[0_0_24px_rgba(212,175,55,0.45)] flex items-center justify-center shrink-0 ${className}`}
      >
        {/* Outer rotating dashed gold halo */}
        <div className="pointer-events-none absolute -inset-1.5 rounded-full border border-dashed border-[#d4af37]/80" />
        <div className="w-full h-full rounded-full overflow-hidden border border-[#fdf6f0]/90 bg-[#4c121e]">
          <img
            src={photoUrl}
            alt={photoAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgErr(true)}
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Ornate Lotus Ring */}
      <circle
        cx="60"
        cy="60"
        r="54"
        stroke="#D4AF37"
        strokeWidth="1.6"
        strokeDasharray="3 3"
      />
      <circle cx="60" cy="60" r="48" stroke="#F3E5AB" strokeWidth="1.8" />

      {/* Decorative Cardinal Petals */}
      <circle cx="60" cy="6" r="2.5" fill="#D4AF37" />
      <circle cx="60" cy="114" r="2.5" fill="#D4AF37" />
      <circle cx="6" cy="60" r="2.5" fill="#D4AF37" />
      <circle cx="114" cy="60" r="2.5" fill="#D4AF37" />

      {showRings ? (
        /* Interlocking Engagement Rings + Diamond Crest */
        <g>
          <circle cx="49" cy="64" r="17" stroke="#F3E5AB" strokeWidth="3.4" />
          <circle cx="71" cy="64" r="17" stroke="#D4AF37" strokeWidth="3.4" />
          {/* Diamond solitaire on left ring */}
          <polygon
            points="49,36 55,42 49,47 43,42"
            fill="#F3E5AB"
            stroke="#D4AF37"
            strokeWidth="1"
          />
          {/* Sparkle rays */}
          <path
            d="M49 28 L49 33 M39 35 L43 38 M59 35 L55 38"
            stroke="#F3E5AB"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      ) : (
        /* Crisp Line-Art Ganesh Ji / Mangalik Emblem */
        <g
          stroke="#D4AF37"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Crown / Mukut */}
          <path d="M52 34 L60 20 L68 34" stroke="#F3E5AB" />
          <path d="M48 35 H72" />
          {/* Tilak */}
          <path d="M57 41 H63 M58 44 H62" strokeWidth="1.8" stroke="#F3E5AB" />
          {/* Ears & Trunk Curve */}
          <path d="M48 42 C36 42, 36 58, 47 58" />
          <path d="M72 42 C84 42, 84 58, 73 58" />
          <path
            d="M55 43 C55 58, 53 72, 63 73 C69 73, 70 67, 66 65"
            stroke="#F3E5AB"
          />
          {/* Sacred Dot */}
          <circle cx="60" cy="28" r="1.8" fill="#F3E5AB" />
          {/* Lower Lotus Base */}
          <path d="M44 82 Q60 91 76 82" strokeWidth="2.2" />
          <circle cx="60" cy="89" r="2.2" fill="#D4AF37" />
        </g>
      )}
    </svg>
  );
};

/**
 * Ornate Royal Section Divider with Interlocking Rings & Lotus Flourish
 */
export const RoyalSectionDivider: React.FC = () => (
  <div
    className="w-full max-w-[300px] mx-auto my-2 flex items-center justify-center gap-3 opacity-85"
    aria-hidden="true"
  >
    <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37] to-[#6e1f2f]/60" />
    <svg viewBox="0 0 48 20" className="w-11 h-5 shrink-0" fill="none">
      <circle cx="19" cy="10" r="6" stroke="#6e1f2f" strokeWidth="1.6" />
      <circle cx="29" cy="10" r="6" stroke="#b8860b" strokeWidth="1.6" />
      <polygon points="24,2 26,5 24,8 22,5" fill="#d4af37" />
    </svg>
    <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-[#d4af37] to-[#6e1f2f]/60" />
  </div>
);

/**
 * Hanging Marigold Garlands at the top of the screen that gently sway
 */
export const HangingMarigoldStrings: React.FC = () => {
  const strings = [0, 1, 2, 3, 4, 5, 6];
  return (
    <div
      className="pointer-events-none absolute top-0 left-0 right-0 z-20 flex justify-between px-3 overflow-hidden h-24"
      aria-hidden="true"
    >
      {strings.map((idx) => {
        const isLong = idx % 2 === 0;
        return (
          <div
            key={idx}
            className="animate-sway flex flex-col items-center"
            style={{ animationDelay: `${idx * 0.35}s` }}
          >
            {/* Golden thread */}
            <div className="w-[1.5px] h-2 bg-[#d4af37]/70" />
            {/* Marigold blossoms */}
            {Array.from({ length: isLong ? 4 : 3 }).map((_, flowerIdx) => {
              const isOrange = (idx + flowerIdx) % 2 === 0;
              return (
                <div
                  key={flowerIdx}
                  className="my-0.5 rounded-full shadow-sm flex items-center justify-center"
                  style={{
                    width: isLong ? '15px' : '13px',
                    height: isLong ? '15px' : '13px',
                    background: isOrange
                      ? 'radial-gradient(circle, #ffb703 20%, #fb8500 75%, #d95d00 100%)'
                      : 'radial-gradient(circle, #fff3b0 25%, #ffd166 75%, #f4a261 100%)',
                    boxShadow: '0 2px 5px rgba(110,31,47,0.18)',
                  }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#9e2a2b]/60" />
                </div>
              );
            })}
            {/* Little green mango leaf tip */}
            <div className="w-2 h-3 rounded-b-full bg-emerald-700/80 -mt-0.5" />
          </div>
        );
      })}
    </div>
  );
};

/**
 * 3D-looking Blurred Parallax Roses fixed at screen corners and edges
 */
export const ParallaxCornerRoses: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  const offsetSlow = (scrollY * 0.08) % 60;
  const offsetFast = (scrollY * -0.12) % 80;

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {/* Top Left Soft 3D Blush Rose Cluster */}
      <div
        className="absolute -top-10 -left-10 w-36 h-36 opacity-75 transition-transform duration-300 ease-out"
        style={{ transform: `translate3d(0, ${offsetSlow}px, 0) rotate(15deg)` }}
      >
        <RoseBloomSVG variant="blush" idSuffix="tl" />
      </div>

      {/* Top Right Soft Wine Rose */}
      <div
        className="absolute -top-8 -right-12 w-40 h-40 opacity-70 blur-[1px] transition-transform duration-300 ease-out"
        style={{ transform: `translate3d(0, ${offsetFast}px, 0) rotate(-25deg)` }}
      >
        <RoseBloomSVG variant="wine" idSuffix="tr" />
      </div>

      {/* Bottom Left Forefront Blurred 3D Rose */}
      <div
        className="absolute -bottom-12 -left-12 w-44 h-44 opacity-65 blur-[2px] transition-transform duration-300 ease-out"
        style={{ transform: `translate3d(0, ${offsetFast * 0.7}px, 0) rotate(40deg)` }}
      >
        <RoseBloomSVG variant="wine" idSuffix="bl" />
      </div>

      {/* Bottom Right Blush Rose */}
      <div
        className="absolute -bottom-10 -right-10 w-36 h-36 opacity-75 transition-transform duration-300 ease-out"
        style={{ transform: `translate3d(0, ${offsetSlow * -0.8}px, 0) rotate(-18deg)` }}
      >
        <RoseBloomSVG variant="blush" idSuffix="br" />
      </div>
    </div>
  );
};

const RoseBloomSVG: React.FC<{ variant: 'blush' | 'wine'; idSuffix: string }> = ({
  variant,
  idSuffix,
}) => {
  const isWine = variant === 'wine';
  const outerId = `roseOuter-${variant}-${idSuffix}`;
  const innerId = `roseInner-${variant}-${idSuffix}`;
  return (
    <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-lg">
      <defs>
        <radialGradient id={outerId} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={isWine ? '#d86c82' : '#fde2e6'} />
          <stop offset="60%" stopColor={isWine ? '#8f253c' : '#f3b6c2'} />
          <stop offset="100%" stopColor={isWine ? '#521120' : '#d67e91'} />
        </radialGradient>
        <radialGradient id={innerId} cx="45%" cy="45%" r="50%">
          <stop offset="0%" stopColor={isWine ? '#f4a4b4' : '#fff5f7'} />
          <stop offset="70%" stopColor={isWine ? '#a82f49' : '#e895a7'} />
          <stop offset="100%" stopColor={isWine ? '#6e1f2f' : '#c4687c'} />
        </radialGradient>
      </defs>
      {/* Green Sepal Leaves */}
      <path d="M25 90 Q10 120 45 115 Z" fill="#4a6b4e" opacity="0.65" />
      <path d="M130 60 Q150 35 115 45 Z" fill="#3b593f" opacity="0.65" />
      {/* Layered Rose Petals */}
      <circle cx="80" cy="80" r="56" fill={`url(#${outerId})`} opacity="0.85" />
      <path
        d="M80 28 C115 28, 134 65, 118 98 C102 130, 58 130, 42 98 C26 65, 45 28, 80 28 Z"
        fill={`url(#${outerId})`}
      />
      <path
        d="M80 42 C106 42, 120 70, 106 94 C92 118, 64 118, 52 94 C40 70, 54 42, 80 42 Z"
        fill={`url(#${innerId})`}
      />
      <circle cx="80" cy="78" r="22" fill={`url(#${outerId})`} />
      <path
        d="M72 76 C75 66, 88 66, 89 78 C90 88, 74 90, 72 78 Z"
        fill={`url(#${innerId})`}
      />
    </svg>
  );
};

/**
 * Falling Rose Petals & Gold Confetti Burst Effect
 */
interface PetalParticle {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  isGold: boolean;
  rotation: number;
}

export const FallingPetalsOverlay: React.FC<{ burstKey: number; active: boolean }> = ({
  burstKey,
  active,
}) => {
  const [particles, setParticles] = useState<PetalParticle[]>([]);

  useEffect(() => {
    if (!active) return;
    const count = burstKey > 1 ? 26 : 16;
    const nextParticles: PetalParticle[] = Array.from({ length: count }).map((_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 94 + 3,
      size: Math.random() * 10 + 10,
      duration: Math.random() * 3.5 + 4,
      delay: Math.random() * 1.4,
      isGold: i % 3 === 0,
      rotation: Math.random() * 360,
    }));
    setParticles(nextParticles);
  }, [burstKey, active]);

  if (!active || particles.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute -top-8 opacity-90"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 1.25}px`,
            animation: `petalFall ${p.duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${p.delay}s forwards`,
          }}
        >
          <div
            className="w-full h-full shadow-sm"
            style={{
              borderRadius: p.isGold ? '3px' : '70% 30% 70% 30%',
              background: p.isGold
                ? 'linear-gradient(135deg, #fff3b0, #d4af37, #aa801c)'
                : 'radial-gradient(circle at 30% 30%, #f497a9, #9e2a43 70%, #6e1f2f)',
              transform: `rotate(${p.rotation}deg)`,
            }}
          />
        </div>
      ))}
      <style>{`
        @keyframes petalFall {
          0% {
            transform: translate3d(0, -20px, 0) rotate(0deg);
            opacity: 0;
          }
          15% {
            opacity: 0.95;
          }
          85% {
            opacity: 0.85;
          }
          100% {
            transform: translate3d(25px, 105vh, 0) rotate(320deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};
