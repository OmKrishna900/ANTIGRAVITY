import React, { useState } from 'react';
import { BookIllustration } from '../illustrations/BookIllustration';
import { DoracakeIllustration } from '../illustrations/DoracakeIllustration';
import { MascotIllustration } from '../illustrations/MascotIllustration';
import { soundEngine } from '../../services/soundEngine';
import { Sparkles, Gift, ArrowRight } from 'lucide-react';

interface Room3Props {
  onNextRoom: () => void;
  onSecretFound: (key: string, msg: string) => void;
}

export const Room3Doracake: React.FC<Room3Props> = ({ onNextRoom, onSecretFound }) => {
  const [activeDoracake, setActiveDoracake] = useState<number | null>(null);
  const [exploredCakes, setExploredCakes] = useState<Set<number>>(new Set());
  const [giftBoxOpened, setGiftBoxOpened] = useState<boolean>(false);
  const [cakeBoxTapCount, setCakeBoxTapCount] = useState<number>(0);

  const doracakeMessages = [
    {
      id: 1,
      title: 'Doracake 1 — A Little Smile',
      text: 'May something small and unexpected give you a reason to smile today. 🍩✨',
      flavor: 'Honey Glazed Comfort',
    },
    {
      id: 2,
      title: 'Doracake 2 — A Little Comfort',
      text: "You don't have to have everything figured out every day. It's okay to take things one step at a time. 💙",
      flavor: 'Gentle Warmth Filling',
    },
    {
      id: 3,
      title: 'Doracake 3 — Just Because',
      text: 'No special occasion. No hidden condition. Just a little imaginary Doracake because I remembered you. 🌸',
      flavor: 'Pure Friendship Sweetness',
    },
  ];

  const handleDoracakeClick = (index: number) => {
    soundEngine.playMunch();
    setActiveDoracake(index);

    const nextSet = new Set(exploredCakes);
    nextSet.add(index);
    setExploredCakes(nextSet);

    if (nextSet.size === 3 && !giftBoxOpened) {
      setGiftBoxOpened(true);
      soundEngine.playChime();
      onSecretFound(
        'doracakeBox',
        'Some gifts are small enough to fit in your hand but meaningful enough to stay in someone’s memory.'
      );
    }
  };

  const handleGiftBoxClick = () => {
    soundEngine.playClick();
    const count = cakeBoxTapCount + 1;
    setCakeBoxTapCount(count);

    if (!giftBoxOpened && exploredCakes.size === 3) {
      setGiftBoxOpened(true);
      soundEngine.playChime();
    } else if (count >= 3) {
      soundEngine.playChime();
      onSecretFound(
        'doracakeBox',
        'Bonus Secret: A tiny constellation of imaginary mini Doracakes showered upon Chotimon!'
      );
    }
  };

  return (
    <div className="relative max-w-4xl mx-auto px-4 py-6 sm:py-10 select-none">
      {/* Bakery Atmosphere Accents */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-500 dark:text-amber-400 text-xs font-semibold uppercase tracking-wider">
          <span>🍩</span>
          <span>Room 3</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          THE GREAT DORACAKE CONSPIRACY
        </h2>

        <div className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)] font-body leading-relaxed max-w-lg mx-auto">
          <p className="font-semibold text-[var(--text-primary)] text-base">
            "Chotimon, I have a tiny confession to make."
          </p>
          <p className="text-[var(--text-muted)]">
            "Remember those books I told you I would give you? Tap the dossier below to inspect the evidence..."
          </p>
        </div>
      </div>

      {/* Main Feature: The Interactive Dossier Book */}
      <div className="mb-12">
        <BookIllustration />
      </div>

      {/* Section 2: The Three Doracakes Display */}
      <div className="my-10 p-6 sm:p-8 rounded-3xl glass-panel border border-[var(--border-color)] shadow-xl">
        <div className="text-center max-w-md mx-auto mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500 dark:text-amber-400 flex items-center justify-center gap-1.5 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            Special Freshly Baked Batch
          </span>
          <h3 className="font-heading text-xl sm:text-2xl font-bold">
            The Three Animated Doracakes
          </h3>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Tap each one on the plate to taste its little message:
          </p>
        </div>

        {/* Plate of 3 Doracakes */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center justify-items-center max-w-2xl mx-auto">
          {doracakeMessages.map((cake, idx) => (
            <div
              key={cake.id}
              onClick={() => handleDoracakeClick(idx)}
              className={`p-4 rounded-2xl flex flex-col items-center transition-all cursor-pointer ${
                activeDoracake === idx
                  ? 'bg-amber-400/20 border-2 border-amber-400 scale-105 shadow-lg'
                  : 'hover:bg-black/5 dark:hover:bg-white/5 border border-transparent'
              }`}
            >
              <DoracakeIllustration
                size={120}
                glow={activeDoracake === idx}
                label={cake.flavor}
              />
              <span className="mt-2 text-xs font-semibold text-[var(--text-secondary)]">
                {exploredCakes.has(idx) ? '✨ Tasted' : 'Tap to taste'}
              </span>
            </div>
          ))}
        </div>

        {/* Active Doracake Message Popup Display */}
        {activeDoracake !== null && (
          <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-400/40 max-w-xl mx-auto text-center animate-fadeIn">
            <div className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-1">
              {doracakeMessages[activeDoracake].title}
            </div>
            <p className="text-sm sm:text-base font-medium text-[var(--text-primary)] font-body">
              "{doracakeMessages[activeDoracake].text}"
            </p>
          </div>
        )}
      </div>

      {/* Section 3: Hidden Gift Box Interaction */}
      <div className="p-6 rounded-3xl glass-panel border border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div
            onClick={handleGiftBoxClick}
            className={`p-4 rounded-2xl transition-all cursor-pointer group ${
              giftBoxOpened
                ? 'bg-amber-400/20 text-amber-400 border border-amber-400/40 shadow-lg'
                : 'bg-black/5 dark:bg-white/5 border border-[var(--border-color)] hover:scale-105'
            }`}
            title="Tap the mysterious gift box!"
          >
            <Gift className={`w-8 h-8 ${giftBoxOpened ? 'text-amber-400 animate-bounce' : 'text-[var(--text-muted)] group-hover:text-amber-400'}`} />
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-500">
              {giftBoxOpened ? 'Secret Gift Box Unlocked ⭐' : 'Mysterious Bakery Gift Box'}
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5 max-w-md">
              {giftBoxOpened
                ? '"Some gifts are small enough to fit in your hand but meaningful enough to stay in someone’s memory."'
                : 'Explore all three Doracakes or tap the gift box to reveal what is inside.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <MascotIllustration state="holdingDoracake" size={90} />
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="mt-10 pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[var(--text-muted)] text-center sm:text-left">
          Next stop: A peaceful garden with a small flower, sunshine, rain, and quiet lessons...
        </p>

        <button
          onClick={() => {
            soundEngine.playWhoosh();
            onNextRoom();
          }}
          className="px-6 py-3 rounded-2xl bg-[var(--accent-color)] text-white font-heading font-semibold text-xs sm:text-sm hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 shadow-md cursor-pointer"
        >
          <span>Continue to The Flower Garden</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

