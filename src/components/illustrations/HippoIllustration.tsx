import React from 'react';

export type HippoMood = 'happy' | 'sleepy' | 'confused' | 'offended' | 'hungry' | 'eating';

interface HippoProps {
  mood?: HippoMood;
  size?: number;
  className?: string;
  onClick?: () => void;
}

export const HippoIllustration: React.FC<HippoProps> = ({
  mood = 'happy',
  size = 220,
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
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-lg"
      >
        <defs>
          {/* Soft pastel lavender/lilac gradient */}
          <radialGradient id="hippoBodyGrad" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#e0e7ff" />
            <stop offset="50%" stopColor="#c7d2fe" />
            <stop offset="100%" stopColor="#a5b4fc" />
          </radialGradient>
          <radialGradient id="hippoSnoutGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ede9fe" />
            <stop offset="70%" stopColor="#ddd6fe" />
            <stop offset="100%" stopColor="#c4b5fd" />
          </radialGradient>
          <radialGradient id="earInner" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbcfe8" />
            <stop offset="100%" stopColor="#f472b6" />
          </radialGradient>
          <radialGradient id="doracakeBunHippo" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="40%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#92400e" />
          </radialGradient>
        </defs>

        {/* Ambient Ground Shadow */}
        <ellipse cx="120" cy="222" rx="75" ry="12" fill="rgba(0,0,0,0.14)" />

        {/* Floating Mood Reactions */}
        {mood === 'happy' && (
          <g className="animate-pulse-soft">
            <text x="40" y="55" fontSize="22" fill="#f43f5e">💖</text>
            <text x="185" y="48" fontSize="24" fill="#ec4899">✨</text>
          </g>
        )}
        {mood === 'sleepy' && (
          <g className="animate-float">
            <text x="175" y="60" fontSize="20" fontWeight="bold" fill="#818cf8">Z</text>
            <text x="195" y="45" fontSize="24" fontWeight="bold" fill="#6366f1">z</text>
            <text x="210" y="30" fontSize="28" fontWeight="bold" fill="#4f46e5">z</text>
          </g>
        )}
        {mood === 'confused' && (
          <g className="animate-bounce">
            <text x="180" y="50" fontSize="32" fontWeight="bold" fill="#8b5cf6">?</text>
            <text x="45" y="65" fontSize="26" fontWeight="bold" fill="#a78bfa">¿</text>
          </g>
        )}
        {mood === 'offended' && (
          <g>
            <text x="185" y="55" fontSize="22">😤</text>
            <path d="M 180 80 Q 195 70 190 90" stroke="#f43f5e" strokeWidth="2.5" fill="none" />
          </g>
        )}
        {mood === 'hungry' && (
          <g className="animate-bounce">
            <text x="175" y="55" fontSize="26">🍩</text>
            <circle cx="152" cy="182" r="4" fill="#38bdf8" opacity="0.8" />
            <circle cx="154" cy="192" r="3" fill="#38bdf8" opacity="0.6" />
          </g>
        )}
        {mood === 'eating' && (
          <g className="animate-pulse">
            <text x="35" y="60" fontSize="20">✨</text>
            <text x="185" y="60" fontSize="22">🎉</text>
            <circle cx="120" cy="158" r="3" fill="#d97706" />
            <circle cx="132" cy="162" r="2.5" fill="#92400e" />
          </g>
        )}

        {/* Hippo Body Group */}
        <g
          transform={
            mood === 'sleepy' 
              ? 'translate(0, 16) scale(1, 0.92)' 
              : mood === 'confused' 
                ? 'rotate(-6, 120, 140)' 
                : mood === 'offended' 
                  ? 'translate(-12, 0)' 
                  : ''
          }
        >
          {/* Cute Little Tail */}
          <path
            d="M 56 160 Q 42 152 46 142 Q 52 144 58 152"
            fill="#a5b4fc"
            stroke="#818cf8"
            strokeWidth="2"
          />

          {/* Chubby Round Body */}
          <ellipse cx="120" cy="148" rx="66" ry="60" fill="url(#hippoBodyGrad)" />

          {/* Stubby Feet */}
          <g>
            {/* Front Left */}
            <path d="M 80 188 Q 78 214 90 216 Q 102 216 100 188 Z" fill="url(#hippoBodyGrad)" stroke="#818cf8" strokeWidth="1.5" />
            <ellipse cx="88" cy="214" rx="3.5" ry="2" fill="#ffffff" />
            <ellipse cx="94" cy="214" rx="3.5" ry="2" fill="#ffffff" />

            {/* Front Right */}
            <path d="M 140 188 Q 138 214 150 216 Q 162 216 160 188 Z" fill="url(#hippoBodyGrad)" stroke="#818cf8" strokeWidth="1.5" />
            <ellipse cx="146" cy="214" rx="3.5" ry="2" fill="#ffffff" />
            <ellipse cx="152" cy="214" rx="3.5" ry="2" fill="#ffffff" />
          </g>

          {/* Cute Ears */}
          <g>
            {/* Left Ear */}
            <ellipse
              cx="74"
              cy="74"
              rx="15"
              ry="18"
              transform="rotate(-18, 74, 74)"
              fill="url(#hippoBodyGrad)"
              stroke="#818cf8"
              strokeWidth="2"
            />
            <ellipse
              cx="74"
              cy="74"
              rx="9"
              ry="12"
              transform="rotate(-18, 74, 74)"
              fill="url(#earInner)"
            />

            {/* Right Ear */}
            <ellipse
              cx="166"
              cy="74"
              rx="15"
              ry="18"
              transform="rotate(18, 166, 74)"
              fill="url(#hippoBodyGrad)"
              stroke="#818cf8"
              strokeWidth="2"
            />
            <ellipse
              cx="166"
              cy="74"
              rx="9"
              ry="12"
              transform="rotate(18, 166, 74)"
              fill="url(#earInner)"
            />
          </g>

          {/* Head */}
          <ellipse cx="120" cy="104" rx="54" ry="46" fill="url(#hippoBodyGrad)" />

          {/* Eyes */}
          {mood === 'sleepy' ? (
            <g>
              <path d="M 92 98 Q 102 106 110 98" stroke="#312e81" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M 130 98 Q 138 106 148 98" stroke="#312e81" strokeWidth="3" strokeLinecap="round" fill="none" />
            </g>
          ) : mood === 'offended' ? (
            <g>
              {/* Rolling eyes to side */}
              <circle cx="102" cy="94" r="8" fill="#ffffff" stroke="#312e81" strokeWidth="2" />
              <circle cx="98" cy="92" r="4.5" fill="#1e1b4b" />
              <circle cx="138" cy="94" r="8" fill="#ffffff" stroke="#312e81" strokeWidth="2" />
              <circle cx="134" cy="92" r="4.5" fill="#1e1b4b" />
            </g>
          ) : (
            <g>
              {/* Soulful big dark eyes */}
              <circle cx="100" cy="94" r="9" fill="#1e1b4b" />
              <circle cx="97" cy="91" r="3.5" fill="#ffffff" />
              <circle cx="103" cy="96" r="1.5" fill="#ffffff" />

              <circle cx="140" cy="94" r="9" fill="#1e1b4b" />
              <circle cx="137" cy="91" r="3.5" fill="#ffffff" />
              <circle cx="143" cy="96" r="1.5" fill="#ffffff" />

              {/* Cute Eyelashes */}
              <path d="M 94 86 L 90 82" stroke="#312e81" strokeWidth="2" strokeLinecap="round" />
              <path d="M 146 86 L 150 82" stroke="#312e81" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {/* Big Adorable Hippo Muzzle / Snout */}
          <ellipse cx="120" cy="140" rx="46" ry="34" fill="url(#hippoSnoutGrad)" stroke="#c4b5fd" strokeWidth="2" />

          {/* Nostrils */}
          <ellipse cx="106" cy="132" rx="5.5" ry="8" fill="#4338ca" />
          <ellipse cx="134" cy="132" rx="5.5" ry="8" fill="#4338ca" />

          {/* Rosy Cheeks */}
          <ellipse cx="80" cy="134" rx="8" ry="5.5" fill="#f472b6" opacity="0.6" />
          <ellipse cx="160" cy="134" rx="8" ry="5.5" fill="#f472b6" opacity="0.6" />

          {/* Mouth */}
          {mood === 'happy' ? (
            <path
              d="M 108 148 Q 120 162 132 148"
              stroke="#312e81"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          ) : mood === 'offended' ? (
            <path
              d="M 110 154 Q 120 148 130 154"
              stroke="#312e81"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
            />
          ) : mood === 'hungry' ? (
            <ellipse cx="120" cy="154" rx="10" ry="7" fill="#f43f5e" stroke="#312e81" strokeWidth="2" />
          ) : mood === 'eating' ? (
            <g>
              <ellipse cx="120" cy="152" rx="12" ry="7" fill="#f43f5e" stroke="#312e81" strokeWidth="2" />
              {/* Mini Doracake in mouth */}
              <ellipse cx="120" cy="154" rx="14" ry="7" fill="url(#doracakeBunHippo)" stroke="#78350f" strokeWidth="1.2" />
            </g>
          ) : (
            <path
              d="M 112 150 Q 120 158 128 150"
              stroke="#312e81"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          )}

          {/* Little Front Paws */}
          <ellipse cx="86" cy="165" rx="12" ry="10" fill="url(#hippoBodyGrad)" stroke="#818cf8" strokeWidth="1.5" />
          <ellipse cx="154" cy="165" rx="12" ry="10" fill="url(#hippoBodyGrad)" stroke="#818cf8" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
};

