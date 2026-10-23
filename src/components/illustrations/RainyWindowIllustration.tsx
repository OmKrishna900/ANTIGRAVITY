import React, { useState } from 'react';

interface RainyWindowProps {
  sunriseProgress: number; // 0 (heavy rain) to 1 (full sunrise)
  onWipe?: () => void;
  className?: string;
}

export const RainyWindowIllustration: React.FC<RainyWindowProps> = ({
  sunriseProgress = 0,
  onWipe,
  className = '',
}) => {
  const [wipedPoints, setWipedPoints] = useState<{ x: number; y: number }[]>([]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setWipedPoints((prev) => {
      const next = [...prev.slice(-30), { x, y }];
      return next;
    });
    onWipe?.();
  };

  return (
    <div
      className={`relative w-full max-w-lg aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-700/60 select-none cursor-crosshair ${className}`}
      onPointerMove={handlePointerMove}
    >
      {/* Background Atmosphere: Shifts from Rainy Moody Blue-Grey to Warm Golden Sunrise */}
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background: `radial-gradient(ellipse at 50% ${80 - sunriseProgress * 40}%, 
            rgba(${Math.round(253 * sunriseProgress + 15 * (1 - sunriseProgress))}, 
                 ${Math.round(186 * sunriseProgress + 23 * (1 - sunriseProgress))}, 
                 ${Math.round(116 * sunriseProgress + 42 * (1 - sunriseProgress))}, 0.95) 0%, 
            rgba(${Math.round(244 * sunriseProgress + 30 * (1 - sunriseProgress))}, 
                 ${Math.round(114 * sunriseProgress + 41 * (1 - sunriseProgress))}, 
                 ${Math.round(182 * sunriseProgress + 59 * (1 - sunriseProgress))}, 0.8) 50%, 
            rgba(${Math.round(147 * sunriseProgress + 15 * (1 - sunriseProgress))}, 
                 ${Math.round(51 * sunriseProgress + 23 * (1 - sunriseProgress))}, 
                 ${Math.round(234 * sunriseProgress + 42 * (1 - sunriseProgress))}, 0.9) 100%)`,
        }}
      />

      {/* Distant Soft Clouds and Hills */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="none">
          <path
            d="M 0 240 Q 100 180 200 230 Q 300 280 400 220 L 400 300 L 0 300 Z"
            fill="currentColor"
            className="text-slate-900"
          />
          <path
            d="M 0 260 Q 120 220 250 250 Q 350 280 400 250 L 400 300 L 0 300 Z"
            fill="currentColor"
            className="text-slate-950"
          />
        </svg>
      </div>

      {/* Sunrise Glowing Orb */}
      <div
        className="absolute w-36 h-36 rounded-full blur-2xl transition-all duration-1000 pointer-events-none"
        style={{
          left: '50%',
          top: `${60 - sunriseProgress * 30}%`,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(254, 240, 138, 0.9) 0%, rgba(249, 115, 22, 0.4) 60%, transparent 100%)',
          opacity: sunriseProgress,
        }}
      />

      {/* Glass Pane Reflection / Window Frame Crossbars */}
      <div className="absolute inset-0 pointer-events-none grid grid-cols-2 grid-rows-2">
        <div className="border-r-4 border-b-4 border-slate-800/40" />
        <div className="border-b-4 border-slate-800/40" />
        <div className="border-r-4 border-slate-800/40" />
        <div />
      </div>

      {/* Mist Condensation Overlay */}
      <div
        className="absolute inset-0 backdrop-blur-[5px] bg-slate-900/20 pointer-events-none transition-opacity duration-700"
        style={{ opacity: Math.max(0.2, 1 - sunriseProgress * 0.7) }}
      />

      {/* Raindrops on Glass Layer (SVG Animated) */}
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: Math.max(0.15, 1 - sunriseProgress * 0.85) }}
      >
        <defs>
          <radialGradient id="dropHighlight" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#94a3b8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#334155" stopOpacity="0.8" />
          </radialGradient>
        </defs>

        {/* Trickling Streams */}
        {[
          { x: 65, y1: 20, y2: 180, r: 3.5 },
          { x: 125, y1: 40, y2: 240, r: 4 },
          { x: 185, y1: 10, y2: 160, r: 3 },
          { x: 260, y1: 50, y2: 270, r: 4.5 },
          { x: 320, y1: 30, y2: 210, r: 3.5 },
        ].map((stream, idx) => (
          <g key={idx}>
            <path
              d={`M ${stream.x} ${stream.y1} Q ${stream.x + (idx % 2 === 0 ? 3 : -3)} ${(stream.y1 + stream.y2) / 2} ${stream.x} ${stream.y2}`}
              stroke="rgba(255, 255, 255, 0.35)"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <ellipse
              cx={stream.x}
              cy={stream.y2}
              rx={stream.r}
              ry={stream.r * 1.5}
              fill="url(#dropHighlight)"
              stroke="rgba(255, 255, 255, 0.6)"
              strokeWidth="1"
            />
          </g>
        ))}

        {/* Static Small Droplets */}
        {[
          { x: 40, y: 70, r: 2.5 },
          { x: 80, y: 130, r: 3 },
          { x: 110, y: 90, r: 2 },
          { x: 150, y: 170, r: 3.5 },
          { x: 210, y: 80, r: 2 },
          { x: 230, y: 140, r: 3 },
          { x: 290, y: 100, r: 3.5 },
          { x: 350, y: 160, r: 2.5 },
          { x: 370, y: 80, r: 3 },
          { x: 90, y: 220, r: 2.5 },
          { x: 220, y: 230, r: 3.2 },
          { x: 310, y: 250, r: 2.8 },
        ].map((drop, idx) => (
          <ellipse
            key={idx}
            cx={drop.x}
            cy={drop.y}
            rx={drop.r}
            ry={drop.r * 1.3}
            fill="url(#dropHighlight)"
            stroke="rgba(255, 255, 255, 0.5)"
            strokeWidth="0.8"
          />
        ))}
      </svg>

      {/* Interactive Wiped Trails on Glass */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {wipedPoints.map((pt, idx) => (
          <circle
            key={idx}
            cx={pt.x}
            cy={pt.y}
            r={18}
            fill="rgba(255, 255, 255, 0.2)"
            className="filter blur-sm"
          />
        ))}
      </svg>

      {/* Hint badge */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-900/60 backdrop-blur-md text-white/80 text-xs flex items-center gap-1.5 pointer-events-none shadow-md">
        <span>💧 Wipe the misty glass or drag sunrise below</span>
      </div>
    </div>
  );
};

