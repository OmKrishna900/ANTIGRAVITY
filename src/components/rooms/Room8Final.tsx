import React, { useState } from 'react';
import { HippoIllustration } from '../illustrations/HippoIllustration';
import { FlowerIllustration } from '../illustrations/FlowerIllustration';
import { DoracakeIllustration } from '../illustrations/DoracakeIllustration';
import { soundEngine } from '../../services/soundEngine';
import { Sparkles, Compass, RotateCcw, ArrowLeft } from 'lucide-react';
import type { RoomId } from '../../types';

interface Room8Props {
  onNavigate: (roomId: RoomId) => void;
  onOpenMap: () => void;
  onSecretFound: (key: string, msg: string) => void;
}

export const Room8Final: React.FC<Room8Props> = ({ onNavigate, onOpenMap, onSecretFound }) => {
  const [hippoPlacedCake, setHippoPlacedCake] = useState<boolean>(false);

  const handlePlaceDoracake = () => {
    soundEngine.playChime();
    soundEngine.playMunch();
    setHippoPlacedCake(true);
    onSecretFound(
      'finalBenchLetter',
      'The Little Hippo placed a Doracake beside the flower under the morning sun.'
    );
  };

  return (
    <div className="relative max-w-4xl mx-auto px-4 py-6 sm:py-10 select-none">
      {/* Peaceful Morning Sunrise Atmosphere */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-400/30 text-rose-500 text-xs font-semibold uppercase tracking-wider">
          <span>🕊️</span>
          <span>Room 8 — The Final Destination</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          WHATEVER HAPPENS, THANK YOU, CHOTIMON
        </h2>

        <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-body leading-relaxed max-w-lg mx-auto italic">
          "A quiet sunrise over the garden, where every little memory finds its peaceful place."
        </p>
      </div>

      {/* Visual Diorama of All Previous Motifs */}
      <div className="relative p-6 sm:p-8 rounded-3xl glass-panel border border-[var(--border-color)] shadow-xl mb-10 overflow-hidden">
        {/* Soft morning sun gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-amber-400/10 via-rose-400/5 to-transparent pointer-events-none" />

        <div className="relative z-10 flex flex-wrap items-end justify-around gap-6">
          {/* Sitting Hippo */}
          <div className="flex flex-col items-center">
            <HippoIllustration
              mood={hippoPlacedCake ? 'eating' : 'happy'}
              size={170}
              onClick={handlePlaceDoracake}
            />
            <span className="text-[11px] text-[var(--text-muted)] mt-1 font-medium">
              Chotimon Hippo
            </span>
          </div>

          {/* Golden Doracake Resting on grass */}
          <div 
            onClick={handlePlaceDoracake}
            className="flex flex-col items-center cursor-pointer group"
          >
            <DoracakeIllustration
              size={85}
              glow={hippoPlacedCake}
              showSparkles={true}
            />
            <span className="text-[11px] text-amber-500 font-medium mt-1 group-hover:underline">
              {hippoPlacedCake ? 'Beside the Flower 🍩' : 'Tap to place Doracake'}
            </span>
          </div>

          {/* Peaceful Bloomed Flower with Butterfly */}
          <div className="flex flex-col items-center">
            <FlowerIllustration
              stage={6}
              size={190}
            />
            <span className="text-[11px] text-emerald-500 font-medium mt-1">
              The Little Flower
            </span>
          </div>
        </div>
      </div>

      {/* The Final Letter Container */}
      <div className="mb-10">
        <div className="p-6 sm:p-10 rounded-3xl bg-[#fffdf8] text-slate-900 shadow-2xl border-4 border-amber-200/80 font-body relative">
          {/* Letter Title */}
          <div className="border-b-2 border-amber-200/60 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-800 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                Final Keepsake Letter
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                Whatever Happens, Thank You, Chotimon.
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-500">
              17 Sept – 18 Oct 2026 & Beyond
            </span>
          </div>

          {/* Letter Body */}
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-800 max-h-[520px] overflow-y-auto pr-2">
            <p className="font-heading font-semibold text-lg text-slate-900">
              Hey, Chotimon. 💙
            </p>

            <p>
              If you've explored this little universe, then you've seen a few things I wanted to explain but didn't always know how to express properly.
            </p>

            <p>
              I know I can be an overtalker, an oversharer, and sometimes an unnecessarily complicated human being.
            </p>

            <p>
              I know I sometimes express care through so many words that I forget the other person might simply need a little quiet.
            </p>

            <p className="font-semibold text-slate-950">
              I'm sorry for the times I overwhelmed you.
            </p>

            <p>
              I cannot change the way those moments felt for you, but I can learn from them and try to do better.
            </p>

            <p>
              I miss our friendship. I miss our conversations, our silly moments, and the little things that made our bond feel special to me.
            </p>

            <p>
              I remember the chapter we shared between <strong className="text-amber-900">17 September and 18 October 2026</strong>, and I'm grateful that those memories became part of my life.
            </p>

            <p>
              Sometimes, I wish I could return to those days and experience those moments again.
            </p>

            <p>
              But I also understand that friendship isn't about keeping everything exactly as it was.
            </p>

            <p>
              People change. Feelings change. Life becomes complicated sometimes.
            </p>

            <p>
              What matters is whether we can understand each other and find a way forward that feels right for both people.
            </p>

            <p>
              I don't want to force our friendship back into its old shape. I don't want you to talk to me because you feel guilty, and I don't want my feelings to become another burden in your life.
            </p>

            <p>
              I want to learn how to care without overwhelming, how to listen without immediately explaining, and how to give space without turning it into a problem.
            </p>

            <p>
              I cannot promise to become perfect overnight.
            </p>

            <p>
              But I can acknowledge where I went wrong and make a genuine effort to grow.
            </p>

            <p className="font-medium text-amber-900 bg-amber-50 p-3 rounded-2xl border border-amber-200">
              And yes, the Doracake plan was real. The book excuse was suspicious. The Hippopotamus nickname remains scientifically questionable. 😭🍩🦛
            </p>

            <p>
              But the care behind those little things was genuine.
            </p>

            <p>
              Thank you for the conversations we shared.
            </p>

            <p>
              Thank you for the memories that became important to me.
            </p>

            <p>
              And thank you for the moments when your presence made an ordinary day feel a little lighter.
            </p>

            <p className="font-semibold text-slate-900">
              You don't owe me a particular response, and you don't have to decide anything after reading this.
            </p>

            <p>
              I simply wanted you to know what this friendship has meant to me.
            </p>

            <p>
              If, someday, we both feel comfortable continuing it, I hope we can find a way to do so with more understanding, more patience, and room for both of us to be ourselves.
            </p>

            <p>
              Until then, take care of yourself, Chotimon.
            </p>

            <p>
              Eat your imaginary Doracakes.
            </p>

            <p>
              Keep growing at your own pace.
            </p>

            <p className="font-bold text-amber-900 text-base">
              And please remember that you deserve kindness, happiness, and peace.
            </p>

            <div className="pt-4 border-t border-amber-200/80">
              <p className="font-handwriting text-2xl text-slate-900 leading-relaxed">
                With affection, a little embarrassment, and one final suspicious Doracake plan,
              </p>
              <p className="font-handwriting text-2xl text-amber-900 font-bold mt-1">
                Your slightly irritating human. 💙🍩🦛
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Final Visual Epilogue */}
      <div className="text-center space-y-4 py-6 border-t border-[var(--border-color)]">
        <p className="text-sm sm:text-base font-heading font-medium text-[var(--accent-color)] italic">
          "Some memories stay precious, even when the future is still unwritten."
        </p>

        <h3 className="font-heading text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
          Thank you for visiting this little universe. ✨
        </h3>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => {
              soundEngine.playWhoosh();
              onNavigate('flower');
            }}
            className="px-5 py-2.5 rounded-2xl glass-panel border border-[var(--border-color)] hover:border-[var(--accent-color)] text-xs sm:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer shadow-sm hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-500" />
            <span>Return to the Garden</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenMap();
            }}
            className="px-5 py-2.5 rounded-2xl bg-[var(--accent-color)] text-white text-xs sm:text-sm font-semibold hover:opacity-90 transition-all flex items-center gap-2 cursor-pointer shadow-md hover:scale-105"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Universe Map</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playWhoosh();
              onNavigate('portal');
            }}
            className="px-5 py-2.5 rounded-2xl glass-panel border border-[var(--border-color)] hover:border-[var(--accent-color)] text-xs sm:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer shadow-sm hover:scale-105"
          >
            <RotateCcw className="w-4 h-4 text-sky-400" />
            <span>Revisit Portal</span>
          </button>
        </div>
      </div>
    </div>
  );
};

