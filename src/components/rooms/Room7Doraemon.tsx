import React, { useState } from 'react';
import { MascotIllustration } from '../illustrations/MascotIllustration';
import { soundEngine } from '../../services/soundEngine';
import { Sparkles, Star, ArrowRight } from 'lucide-react';

interface Room7Props {
  onNextRoom: () => void;
  onSecretFound: (key: string, msg: string) => void;
}

export const Room7Doraemon: React.FC<Room7Props> = ({ onNextRoom, onSecretFound }) => {
  const [doracakeTapped, setDoracakeTapped] = useState<boolean>(false);
  const [mascotState, setMascotState] = useState<'normal' | 'holdingDoracake' | 'waving' | 'winking' | 'eating'>('holdingDoracake');

  const handleDoracakeClick = () => {
    soundEngine.playChime();
    soundEngine.playMunch();
    setDoracakeTapped(true);
    setMascotState('winking');
    onSecretFound(
      'mascotTalk',
      'Some people become part of our happiest memories through the smallest things.'
    );
  };

  return (
    <div className="relative max-w-4xl mx-auto px-4 py-6 sm:py-10 select-none">
      {/* Header section */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-500 text-xs font-semibold uppercase tracking-wider">
          <span>🤖</span>
          <span>Room 7</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          THE LITTLE SECRET BEHIND THE DORAEMON JOKE
        </h2>

        <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-body leading-relaxed max-w-md mx-auto italic">
          "Remember when I jokingly talked about psychiatrists and depression medicine? There was something behind that joke that I never quite explained properly."
        </p>
      </div>

      {/* Main Interactive Stage Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left: Mascot offering Imaginary Doracake */}
        <div className="md:col-span-5 flex flex-col items-center justify-center space-y-4">
          <div className="relative p-6 rounded-3xl glass-panel border border-[var(--border-color)] shadow-xl flex flex-col items-center w-full max-w-xs sm:max-w-sm">
            <div className="animate-float">
              <MascotIllustration
                state={mascotState}
                size={190}
                onClick={() => {
                  soundEngine.playChime();
                  setMascotState((prev) => (prev === 'winking' ? 'holdingDoracake' : 'winking'));
                }}
              />
            </div>

            {/* Offered Imaginary Doracake Prompt */}
            <div className="mt-2 text-center">
              <span className="text-xs font-semibold text-[var(--text-muted)] block mb-2">
                Choti-bot offers you an imaginary Doracake:
              </span>
              <button
                onClick={handleDoracakeClick}
                className="px-4 py-2 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-500 dark:text-amber-300 text-xs font-semibold transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2 shadow-sm"
              >
                <span>🍩</span>
                <span>Tap to accept Doracake</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              </button>
            </div>

            {doracakeTapped && (
              <div className="mt-4 p-3 rounded-2xl bg-amber-400/10 border border-amber-400/30 text-xs text-amber-700 dark:text-amber-300 text-center animate-fadeIn">
                <Star className="w-4 h-4 text-amber-400 mx-auto mb-1 fill-amber-400" />
                "Some people become part of our happiest memories through the smallest things."
              </div>
            )}
          </div>
        </div>

        {/* Right: Thoughtful Explanation Message */}
        <div className="md:col-span-7 space-y-4">
          <div className="p-6 sm:p-7 rounded-3xl glass-panel border border-[var(--border-color)] shadow-xl space-y-3.5 text-xs sm:text-sm text-[var(--text-primary)] font-body leading-relaxed max-h-[460px] overflow-y-auto pr-2">
            <p>
              "Sometimes, talking with you made my difficult moments feel lighter."
            </p>
            <p>
              "Sometimes, a simple conversation helped me feel less alone with everything going on in my head."
            </p>
            <p>
              "And somewhere along the way, I started associating you with Doraemon."
            </p>
            <p className="italic text-[var(--text-secondary)]">
              "Partly because Doraemon loves Doracakes."
            </p>
            <p>
              "And partly because your presence brought me a kind of happiness that I didn’t always know how to describe."
            </p>
            <p>
              "I called you my Doraemon in my own silly way, because you became associated with comfort, laughter, and little moments that meant more to me than I could easily explain."
            </p>

            <div className="pt-2 border-t border-[var(--border-color)]">
              <span className="font-heading font-bold text-sm text-[var(--accent-color)] block mb-1">
                An Important Realization
              </span>
              <p className="font-medium">
                "You are a person, not a medicine. You have your own feelings, your own limits, your own difficult days, and your own life."
              </p>
              <p className="text-[var(--text-secondary)] mt-2">
                "You don’t have to fix me, carry my emotions, or always be available to make me feel better. I am responsible for learning how to care for myself, too."
              </p>
            </div>

            <p className="border-l-2 border-[var(--accent-color)] pl-3 text-[var(--text-primary)] font-medium">
              "I simply wanted you to know that the happiness you brought into some of my difficult days was real, and I am grateful for those moments."
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="mt-10 pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[var(--text-muted)] text-center sm:text-left">
          Next stop: The final room, where the journey comes together under a quiet morning sun...
        </p>

        <button
          onClick={() => {
            soundEngine.playWhoosh();
            onNextRoom();
          }}
          className="px-6 py-3 rounded-2xl bg-[var(--accent-color)] text-white font-heading font-semibold text-xs sm:text-sm hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 shadow-md cursor-pointer"
        >
          <span>Continue to The Final Room</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

