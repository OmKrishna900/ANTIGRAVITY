import React from 'react';

interface DoracakeProps {
  size?: number;
  showSparkles?: boolean;
  glow?: boolean;
  label?: string;
  className?: string;
  onClick?: () => void;
}

export const DoracakeIllustration: React.FC<DoracakeProps> = ({
  size = 120,
  showSparkles = true,
  glow = false,
  label,
  className = '',
  onClick,
}) => {
  return (
    <div
      className={`relative select-none inline-flex flex-col items-center group ${onClick ? 'cursor-pointer transition-transform hover:scale-110 active:scale-95' : ''} ${className}`}
      onClick={onClick}
      style={{ width: size }}
    >
      <div className="relative w-full aspect-square flex items-center justify-center">
        {/* Ambient Glow */}
        {glow && (
          <div className="absolute inset-2 bg-amber-400/30 rounded-full blur-xl animate-pulse" />
        )}

        <svg
          viewBox="0 0 160 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-md"
        >
          <defs>
            <radialGradient id="cakeBottom" cx="45%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="35%" stopColor="#d97706" />
              <stop offset="85%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#78350f" />
            </radialGradient>
            <radialGradient id="cakeTop" cx="45%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="40%" stopColor="#f59e0b" />
              <stop offset="80%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#78350f" />
            </radialGradient>
            <linearGradient id="ankoFilling" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3d1f0d" />
              <stop offset="50%" stopColor="#581c87" />
              <stop offset="100%" stopColor="#3d1f0d" />
            </linearGradient>
          </defs>

          {/* Plate / Ground shadow */}
          <ellipse cx="80" cy="120" rx="60" ry="12" fill="rgba(0,0,0,0.12)" />

          {/* Sparkles */}
          {showSparkles && (
            <g className="animate-twinkle">
              <path d="M 28 35 L 32 42 L 39 46 L 32 50 L 28 57 L 24 50 L 17 46 L 24 42 Z" fill="#fbbf24" opacity="0.9" />
              <path d="M 132 25 L 135 30 L 140 33 L 135 36 L 132 41 L 129 36 L 124 33 L 129 30 Z" fill="#fde047" opacity="0.85" />
            </g>
          )}

          {/* Bottom Bun */}
          <ellipse cx="80" cy="92" rx="62" ry="24" fill="url(#cakeBottom)" stroke="#78350f" strokeWidth="2.5" />

          {/* Sweet Bean Filling layer (Anko) */}
          <path
            d="M 22 84 C 36 94, 124 94, 138 84 C 132 94, 28 94, 22 84 Z"
            fill="url(#ankoFilling)"
          />
          <ellipse cx="80" cy="83" rx="55" ry="12" fill="#2d1204" />

          {/* Top Bun */}
          <ellipse cx="80" cy="68" rx="62" ry="26" fill="url(#cakeTop)" stroke="#78350f" strokeWidth="2.5" />

          {/* Syrup Glaze Highlight */}
          <ellipse cx="64" cy="58" rx="28" ry="10" fill="#fef9c3" opacity="0.45" />
          <ellipse cx="58" cy="56" rx="14" ry="4.5" fill="#ffffff" opacity="0.6" />

          {/* Steam / Aroma curls */}
          <path
            d="M 72 32 Q 68 22 75 14"
            stroke="#fbbf24"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
            className="animate-pulse"
          />
          <path
            d="M 88 34 Q 92 24 85 16"
            stroke="#fbbf24"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
            className="animate-pulse"
          />
        </svg>
      </div>

      {label && (
        <span className="mt-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 shadow-sm text-center">
          {label}
        </span>
      )}
    </div>
  );
};

