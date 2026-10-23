import React, { useState, useEffect } from 'react';
import { MascotIllustration } from '../illustrations/MascotIllustration';
import { soundEngine } from '../../services/soundEngine';
import { Sparkles, Volume2, VolumeX, ArrowRight } from 'lucide-react';

interface Room1Props {
  onEnter: (enableSound: boolean) => void;
  onSecretFound: (key: string, msg: string) => void;
}

export const Room1Portal: React.FC<Room1Props> = ({ onEnter, onSecretFound }) => {
  const [speechStep, setSpeechStep] = useState<number>(0);
  const [isEntering, setIsEntering] = useState<boolean>(false);
  const [mascotState, setMascotState] = useState<'normal' | 'holdingDoracake' | 'waving' | 'winking'>('waving');

  // Sequential speech bubble progression
  useEffect(() => {
    const timer1 = setTimeout(() => {
      setSpeechStep(1); // "Psst... Chotimon? 🦛"
      setMascotState('waving');
    }, 900);

    const timer2 = setTimeout(() => {
      setSpeechStep(2); // "Someone has created a tiny universe for you."
      setMascotState('holdingDoracake');
    }, 2800);

    const timer3 = setTimeout(() => {
      setSpeechStep(3); // "Okay, technically, someone slightly irritating created it."
      setMascotState('holdingDoracake');
    }, 5200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const handleEnterUniverse = (sound: boolean) => {
    setIsEntering(true);
    if (sound) {
      soundEngine.setMuted(false);
      soundEngine.playWhoosh();
      soundEngine.startAmbient('starlight');
    } else {
      soundEngine.setMuted(true);
      soundEngine.playWhoosh();
    }

    setTimeout(() => {
      onEnter(sound);
    }, 800);
  };

  const handleMascotClick = () => {
    soundEngine.playChime();
    setMascotState('winking');
    onSecretFound(
      'mascotTalk',
      'Choti-bot: "Doracake delivery protocol active! Welcome to Chotimon’s universe!"'
    );
  };

  return (
    <div className="relative min-h-[92vh] flex flex-col items-center justify-center px-4 py-8 overflow-hidden select-none">
      {/* Starfield Background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Star dots */}
        {[
          { top: '12%', left: '15%', size: 3, delay: '0.2s' },
          { top: '24%', left: '80%', size: 4, delay: '1.2s' },
          { top: '35%', left: '25%', size: 2.5, delay: '2.0s' },
          { top: '48%', left: '70%', size: 3.5, delay: '0.7s' },
          { top: '18%', left: '50%', size: 2, delay: '1.5s' },
          { top: '65%', left: '18%', size: 3, delay: '2.5s' },
          { top: '78%', left: '85%', size: 4, delay: '0.5s' },
          { top: '82%', left: '35%', size: 2.5, delay: '1.8s' },
          { top: '10%', left: '90%', size: 3, delay: '0.9s' },
          { top: '55%', left: '40%', size: 2, delay: '1.1s' },
        ].map((s, idx) => (
          <div
            key={idx}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              animationDelay: s.delay,
              boxShadow: '0 0 8px rgba(255, 255, 255, 0.8)',
            }}
          />
        ))}

        {/* Soft Drifting Nebula Clouds */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl animate-float-slow" />
      </div>

      {/* Glowing Portal Core Effect */}
      <div className={`relative mb-6 transition-all duration-1000 ${isEntering ? 'scale-150 opacity-0' : 'scale-100'}`}>
        <div className="relative flex items-center justify-center">
          {/* Animated Glow Rings */}
          <div className="absolute w-72 h-72 sm:w-84 sm:h-84 rounded-full bg-gradient-to-tr from-indigo-500/20 via-sky-400/20 to-purple-500/20 blur-2xl animate-pulse-soft" />
          <div className="absolute w-60 h-60 sm:w-72 sm:h-72 rounded-full border border-indigo-400/30 animate-spin-slow" />
          <div className="absolute w-48 h-48 sm:w-56 sm:h-56 rounded-full border border-dashed border-sky-300/40 animate-spin-slow" style={{ animationDirection: 'reverse' }} />

          {/* Interactive Mascot */}
          <div className="relative z-10 animate-float">
            <MascotIllustration
              state={mascotState}
              size={180}
              onClick={handleMascotClick}
            />
          </div>
        </div>

        {/* Mascot Speech Bubble */}
        <div className="relative z-20 max-w-xs sm:max-w-sm mx-auto -mt-3 text-center">
          <div className="inline-block px-4 py-2.5 rounded-2xl glass-panel border border-indigo-300/40 shadow-xl text-xs sm:text-sm text-[var(--text-primary)] font-medium animate-fadeIn">
            {speechStep === 0 && (
              <span className="text-[var(--text-muted)] italic">A tiny blue friend appears...</span>
            )}
            {speechStep === 1 && (
              <span className="font-semibold text-sky-400">"Psst... Chotimon? 🦛"</span>
            )}
            {speechStep === 2 && (
              <span>"Someone has created a tiny universe for you. ✨"</span>
            )}
            {speechStep >= 3 && (
              <span>"Okay, technically, someone slightly irritating created it. 🍩"</span>
            )}
          </div>
        </div>
      </div>

      {/* Main Titles */}
      <div className={`text-center max-w-xl mx-auto space-y-3 z-10 transition-all duration-700 ${isEntering ? 'opacity-0 translate-y-4' : 'opacity-100'}`}>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-400 text-xs font-semibold tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          Interactive Universe
        </div>

        <h1 className="font-heading text-4xl sm:text-6xl font-extrabold tracking-tight text-[var(--text-primary)] drop-shadow-md">
          HIPPO MAT HO <span className="inline-block hover:rotate-12 transition-transform">🦛</span>
        </h1>

        <h2 className="text-lg sm:text-2xl font-heading font-medium text-[var(--accent-color)]">
          A Little Universe for Chotimon
        </h2>

        <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md mx-auto italic font-body leading-relaxed">
          "Some feelings deserve more than a message. Some friendships deserve a little universe."
        </p>

        {/* Action Buttons */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => handleEnterUniverse(true)}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-sky-500 to-indigo-600 text-white font-heading font-bold text-sm sm:text-base shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>ENTER MY LITTLE UNIVERSE</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>

          <button
            onClick={() => handleEnterUniverse(false)}
            className="w-full sm:w-auto px-5 py-3.5 rounded-2xl glass-panel border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-color)] text-xs sm:text-sm font-medium hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <VolumeX className="w-4 h-4 text-[var(--text-muted)]" />
            <span>ENTER QUIETLY (Sound Off)</span>
          </button>
        </div>

        <div className="pt-4 flex items-center justify-center gap-4 text-xs text-[var(--text-muted)]">
          <span>Tap mascot for a secret surprise ⭐</span>
          <span>•</span>
          <span>Mobile friendly 📱</span>
        </div>
      </div>
    </div>
  );
};

