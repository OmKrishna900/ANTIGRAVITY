import React, { useState } from 'react';
import { UNSENT_LETTERS } from '../../data/letters';
import type { LetterData } from '../../types';
import { soundEngine } from '../../services/soundEngine';
import { Mail, MailOpen, X, Sparkles, ArrowRight, BookmarkCheck } from 'lucide-react';

interface Room5Props {
  onNextRoom: () => void;
  onSecretFound: (key: string, msg: string) => void;
}

export const Room5Letters: React.FC<Room5Props> = ({ onNextRoom, onSecretFound }) => {
  const [activeLetter, setActiveLetter] = useState<LetterData | null>(null);
  const [readLetters, setReadLetters] = useState<Set<string>>(new Set());

  const handleOpenLetter = (letter: LetterData) => {
    soundEngine.playPageTurn();
    setActiveLetter(letter);

    const nextRead = new Set(readLetters);
    nextRead.add(letter.id);
    setReadLetters(nextRead);

    if (nextRead.size === UNSENT_LETTERS.length) {
      onSecretFound(
        'finalBenchLetter',
        'You took time to read all six letters. Thank you for listening with such kindness.'
      );
    }
  };

  const handleCloseLetter = () => {
    soundEngine.playClick();
    setActiveLetter(null);
  };

  return (
    <div className="relative max-w-5xl mx-auto px-4 py-6 sm:py-10 select-none">
      {/* Header section */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-semibold uppercase tracking-wider">
          <span>💌</span>
          <span>Room 5</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          THE UNSENT LETTERS
        </h2>

        <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-body leading-relaxed max-w-lg mx-auto">
          Six quiet reflections written with honesty. You can read one, explore several, or simply browse without pressure.
        </p>

        <div className="flex items-center justify-center gap-2 text-xs text-[var(--text-muted)] font-mono pt-1">
          <span>{readLetters.size} of {UNSENT_LETTERS.length} letters explored</span>
        </div>
      </div>

      {/* Grid of 6 Floating Envelopes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
        {UNSENT_LETTERS.map((letter) => {
          const isRead = readLetters.has(letter.id);

          return (
            <div
              key={letter.id}
              onClick={() => handleOpenLetter(letter)}
              className={`group relative p-5 rounded-3xl glass-panel border transition-all duration-300 cursor-pointer flex flex-col justify-between hover:scale-[1.02] hover:shadow-xl ${
                isRead
                  ? 'border-sky-400/40 bg-sky-500/5'
                  : 'border-[var(--border-color)] hover:border-[var(--accent-color)]'
              }`}
            >
              {/* Envelope Header */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-2xl bg-[var(--accent-glow)] text-[var(--accent-color)] group-hover:scale-110 transition-transform">
                    {isRead ? <MailOpen className="w-5 h-5" /> : <Mail className="w-5 h-5" />}
                  </div>

                  <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-black/10 dark:bg-white/10 text-[var(--text-muted)]">
                    Letter {letter.number}
                  </span>
                </div>

                <div className="text-xs font-semibold text-[var(--accent-color)] mb-1">
                  {letter.subtitle}
                </div>

                <h3 className="font-heading font-bold text-base sm:text-lg mb-2 text-[var(--text-primary)] leading-snug">
                  {letter.title}
                </h3>

                <p className="text-xs text-[var(--text-muted)] leading-relaxed font-body line-clamp-2">
                  {letter.summary}
                </p>
              </div>

              {/* Envelope Bottom Status */}
              <div className="mt-4 pt-3 border-t border-[var(--border-color)] flex items-center justify-between text-xs">
                {isRead ? (
                  <span className="flex items-center gap-1 text-emerald-500 font-medium">
                    <BookmarkCheck className="w-3.5 h-3.5" />
                    Read
                  </span>
                ) : (
                  <span className="text-[var(--text-muted)] group-hover:text-[var(--text-primary)] flex items-center gap-1">
                    <span>Tap to unfold</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                )}
                <span className="text-[var(--text-muted)] text-[11px]">Personal Note</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Expanded Letter Modal */}
      {activeLetter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#fffdf8] text-slate-900 shadow-2xl border-4 border-amber-200/80 p-6 sm:p-10 select-text font-body">
            {/* Top Close Button */}
            <button
              onClick={handleCloseLetter}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-200/60 hover:bg-slate-300 text-slate-700 transition-colors cursor-pointer"
              aria-label="Close Letter"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Letter Header */}
            <div className="border-b-2 border-amber-200/60 pb-4 mb-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-amber-700">
                <Sparkles className="w-3.5 h-3.5" />
                Letter {activeLetter.number}: {activeLetter.subtitle}
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                {activeLetter.title}
              </h3>
            </div>

            {/* Letter Content Paragraphs */}
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-800">
              {activeLetter.content.map((paragraph, idx) => (
                <p 
                  key={idx} 
                  className={idx === 0 && paragraph.includes('Hey') ? 'font-heading font-semibold text-lg text-slate-900' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Letter Footer / Signature */}
            <div className="mt-8 pt-6 border-t-2 border-amber-200/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-600">
              <span className="font-handwriting text-xl text-slate-800">
                {activeLetter.signature || 'A quiet thought for Chotimon.'}
              </span>
              <button
                onClick={handleCloseLetter}
                className="px-4 py-2 rounded-xl bg-amber-700 text-white font-medium hover:bg-amber-800 transition-colors cursor-pointer self-end sm:self-auto"
              >
                Close Letter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="mt-8 pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[var(--text-muted)] text-center sm:text-left">
          Next stop: A quiet sky, a rainy window, and freedom to heal at your own pace...
        </p>

        <button
          onClick={() => {
            soundEngine.playWhoosh();
            onNextRoom();
          }}
          className="px-6 py-3 rounded-2xl bg-[var(--accent-color)] text-white font-heading font-semibold text-xs sm:text-sm hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 shadow-md cursor-pointer"
        >
          <span>Continue to The Quiet Sky</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

