import React, { useState } from 'react';
import { RainyWindowIllustration } from '../illustrations/RainyWindowIllustration';
import { soundEngine } from '../../services/soundEngine';
import { CloudRain, Sun, Volume2, ArrowRight } from 'lucide-react';

interface Room6Props {
  onNextRoom: () => void;
  onSecretFound: (key: string, msg: string) => void;
}

export const Room6QuietSky: React.FC<Room6Props> = ({ onNextRoom, onSecretFound }) => {
  const [sunriseVal, setSunriseVal] = useState<number>(0.2); // 0 (rain) to 1 (sunrise)
  const [hasTriggeredSecret, setHasTriggeredSecret] = useState<boolean>(false);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setSunriseVal(val);

    if (val >= 0.85 && !hasTriggeredSecret) {
      setHasTriggeredSecret(true);
      soundEngine.playChime();
      onSecretFound(
        'quietSkySunrise',
        'Morning Light Unlocked: "You deserve the freedom to heal at your own pace."'
      );
    }
  };

  const handleWindowWipe = () => {
    if (sunriseVal < 0.6) {
      setSunriseVal((prev) => Math.min(1, prev + 0.05));
    }
  };

  return (
    <div className="relative max-w-4xl mx-auto px-4 py-6 sm:py-10 select-none">
      {/* Header section */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-500/10 border border-slate-400/30 text-slate-400 text-xs font-semibold uppercase tracking-wider">
          <span>🌧️</span>
          <span>Room 6</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          YOU DON'T HAVE TO BE OKAY ALL THE TIME
        </h2>

        <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-body leading-relaxed max-w-md mx-auto">
          A calm, quiet sky. No expectations to perform, explain, or pretend.
        </p>
      </div>

      {/* Main Interactive Stage Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left: Rainy Window Pane with Interactive Condensation & Sunrise Slider */}
        <div className="md:col-span-6 flex flex-col items-center space-y-4">
          <RainyWindowIllustration
            sunriseProgress={sunriseVal}
            onWipe={handleWindowWipe}
          />

          {/* Sunrise Atmosphere Slider */}
          <div className="w-full max-w-sm p-3 rounded-2xl glass-panel border border-[var(--border-color)]">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-medium mb-1.5">
              <span className="flex items-center gap-1">
                <CloudRain className="w-3.5 h-3.5 text-sky-400" />
                Quiet Rain
              </span>
              <span className="flex items-center gap-1">
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                Warm Sunrise
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.02"
              value={sunriseVal}
              onChange={handleSliderChange}
              className="w-full accent-amber-400 cursor-pointer"
              aria-label="Adjust sunrise transition"
            />
          </div>

          <button
            onClick={() => {
              soundEngine.playClick();
              soundEngine.startAmbient('rain');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-medium hover:bg-sky-500/20 transition-colors cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Play Rain Audio Ambience</span>
          </button>
        </div>

        {/* Right: Thoughtful, Respectful Empathy Message */}
        <div className="md:col-span-6 space-y-4">
          <div className="p-6 sm:p-7 rounded-3xl glass-panel border border-[var(--border-color)] shadow-xl space-y-3.5 text-xs sm:text-sm text-[var(--text-primary)] font-body leading-relaxed max-h-[460px] overflow-y-auto pr-2">
            <p>
              "Sometimes, people go through experiences that leave them tired in ways that are difficult to explain."
            </p>
            <p>
              "Sometimes, the lessons they learn change how they approach people, relationships, and trust."
            </p>
            <p>
              "I know there may be things you've experienced that I cannot completely understand, even when I genuinely want to."
            </p>
            <p className="font-semibold text-[var(--accent-color)]">
              "I cannot undo what hurt you, and I cannot decide what your healing should look like."
            </p>
            <p>
              "I also don't want to tell you whom to forget, what to feel, or when you should be ready to move forward."
            </p>
            <p>
              "Your feelings are yours, and you deserve the time and space to understand them."
            </p>
            <p className="border-l-2 border-[var(--accent-color)] pl-3 italic text-[var(--text-secondary)]">
              "All I hope is that you remember that you deserve kindness, respect, peace, and relationships in which you feel comfortable being yourself."
            </p>
            <p>
              "And if you ever choose to share something with me, I hope I can learn to listen without immediately turning it into a lecture, a solution, or a thousand-word paragraph."
            </p>
            <p>
              "Sometimes, being heard is enough."
            </p>
            <p>
              "Sometimes, silence is what a person needs."
            </p>
            <p className="font-medium text-[var(--text-primary)]">
              "I'm learning to respect both."
            </p>

            <div className="pt-3 border-t border-[var(--border-color)]">
              <span className="text-xs font-bold text-amber-500 dark:text-amber-400 block">
                "You deserve the freedom to heal at your own pace."
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="mt-10 pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[var(--text-muted)] text-center sm:text-left">
          Next stop: The story behind the Doraemon nickname and psychiatric jokes...
        </p>

        <button
          onClick={() => {
            soundEngine.playWhoosh();
            onNextRoom();
          }}
          className="px-6 py-3 rounded-2xl bg-[var(--accent-color)] text-white font-heading font-semibold text-xs sm:text-sm hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 shadow-md cursor-pointer"
        >
          <span>Continue to The Doraemon Connection</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

