import React from 'react';

interface FlowerProps {
  stage: number; // 0: Seed, 1: Sprout, 2: Bud, 3: Sun, 4: Water, 5: Rain, 6: Full Bloom
  onPetalClick?: (petalIndex: number) => void;
  size?: number;
  className?: string;
}

export const FlowerIllustration: React.FC<FlowerProps> = ({
  stage = 0,
  onPetalClick,
  size = 280,
  className = '',
}) => {
  return (
    <div
      className={`relative select-none flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 280 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-lg"
      >
        <defs>
          <linearGradient id="soilGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="60%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#291102" />
          </linearGradient>
          <linearGradient id="stemGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="50%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
          <radialGradient id="sunFlowerCenter" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="40%" stopColor="#f59e0b" />
            <stop offset="85%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#78350f" />
          </radialGradient>
          <linearGradient id="petalGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#eab308" />
          </linearGradient>
          <linearGradient id="pinkPetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fce7f3" />
            <stop offset="60%" stopColor="#f472b6" />
            <stop offset="100%" stopColor="#db2777" />
          </linearGradient>
          <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#fde047" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Ground / Soil Mound */}
        <path
          d="M 20 250 Q 140 220 260 250 L 260 280 L 20 280 Z"
          fill="url(#soilGrad)"
        />
        {/* Soil texture pebbles */}
        <circle cx="85" cy="245" r="3" fill="#a16207" />
        <circle cx="165" cy="248" r="4" fill="#a16207" />
        <circle cx="210" cy="255" r="3.5" fill="#a16207" />
        <circle cx="60" cy="260" r="2.5" fill="#713f12" />

        {/* STAGE 0: The Seed */}
        {stage === 0 && (
          <g className="animate-pulse">
            <ellipse cx="140" cy="244" rx="10" ry="6" fill="#a16207" stroke="#ca8a04" strokeWidth="1.5" />
            {/* Tiny sprout embryo */}
            <path d="M 140 240 Q 142 232 144 230" stroke="#86efac" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="144" cy="229" r="2" fill="#4ade80" />
          </g>
        )}

        {/* STAGE 1: The Sprout */}
        {stage === 1 && (
          <g>
            {/* Seed shell */}
            <ellipse cx="140" cy="246" rx="8" ry="5" fill="#78350f" />
            {/* Young Stem */}
            <path d="M 140 244 Q 138 215 140 190" stroke="url(#stemGrad)" strokeWidth="4.5" strokeLinecap="round" />
            {/* Left Leaf */}
            <path d="M 139 205 Q 120 198 122 188 Q 134 190 139 202" fill="#4ade80" stroke="#16a34a" strokeWidth="1.5" />
            {/* Right Leaf */}
            <path d="M 140 195 Q 160 188 158 178 Q 146 182 140 193" fill="#4ade80" stroke="#16a34a" strokeWidth="1.5" />
          </g>
        )}

        {/* STAGE 2: The Young Bud */}
        {stage === 2 && (
          <g>
            {/* Stem */}
            <path d="M 140 244 Q 136 190 140 140" stroke="url(#stemGrad)" strokeWidth="5.5" strokeLinecap="round" />
            {/* Leaves */}
            <path d="M 138 200 Q 105 190 108 175 Q 126 178 138 196" fill="#22c55e" stroke="#15803d" strokeWidth="1.5" />
            <path d="M 140 175 Q 175 165 170 150 Q 152 155 140 170" fill="#22c55e" stroke="#15803d" strokeWidth="1.5" />
            {/* Closed Bud */}
            <g transform="translate(140, 136)">
              <ellipse cx="0" cy="0" rx="14" ry="18" fill="url(#pinkPetalGrad)" stroke="#db2777" strokeWidth="1.5" />
              <path d="M -8 8 Q 0 -8 8 8" stroke="#16a34a" strokeWidth="2.5" fill="none" />
              <path d="M -10 6 Q -14 0 -8 -4" fill="#15803d" />
              <path d="M 10 6 Q 14 0 8 -4" fill="#15803d" />
            </g>
          </g>
        )}

        {/* STAGE 3: Sunshine on Bud */}
        {stage === 3 && (
          <g>
            {/* Radiant Sun in corner */}
            <circle cx="48" cy="48" r="42" fill="url(#sunGlow)" />
            <circle cx="48" cy="48" r="22" fill="#fde047" stroke="#f59e0b" strokeWidth="2" />
            {/* Sunbeams */}
            <path d="M 58 58 L 128 120" stroke="#fde047" strokeWidth="3" strokeDasharray="4 4" opacity="0.75" />
            <path d="M 70 48 L 135 105" stroke="#fef08a" strokeWidth="2.5" strokeDasharray="5 5" opacity="0.8" />

            {/* Stem */}
            <path d="M 140 244 Q 136 180 140 130" stroke="url(#stemGrad)" strokeWidth="6" strokeLinecap="round" />
            {/* Leaves */}
            <path d="M 138 190 Q 95 180 100 162 Q 122 165 138 185" fill="#22c55e" stroke="#15803d" strokeWidth="1.5" />
            <path d="M 140 165 Q 185 155 180 138 Q 158 142 140 160" fill="#22c55e" stroke="#15803d" strokeWidth="1.5" />
            {/* Opening Bud */}
            <g transform="translate(140, 126)">
              <ellipse cx="-8" cy="-4" rx="12" ry="16" transform="rotate(-18)" fill="url(#pinkPetalGrad)" opacity="0.9" />
              <ellipse cx="8" cy="-4" rx="12" ry="16" transform="rotate(18)" fill="url(#pinkPetalGrad)" opacity="0.9" />
              <ellipse cx="0" cy="-6" rx="11" ry="18" fill="url(#petalGrad1)" />
            </g>
          </g>
        )}

        {/* STAGE 4: Water Droplets on Flower */}
        {stage === 4 && (
          <g>
            {/* Falling water droplets */}
            <g className="animate-bounce">
              <path d="M 130 50 C 130 45, 134 40, 134 40 C 134 40, 138 45, 138 50 C 138 54, 134 56, 134 56 C 134 56, 130 54, 130 50 Z" fill="#38bdf8" />
              <path d="M 152 75 C 152 71, 155 67, 155 67 C 155 67, 158 71, 158 75 C 158 78, 155 80, 155 80 C 155 80, 152 78, 152 75 Z" fill="#38bdf8" />
              <path d="M 118 85 C 118 81, 121 77, 121 77 C 121 77, 124 81, 124 85 C 124 88, 121 90, 121 90 C 121 90, 118 88, 118 85 Z" fill="#38bdf8" />
            </g>

            {/* Stem */}
            <path d="M 140 244 Q 138 170 140 120" stroke="url(#stemGrad)" strokeWidth="6.5" strokeLinecap="round" />
            {/* Leaves with water drops */}
            <path d="M 138 180 Q 90 170 94 150 Q 120 152 138 175" fill="#22c55e" stroke="#15803d" strokeWidth="1.5" />
            <circle cx="106" cy="158" r="3.5" fill="#7dd3fc" stroke="#0284c7" strokeWidth="0.8" />
            <path d="M 140 155 Q 190 145 186 126 Q 160 130 140 150" fill="#22c55e" stroke="#15803d" strokeWidth="1.5" />
            <circle cx="172" cy="136" r="3" fill="#7dd3fc" stroke="#0284c7" strokeWidth="0.8" />

            {/* Half-bloomed Flower */}
            <g transform="translate(140, 115)">
              <ellipse cx="-16" cy="0" rx="13" ry="20" transform="rotate(-35)" fill="url(#pinkPetalGrad)" />
              <ellipse cx="16" cy="0" rx="13" ry="20" transform="rotate(35)" fill="url(#pinkPetalGrad)" />
              <ellipse cx="0" cy="-14" rx="14" ry="22" fill="url(#petalGrad1)" />
              <circle cx="0" cy="0" r="14" fill="url(#sunFlowerCenter)" />
            </g>
          </g>
        )}

        {/* STAGE 5: The Rain */}
        {stage === 5 && (
          <g>
            {/* Rain Streaks */}
            <g opacity="0.75">
              <line x1="60" y1="20" x2="45" y2="70" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
              <line x1="110" y1="10" x2="95" y2="60" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="170" y1="25" x2="155" y2="75" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
              <line x1="220" y1="15" x2="205" y2="65" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
              <line x1="80" y1="80" x2="65" y2="130" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
              <line x1="200" y1="90" x2="185" y2="140" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Bent Stem (bending gently with the rain, resilient and unharmed) */}
            <path d="M 140 244 Q 130 180 148 115" stroke="url(#stemGrad)" strokeWidth="6.5" strokeLinecap="round" />
            {/* Leaves drooping slightly */}
            <path d="M 135 185 Q 85 185 88 170 Q 115 168 135 180" fill="#22c55e" stroke="#15803d" strokeWidth="1.5" />
            <path d="M 142 160 Q 190 160 185 145 Q 160 142 142 155" fill="#22c55e" stroke="#15803d" strokeWidth="1.5" />

            {/* Bending Flower Blossom */}
            <g transform="translate(148, 110) rotate(12)">
              <ellipse cx="-18" cy="0" rx="14" ry="22" transform="rotate(-30)" fill="url(#pinkPetalGrad)" />
              <ellipse cx="18" cy="0" rx="14" ry="22" transform="rotate(30)" fill="url(#pinkPetalGrad)" />
              <ellipse cx="0" cy="-16" rx="15" ry="24" fill="url(#petalGrad1)" />
              <ellipse cx="0" cy="16" rx="14" ry="20" fill="url(#petalGrad1)" />
              <circle cx="0" cy="0" r="16" fill="url(#sunFlowerCenter)" />
            </g>
          </g>
        )}

        {/* STAGE 6: Full Bloom & Butterfly */}
        {stage >= 6 && (
          <g>
            {/* Golden Morning Sunlight Glow */}
            <circle cx="140" cy="95" r="85" fill="url(#sunGlow)" opacity="0.4" />

            {/* Strong Healthy Stem */}
            <path d="M 140 244 Q 138 165 140 102" stroke="url(#stemGrad)" strokeWidth="7" strokeLinecap="round" />

            {/* Healthy Lush Leaves */}
            <path d="M 138 185 Q 80 170 82 148 Q 112 150 138 178" fill="#22c55e" stroke="#15803d" strokeWidth="1.8" />
            <path d="M 140 155 Q 200 140 196 118 Q 165 122 140 148" fill="#22c55e" stroke="#15803d" strokeWidth="1.8" />

            {/* 8 Radiant Interactive Petals */}
            <g transform="translate(140, 96)">
              {[
                { angle: 0, dx: 0, dy: -34 },
                { angle: 45, dx: 24, dy: -24 },
                { angle: 90, dx: 34, dy: 0 },
                { angle: 135, dx: 24, dy: 24 },
                { angle: 180, dx: 0, dy: 34 },
                { angle: 225, dx: -24, dy: 24 },
                { angle: 270, dx: -34, dy: 0 },
                { angle: 315, dx: -24, dy: -24 },
              ].map((p, idx) => (
                <g
                  key={idx}
                  transform={`rotate(${p.angle})`}
                  className="cursor-pointer transition-transform hover:scale-110 active:scale-95"
                  onClick={(e) => {
                    e.stopPropagation();
                    onPetalClick?.(idx);
                  }}
                >
                  <ellipse
                    cx="0"
                    cy="-34"
                    rx="14"
                    ry="26"
                    fill={idx % 2 === 0 ? 'url(#petalGrad1)' : 'url(#pinkPetalGrad)'}
                    stroke="#ca8a04"
                    strokeWidth="1.5"
                    className="drop-shadow-sm"
                  />
                  <line x1="0" y1="-18" x2="0" y2="-46" stroke="#ca8a04" strokeWidth="1.2" opacity="0.6" />
                </g>
              ))}

              {/* Glowing Center Core */}
              <circle cx="0" cy="0" r="22" fill="url(#sunFlowerCenter)" stroke="#78350f" strokeWidth="2.5" />
              {/* Pollen Seeds */}
              <circle cx="-6" cy="-6" r="2.5" fill="#fef08a" />
              <circle cx="6" cy="-6" r="2.5" fill="#fef08a" />
              <circle cx="-6" cy="6" r="2.5" fill="#fef08a" />
              <circle cx="6" cy="6" r="2.5" fill="#fef08a" />
              <circle cx="0" cy="0" r="3" fill="#fef08a" />
            </g>

            {/* Delicate Butterfly Perched Gently on top petal */}
            <g
              transform="translate(154, 48) scale(0.85)"
              className="animate-float"
            >
              {/* Left Wing */}
              <ellipse cx="-12" cy="-10" rx="14" ry="10" transform="rotate(-25)" fill="#67e8f9" stroke="#0891b2" strokeWidth="1.5" opacity="0.9" />
              <circle cx="-12" cy="-10" r="3.5" fill="#cffafe" />
              <ellipse cx="-8" cy="2" rx="10" ry="7" transform="rotate(-15)" fill="#a5f3fc" stroke="#0891b2" strokeWidth="1.2" />

              {/* Right Wing */}
              <ellipse cx="12" cy="-10" rx="14" ry="10" transform="rotate(25)" fill="#67e8f9" stroke="#0891b2" strokeWidth="1.5" opacity="0.9" />
              <circle cx="12" cy="-10" r="3.5" fill="#cffafe" />
              <ellipse cx="8" cy="2" rx="10" ry="7" transform="rotate(15)" fill="#a5f3fc" stroke="#0891b2" strokeWidth="1.2" />

              {/* Body */}
              <ellipse cx="0" cy="-4" rx="2.5" ry="10" fill="#0f172a" />
              {/* Antennae */}
              <path d="M -1 -12 Q -6 -20 -10 -18" stroke="#0f172a" strokeWidth="1" fill="none" />
              <path d="M 1 -12 Q 6 -20 10 -18" stroke="#0f172a" strokeWidth="1" fill="none" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};

