import React, { useState, useEffect } from 'react';
import type { RoomId, ThemeId, SecretState } from './types';
import { ROOMS } from './data/rooms';
import { soundEngine } from './services/soundEngine';
import { TopNav } from './components/common/TopNav';
import { UniverseMapModal } from './components/common/UniverseMapModal';
import { SecretToast } from './components/common/SecretToast';

// Room Components
import { Room1Portal } from './components/rooms/Room1Portal';
import { Room2Hippo } from './components/rooms/Room2Hippo';
import { Room3Doracake } from './components/rooms/Room3Doracake';
import { Room4Flower } from './components/rooms/Room4Flower';
import { Room5Letters } from './components/rooms/Room5Letters';
import { Room6QuietSky } from './components/rooms/Room6QuietSky';
import { Room7Doraemon } from './components/rooms/Room7Doraemon';
import { Room8Final } from './components/rooms/Room8Final';

export const App: React.FC = () => {
  const [currentRoom, setCurrentRoom] = useState<RoomId>('portal');
  const [currentTheme, setCurrentTheme] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('hippo_theme') as ThemeId;
    return saved || 'dreamy-night';
  });
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isMapOpen, setIsMapOpen] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [secrets, setSecrets] = useState<SecretState>(() => {
    try {
      const saved = localStorage.getItem('hippo_secrets');
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore
    }
    return {
      hippoDoracake: false,
      doracakeBox: false,
      flowerPetals: false,
      quietSkySunrise: false,
      mascotTalk: false,
      finalBenchLetter: false,
    };
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Apply Theme CSS class to document element
  useEffect(() => {
    const root = document.documentElement;
    root.className = `theme-${currentTheme} ${reducedMotion ? 'reduced-motion' : ''}`;
    localStorage.setItem('hippo_theme', currentTheme);
  }, [currentTheme, reducedMotion]);

  // Sync secrets to local storage
  useEffect(() => {
    try {
      localStorage.setItem('hippo_secrets', JSON.stringify(secrets));
    } catch {
      // Ignore
    }
  }, [secrets]);

  const handleSecretFound = (key: string, message: string) => {
    const secretKey = key as keyof SecretState;
    if (!secrets[secretKey]) {
      setSecrets((prev) => ({ ...prev, [secretKey]: true }));
      setToastMessage(message);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundEngine.setMuted(nextMuted);
    if (!nextMuted) {
      soundEngine.startAmbient('starlight');
    }
  };

  const handleNavigate = (roomId: RoomId) => {
    setCurrentRoom(roomId);
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });

    // Optional ambient context switch
    if (!isMuted) {
      if (roomId === 'rain') {
        soundEngine.startAmbient('rain');
      } else if (roomId === 'doracake') {
        soundEngine.startAmbient('bakery');
      } else if (roomId === 'flower') {
        soundEngine.startAmbient('garden');
      } else {
        soundEngine.startAmbient('starlight');
      }
    }
  };

  const handleNextRoom = (fromRoom: RoomId) => {
    const currentIndex = ROOMS.findIndex((r) => r.id === fromRoom);
    if (currentIndex >= 0 && currentIndex < ROOMS.length - 1) {
      handleNavigate(ROOMS[currentIndex + 1].id);
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 bg-[var(--bg-primary)] text-[var(--text-primary)] ${reducedMotion ? 'reduced-motion' : ''}`}>
      {/* Persistent Accessible Top Navigation Bar */}
      <TopNav
        currentRoom={currentRoom}
        onNavigate={handleNavigate}
        currentTheme={currentTheme}
        onThemeChange={(t) => setCurrentTheme(t)}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onOpenMap={() => setIsMapOpen(true)}
        secrets={secrets}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion(!reducedMotion)}
      />

      {/* Main Room Viewport */}
      <main className="flex-1 w-full max-w-7xl mx-auto flex flex-col justify-center">
        {currentRoom === 'portal' && (
          <Room1Portal
            onEnter={(enableSound) => {
              if (enableSound) {
                setIsMuted(false);
              }
              handleNavigate('hippo');
            }}
            onSecretFound={handleSecretFound}
          />
        )}

        {currentRoom === 'hippo' && (
          <Room2Hippo
            onNextRoom={() => handleNextRoom('hippo')}
            onSecretFound={handleSecretFound}
          />
        )}

        {currentRoom === 'doracake' && (
          <Room3Doracake
            onNextRoom={() => handleNextRoom('doracake')}
            onSecretFound={handleSecretFound}
          />
        )}

        {currentRoom === 'flower' && (
          <Room4Flower
            onNextRoom={() => handleNextRoom('flower')}
            onSecretFound={handleSecretFound}
          />
        )}

        {currentRoom === 'letters' && (
          <Room5Letters
            onNextRoom={() => handleNextRoom('letters')}
            onSecretFound={handleSecretFound}
          />
        )}

        {currentRoom === 'rain' && (
          <Room6QuietSky
            onNextRoom={() => handleNextRoom('rain')}
            onSecretFound={handleSecretFound}
          />
        )}

        {currentRoom === 'doraemon' && (
          <Room7Doraemon
            onNextRoom={() => handleNextRoom('doraemon')}
            onSecretFound={handleSecretFound}
          />
        )}

        {currentRoom === 'final' && (
          <Room8Final
            onNavigate={handleNavigate}
            onOpenMap={() => setIsMapOpen(true)}
            onSecretFound={handleSecretFound}
          />
        )}
      </main>

      {/* Accessible Interactive Universe Map Modal */}
      <UniverseMapModal
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        currentRoom={currentRoom}
        onSelectRoom={handleNavigate}
      />

      {/* Secret Discovery Toast */}
      <SecretToast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />

      {/* Gentle Footer */}
      <footer className="w-full py-4 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] mt-auto select-none">
        <p>
          HIPPO MAT HO 🦛🍩💙 • A Little Universe for Chotimon • Crafted with patience, care, and respect.
        </p>
      </footer>
    </div>
  );
};

export default App;
