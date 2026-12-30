import React from 'react';

export const HopInLogo = ({ size = 44, className = '', showGlow = true }) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative flex items-center justify-center shrink-0 select-none group cursor-pointer ${className}`}
    >
      {/* Outer ambient pulsing neon glow in Electric Teal */}
      {showGlow && (
        <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-teal-400 via-teal-500 to-emerald-400 opacity-40 blur-md group-hover:opacity-75 transition-opacity duration-300"></div>
      )}

      {/* Main glass badge container */}
      <div className="relative w-full h-full rounded-xl p-[1.5px] bg-gradient-to-b from-teal-300/70 via-teal-500/30 to-ink-950/90 shadow-2xl overflow-hidden backdrop-blur-xl">
        <div className="w-full h-full rounded-[10px] bg-gradient-to-b from-ink-900 via-ink-950 to-black flex items-center justify-center p-2 relative overflow-hidden">
          
          {/* Subtle light streak reflection */}
          <div className="absolute -top-10 -left-10 w-20 h-20 bg-teal-300/10 rounded-full blur-xl pointer-events-none"></div>

          {/* Premium Custom SVG Emblem */}
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full relative z-10 filter drop-shadow-[0_2px_8px_rgba(0,210,180,0.4)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Primary Electric Teal Gradient */}
              <linearGradient id="hopinTealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#5DF6E0" />
                <stop offset="50%" stopColor="#00E5C9" />
                <stop offset="100%" stopColor="#00A890" />
              </linearGradient>

              {/* Warm Ivory Gradient */}
              <linearGradient id="hopinIvoryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#FAF7F0" />
              </linearGradient>

              {/* Shadow effect */}
              <filter id="glowShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#00E5C9" floodOpacity="0.5" />
              </filter>
            </defs>

            {/* Background speed pulse arc */}
            <path
              d="M18 50 C18 32, 32 18, 50 18 C68 18, 82 32, 82 50"
              stroke="url(#hopinTealGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="4 6"
              opacity="0.45"
            />

            {/* Left Dynamic Wing / Pillar in Warm Ivory */}
            <path
              d="M26 24 C26 20 30 18 34 20 L40 23 C44 25 46 29 46 33 L46 76 C46 80 41 82 37 80 L31 77 C28 75 26 71 26 67 Z"
              fill="url(#hopinIvoryGrad)"
            />

            {/* Right Dynamic Wing / Pillar in Warm Ivory */}
            <path
              d="M74 24 C74 20 70 18 66 20 L60 23 C56 25 54 29 54 33 L54 76 C54 80 59 82 63 80 L69 77 C72 75 74 71 74 67 Z"
              fill="url(#hopinIvoryGrad)"
            />

            {/* High-Velocity Speed Bridge in Electric Teal */}
            <path
              d="M34 50 L66 50"
              stroke="url(#hopinTealGrad)"
              strokeWidth="6"
              strokeLinecap="round"
              filter="url(#glowShadow)"
            />

            {/* Dynamic Center Hop Beacon */}
            <circle
              cx="50"
              cy="50"
              r="6.5"
              fill="#FFFFFF"
              className="animate-pulse"
            />
            <circle
              cx="50"
              cy="50"
              r="12"
              stroke="#00E5C9"
              strokeWidth="2"
              opacity="0.8"
            />

            {/* Forward Motion Accent Arrowhead */}
            <path
              d="M58 42 L67 50 L58 58"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
