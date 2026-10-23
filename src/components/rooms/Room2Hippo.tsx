import React, { useState } from 'react';
import { HippoIllustration } from '../illustrations/HippoIllustration';
import type { HippoMood } from '../illustrations/HippoIllustration';
import { soundEngine } from '../../services/soundEngine';
import { Sparkles, Star, ArrowRight, Heart, Coffee, HelpCircle, AlertCircle, Utensils } from 'lucide-react';

interface Room2Props {
  onNextRoom: () => void;
  onSecretFound: (key: string, msg: string) => void;
}

export const Room2Hippo: React.FC<Room2Props> = ({ onNextRoom, onSecretFound }) => {
  const [currentMood, setCurrentMood] = useState<HippoMood>('happy');
  const [hasUnlockedSecret, setHasUnlockedSecret] = useState<boolean>(false);

  const moodResponses: Record<HippoMood, { title: string; text: string; icon: React.ReactNode }> = {
    happy: {
      title: 'Department Status: Euphoric',
      text: 'Breaking news: Chotimon is happy. The entire department is celebrating. 💖🎉',
      icon: <Heart className="w-4 h-4 text-rose-500" />,
    },
    sleepy: {
      title: 'Department Status: Offline',
      text: 'Official status: unavailable for unnecessary nonsense. Do not disturb until further notice. 💤',
      icon: <Coffee className="w-4 h-4 text-indigo-400" />,
    },
    confused: {
      title: 'Department Status: Baffled',
      text: "Even the Hippopotamus Department has no idea what's happening. Brain has left the chat. ❓",
      icon: <HelpCircle className="w-4 h-4 text-purple-400" />,
    },
    offended: {
      title: 'Department Status: In Disbelief',
      text: 'Excuse me. I require three business days to recover from this disrespect. Dramatic cape flip initiated. 😤',
      icon: <AlertCircle className="w-4 h-4 text-amber-500" />,
    },
    hungry: {
      title: 'Department Status: Critical Craving',
      text: 'All departmental operations are suspended until further notice. Please provide Doracakes immediately. 🍩',
      icon: <Utensils className="w-4 h-4 text-amber-600" />,
    },
    eating: {
      title: 'Department Status: Supreme Bliss',
      text: 'Secret unlocked! One imaginary Doracake for the one and only Chotimon. Department at peak satisfaction! 🍩✨',
      icon: <Sparkles className="w-4 h-4 text-amber-400" />,
    },
  };

  const handleMoodSelect = (mood: HippoMood) => {
    soundEngine.playClick();
    setCurrentMood(mood);
  };

  const handleSecretStarClick = () => {
    soundEngine.playChime();
    soundEngine.playMunch();
    setCurrentMood('eating');
    setHasUnlockedSecret(true);
    onSecretFound(
      'hippoDoracake',
      'Secret unlocked! One imaginary Doracake for the one and only Chotimon.'
    );
  };

  return (
    <div className="relative max-w-4xl mx-auto px-4 py-6 sm:py-10 select-none">
      {/* Playful Floating Hidden Star Button */}
      <div className="absolute top-4 right-6 z-20">
        <button
          onClick={handleSecretStarClick}
          className={`p-2 rounded-full transition-all cursor-pointer ${
            hasUnlockedSecret
              ? 'bg-amber-400/20 text-amber-400 border border-amber-400/40'
              : 'text-[var(--text-muted)] hover:text-amber-400 hover:scale-125 animate-pulse'
          }`}
          title="What's this tiny star over here?"
          aria-label="Secret Star"
        >
          <Star className="w-5 h-5 fill-current" />
        </button>
      </div>

      {/* Header section */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-400/30 text-purple-400 text-xs font-semibold uppercase tracking-wider">
          <span>🦛</span>
          <span>Room 2</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          THE HIPPOPOTAMUS DEPARTMENT
        </h2>

        <div className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)] font-body leading-relaxed max-w-lg mx-auto">
          <p className="font-medium">
            "Officially known as <strong className="text-[var(--text-primary)]">Jyotishree</strong>. Affectionately known as <strong className="text-[var(--accent-color)]">Chotimon</strong>. Scientifically classified by one extremely questionable researcher as <strong className="text-purple-400">Hippopotamus</strong>."
          </p>
          <p className="text-[var(--text-muted)] italic text-xs">
            "Please note that this classification has not been approved by any scientific organisation."
          </p>
        </div>
      </div>

      {/* Interactive Stage: Hippo & Speech Bulletin */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left: Hippo Illustration with Interactive Touch */}
        <div className="md:col-span-6 flex flex-col items-center justify-center relative">
          <div className="relative group">
            {/* Soft Ambient Backdrop */}
            <div className="absolute inset-4 bg-gradient-to-tr from-purple-500/15 via-indigo-400/15 to-pink-500/15 rounded-full blur-2xl pointer-events-none" />

            <HippoIllustration
              mood={currentMood}
              size={240}
              onClick={() => {
                soundEngine.playMunch();
                setCurrentMood((prev) => (prev === 'happy' ? 'hungry' : 'happy'));
              }}
            />
          </div>

          <span className="text-xs text-[var(--text-muted)] italic mt-2">
            Tap Chotimon to poke gently 🦛
          </span>
        </div>

        {/* Right: The Mood Machine Console */}
        <div className="md:col-span-6 space-y-4">
          <div className="p-5 sm:p-6 rounded-3xl glass-panel border border-[var(--border-color)] shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
              <span className="font-heading font-bold text-sm sm:text-base flex items-center gap-2">
                <span>🎛️</span>
                The Mood Machine
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-400 font-mono">
                Model: CHOTI-2026
              </span>
            </div>

            {/* Current Mood Display Card */}
            <div className="p-4 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)] animate-fadeIn">
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent-color)] uppercase tracking-wider mb-1">
                {moodResponses[currentMood].icon}
                <span>{moodResponses[currentMood].title}</span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-primary)] font-body font-medium leading-relaxed">
                "{moodResponses[currentMood].text}"
              </p>
            </div>

            {/* Mood Selector Buttons */}
            <div>
              <span className="text-xs font-semibold text-[var(--text-muted)] block mb-2">
                Select Chotimon's Official Departmental Mood:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {(
                  [
                    { id: 'happy', label: 'Happy', emoji: '😊' },
                    { id: 'sleepy', label: 'Sleepy', emoji: '😴' },
                    { id: 'confused', label: 'Confused', emoji: '🤔' },
                    { id: 'offended', label: 'Offended', emoji: '😤' },
                    { id: 'hungry', label: 'Hungry', emoji: '🍩' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    onClick={() => handleMoodSelect(m.id)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 justify-center transition-all cursor-pointer ${
                      currentMood === m.id
                        ? 'bg-[var(--accent-color)] text-white shadow-md shadow-[var(--accent-glow)] scale-[1.02]'
                        : 'bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--accent-color)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <span>{m.emoji}</span>
                    <span>{m.label}</span>
                  </button>
                ))}

                {/* Secret Doracake Munch Mood (if discovered or triggerable) */}
                <button
                  onClick={handleSecretStarClick}
                  className={`px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 justify-center transition-all cursor-pointer ${
                    currentMood === 'eating'
                      ? 'bg-amber-500 text-white shadow-md shadow-amber-500/30'
                      : 'bg-amber-500/10 border border-amber-400/30 text-amber-500 hover:bg-amber-500/20'
                  }`}
                  title="Unlock Secret Doracake Munch"
                >
                  <span>✨</span>
                  <span>Doracake!</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="mt-10 pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[var(--text-muted)] text-center sm:text-left">
          Next stop: A mysterious bakery with an even more suspicious literary confession...
        </p>

        <button
          onClick={() => {
            soundEngine.playWhoosh();
            onNextRoom();
          }}
          className="px-6 py-3 rounded-2xl bg-[var(--accent-color)] text-white font-heading font-semibold text-xs sm:text-sm hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 shadow-md cursor-pointer"
        >
          <span>Continue to The Doracake Mystery</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

