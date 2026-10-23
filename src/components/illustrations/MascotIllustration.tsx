import React from 'react';

interface MascotProps {
  state?: 'normal' | 'holdingDoracake' | 'waving' | 'winking' | 'eating';
  size?: number;
  className?: string;
  onClick?: () => void;
}

export const MascotIllustration: React.FC<MascotProps> = ({
  state = 'normal',
  size = 180,
  className = '',
  onClick,
}) => {
  return (
    <div 
      className={`relative select-none inline-block ${onClick ? 'cursor-pointer transition-transform hover:scale-105 active:scale-95' : ''} ${className}`}
      onClick={onClick}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md"
      >
        <defs>
          <radialGradient id="mascotBlue" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="60%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </radialGradient>
          <radialGradient id="mascotWhite" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </radialGradient>
          <radialGradient id="bellGold" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="60%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#ca8a04" />
          </radialGradient>
          <radialGradient id="doracakeBun" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="40%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#92400e" />
          </radialGradient>
          <filter id="glowLight" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Floating Soft Shadow */}
        <ellipse cx="100" cy="188" rx="65" ry="9" fill="rgba(0,0,0,0.18)" />

        {/* Small Tail */}
        <circle cx="160" cy="148" r="9" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />

        {/* Body Base */}
        <ellipse cx="100" cy="136" rx="55" ry="48" fill="url(#mascotBlue)" />

        {/* White Belly Pouch */}
        <circle cx="100" cy="142" r="34" fill="url(#mascotWhite)" />
        {/* Pouch Pocket Arc */}
        <path
          d="M 76 142 A 24 24 0 0 0 124 142 Z"
          fill="#f8fafc"
          stroke="#94a3b8"
          strokeWidth="2"
        />

        {/* Feet */}
        <ellipse cx="76" cy="180" rx="20" ry="11" fill="url(#mascotWhite)" stroke="#cbd5e1" strokeWidth="2" />
        <ellipse cx="124" cy="180" rx="20" ry="11" fill="url(#mascotWhite)" stroke="#cbd5e1" strokeWidth="2" />

        {/* Head */}
        <circle cx="100" cy="74" r="58" fill="url(#mascotBlue)" />

        {/* Face Oval (White) */}
        <ellipse cx="100" cy="84" rx="46" ry="42" fill="url(#mascotWhite)" />

        {/* Red Collar */}
        <rect x="62" y="118" width="76" height="11" rx="5.5" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.5" />

        {/* Golden Bell */}
        <g filter="url(#glowLight)">
          <circle cx="100" cy="128" r="9" fill="url(#bellGold)" stroke="#a16207" strokeWidth="1.5" />
          <ellipse cx="100" cy="127" rx="9" ry="2" fill="#ca8a04" />
          <circle cx="100" cy="131" r="2.2" fill="#713f12" />
        </g>

        {/* Eyes */}
        {state === 'winking' ? (
          <>
            {/* Left Eye Open */}
            <ellipse cx="88" cy="56" rx="9" ry="14" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
            <circle cx="89" cy="58" r="4.5" fill="#0f172a" />
            <circle cx="91" cy="55" r="1.8" fill="#ffffff" />
            {/* Right Eye Winking */}
            <path d="M 104 58 Q 112 50 120 58" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" fill="none" />
          </>
        ) : state === 'eating' ? (
          <>
            {/* Happy Closed Curved Eyes */}
            <path d="M 78 58 Q 88 48 96 58" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M 104 58 Q 112 48 122 58" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            {/* Left Eye */}
            <ellipse cx="88" cy="56" rx="9.5" ry="15" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
            <ellipse cx="89" cy="57" rx="4.5" ry="6" fill="#0f172a" />
            <circle cx="91" cy="54" r="2" fill="#ffffff" />
            {/* Right Eye */}
            <ellipse cx="112" cy="56" rx="9.5" ry="15" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
            <ellipse cx="111" cy="57" rx="4.5" ry="6" fill="#0f172a" />
            <circle cx="113" cy="54" r="2" fill="#ffffff" />
          </>
        )}

        {/* Nose */}
        <circle cx="100" cy="68" r="6" fill="#ef4444" stroke="#991b1b" strokeWidth="1.2" />
        <circle cx="98" cy="66" r="1.8" fill="#fecaca" />

        {/* Whisker Lines */}
        <line x1="66" y1="78" x2="86" y2="80" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        <line x1="64" y1="88" x2="86" y2="88" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        <line x1="68" y1="98" x2="86" y2="95" stroke="#475569" strokeWidth="2" strokeLinecap="round" />

        <line x1="114" y1="80" x2="134" y2="78" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        <line x1="114" y1="88" x2="136" y2="88" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        <line x1="114" y1="95" x2="132" y2="98" stroke="#475569" strokeWidth="2" strokeLinecap="round" />

        {/* Nose to Mouth Line */}
        <line x1="100" y1="74" x2="100" y2="92" stroke="#1e293b" strokeWidth="2" />

        {/* Mouth */}
        {state === 'eating' ? (
          <ellipse cx="100" cy="98" rx="10" ry="7" fill="#f43f5e" stroke="#1e293b" strokeWidth="2" />
        ) : (
          <path d="M 84 92 Q 100 114 116 92" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        )}

        {/* Cheeks Blush */}
        <ellipse cx="72" cy="88" rx="8" ry="4.5" fill="#fda4af" opacity="0.75" />
        <ellipse cx="128" cy="88" rx="8" ry="4.5" fill="#fda4af" opacity="0.75" />

        {/* Hands / Arms */}
        {state === 'waving' ? (
          <>
            {/* Left Hand Normal */}
            <ellipse cx="46" cy="132" rx="13" ry="12" fill="url(#mascotWhite)" stroke="#cbd5e1" strokeWidth="2" />
            {/* Right Hand Waving Up */}
            <g className="animate-bounce" style={{ transformOrigin: '150px 100px' }}>
              <path d="M 136 126 C 146 112 154 94 162 82" stroke="url(#mascotBlue)" strokeWidth="16" strokeLinecap="round" />
              <circle cx="166" cy="78" r="14" fill="url(#mascotWhite)" stroke="#cbd5e1" strokeWidth="2" />
            </g>
          </>
        ) : (state === 'holdingDoracake' || state === 'eating') ? (
          <>
            {/* Both Hands holding Doracake */}
            <ellipse cx="72" cy="138" rx="12" ry="11" fill="url(#mascotWhite)" stroke="#cbd5e1" strokeWidth="2" />
            <ellipse cx="128" cy="138" rx="12" ry="11" fill="url(#mascotWhite)" stroke="#cbd5e1" strokeWidth="2" />

            {/* Held Doracake */}
            <g transform="translate(100, 138) scale(0.9) translate(-100, -138)">
              {/* Bottom Bun */}
              <ellipse cx="100" cy="142" rx="24" ry="11" fill="url(#doracakeBun)" stroke="#78350f" strokeWidth="1.5" />
              {/* Filling */}
              <ellipse cx="100" cy="138" rx="22" ry="6" fill="#451a03" />
              {/* Top Bun */}
              <ellipse cx="100" cy="134" rx="24" ry="11" fill="url(#doracakeBun)" stroke="#78350f" strokeWidth="1.5" />
              {/* Glaze Highlight */}
              <ellipse cx="94" cy="130" rx="9" ry="3.5" fill="#fef08a" opacity="0.6" />
            </g>
          </>
        ) : (
          <>
            {/* Normal Hands resting on belly */}
            <ellipse cx="48" cy="136" rx="13" ry="12" fill="url(#mascotWhite)" stroke="#cbd5e1" strokeWidth="2" />
            <ellipse cx="152" cy="136" rx="13" ry="12" fill="url(#mascotWhite)" stroke="#cbd5e1" strokeWidth="2" />
          </>
        )}
      </svg>
    </div>
  );
};

