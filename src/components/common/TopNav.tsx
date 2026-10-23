import React, { useState } from 'react';
import type { RoomId, ThemeId, SecretState } from '../../types';
import { ROOMS } from '../../data/rooms';
import { soundEngine } from '../../services/soundEngine';
import { 
  Compass, 
  Palette, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  ChevronLeft, 
  SlidersHorizontal,
  Eye,
  Check
} from 'lucide-react';

interface TopNavProps {
  currentRoom: RoomId;
  onNavigate: (roomId: RoomId) => void;
  currentTheme: ThemeId;
  onThemeChange: (themeId: ThemeId) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenMap: () => void;
  secrets: SecretState;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentRoom,
  onNavigate,
  currentTheme,
  onThemeChange,
  isMuted,
  onToggleMute,
  onOpenMap,
  secrets,
  reducedMotion,
  onToggleReducedMotion,
}) => {
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showAudioMenu, setShowAudioMenu] = useState(false);
  const [showSecretModal, setShowSecretModal] = useState(false);

  const currentRoomMeta = ROOMS.find((r) => r.id === currentRoom) || ROOMS[0];

  const themes: { id: ThemeId; name: string; icon: string; preview: string }[] = [
    { id: 'dreamy-night', name: 'Dreamy Night', icon: '🌌', preview: 'bg-[#090b1c] border-indigo-400' },
    { id: 'pastel-garden', name: 'Pastel Garden', icon: '🌸', preview: 'bg-[#f5fbf7] border-emerald-400' },
    { id: 'doracake-bakery', name: 'Doracake Bakery', icon: '🍩', preview: 'bg-[#fffaf3] border-amber-400' },
    { id: 'quiet-rain', name: 'Quiet Rain', icon: '🌧️', preview: 'bg-[#0b1120] border-sky-400' },
    { id: 'soft-clouds', name: 'Soft Clouds', icon: '☁️', preview: 'bg-[#f0f9ff] border-blue-400' },
    { id: 'sunset-glow', name: 'Sunset Glow', icon: '🌅', preview: 'bg-[#1f112a] border-rose-400' },
  ];

  const ambientTracks = [
    { id: 'starlight', name: 'Starlight Chimes', icon: '✨' },
    { id: 'rain', name: 'Rain on Glass', icon: '🌧️' },
    { id: 'bakery', name: 'Warm Bakery Harmonies', icon: '🥐' },
    { id: 'garden', name: 'Garden Breeze', icon: '🍃' },
  ];

  const unlockedSecretsCount = Object.values(secrets).filter(Boolean).length;

  const handleBack = () => {
    soundEngine.playClick();
    if (currentRoom === 'portal') return;
    const currentIndex = ROOMS.findIndex((r) => r.id === currentRoom);
    if (currentIndex > 0) {
      onNavigate(ROOMS[currentIndex - 1].id);
    } else {
      onNavigate('portal');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full px-3 sm:px-6 py-2.5 backdrop-blur-md bg-opacity-70 border-b border-[var(--border-color)] transition-colors">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          {/* Left: Back / Home & Current Room Indicator */}
          <div className="flex items-center gap-2 sm:gap-3">
            {currentRoom !== 'portal' && (
              <button
                onClick={handleBack}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] text-xs sm:text-sm font-medium hover:border-[var(--accent-color)] transition-all cursor-pointer shadow-sm active:scale-95"
                aria-label="Back to previous room"
              >
                <ChevronLeft className="w-4 h-4 text-[var(--accent-color)]" />
                <span className="hidden xs:inline">Back</span>
              </button>
            )}

            {/* Room Title Pill */}
            <button
              onClick={onOpenMap}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] text-xs sm:text-sm font-medium hover:border-[var(--accent-color)] transition-all cursor-pointer shadow-sm group"
              title="Click to view Universe Map"
            >
              <span className="text-base sm:text-lg group-hover:scale-110 transition-transform">
                {currentRoomMeta.icon}
              </span>
              <span className="font-heading font-semibold truncate max-w-[120px] sm:max-w-[200px]">
                {currentRoomMeta.name}
              </span>
            </button>
          </div>

          {/* Right: Controls (Map, Themes, Sound, Secrets, Reduced Motion) */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Secret Tracker Pill */}
            <button
              onClick={() => {
                soundEngine.playClick();
                setShowSecretModal(true);
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-500 dark:text-amber-300 text-xs font-semibold hover:bg-amber-500/20 transition-all cursor-pointer"
              title="Discovered Secrets"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{unlockedSecretsCount}/6</span>
            </button>

            {/* Universe Map Launcher */}
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenMap();
              }}
              className="p-2 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--accent-color)] hover:text-[var(--accent-color)] transition-all cursor-pointer"
              title="Open Universe Map"
              aria-label="Open Universe Map"
            >
              <Compass className="w-4 h-4" />
            </button>

            {/* Theme Switcher Toggle */}
            <div className="relative">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setShowThemeMenu(!showThemeMenu);
                  setShowAudioMenu(false);
                }}
                className={`p-2 rounded-full bg-[var(--bg-card)] border transition-all cursor-pointer ${
                  showThemeMenu ? 'border-[var(--accent-color)] text-[var(--accent-color)]' : 'border-[var(--border-color)]'
                }`}
                title="Change Theme"
                aria-label="Change Theme"
              >
                <Palette className="w-4 h-4" />
              </button>

              {/* Theme Dropdown Menu */}
              {showThemeMenu && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl glass-panel p-2.5 shadow-2xl z-50 animate-fadeIn">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] px-2.5 py-1">
                    Universe Themes
                  </div>
                  <div className="space-y-1 mt-1">
                    {themes.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => {
                          soundEngine.playClick();
                          onThemeChange(t.id);
                          setShowThemeMenu(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                          currentTheme === t.id
                            ? 'bg-[var(--accent-glow)] text-[var(--text-primary)] font-bold'
                            : 'hover:bg-black/5 dark:hover:bg-white/5 text-[var(--text-secondary)]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{t.icon}</span>
                          <span>{t.name}</span>
                        </span>
                        {currentTheme === t.id && (
                          <Check className="w-3.5 h-3.5 text-[var(--accent-color)]" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sound Toggle & Ambient Menu */}
            <div className="relative">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setShowAudioMenu(!showAudioMenu);
                  setShowThemeMenu(false);
                }}
                className={`p-2 rounded-full bg-[var(--bg-card)] border transition-all cursor-pointer ${
                  !isMuted ? 'text-[var(--accent-color)] border-[var(--accent-color)]' : 'border-[var(--border-color)] text-[var(--text-muted)]'
                }`}
                title={isMuted ? 'Sound is Off (Tap for options)' : 'Sound is On'}
                aria-label="Sound Settings"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              {/* Audio Controls Dropdown */}
              {showAudioMenu && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl glass-panel p-3 shadow-2xl z-50 animate-fadeIn">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--border-color)]">
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Sound Settings
                    </span>
                    <button
                      onClick={() => {
                        onToggleMute();
                      }}
                      className="text-xs px-2.5 py-1 rounded-full bg-[var(--accent-glow)] text-[var(--accent-color)] font-semibold cursor-pointer hover:opacity-80 transition-opacity"
                    >
                      {isMuted ? 'Turn Sound On' : 'Mute All'}
                    </button>
                  </div>

                  {!isMuted && (
                    <>
                      <div className="text-xs text-[var(--text-muted)] mb-1.5 font-medium">
                        Ambient Soundscape:
                      </div>
                      <div className="space-y-1">
                        {ambientTracks.map((trk) => (
                          <button
                            key={trk.id}
                            onClick={() => {
                              soundEngine.playClick();
                              soundEngine.startAmbient(trk.id);
                            }}
                            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs hover:bg-black/5 dark:hover:bg-white/5 text-[var(--text-secondary)] transition-colors text-left cursor-pointer"
                          >
                            <span>{trk.icon}</span>
                            <span>{trk.name}</span>
                          </button>
                        ))}
                      </div>

                      <div className="mt-3 pt-2 border-t border-[var(--border-color)]">
                        <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-1">
                          <span>Volume</span>
                          <SlidersHorizontal className="w-3 h-3" />
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.05"
                          defaultValue={soundEngine.getVolume()}
                          onChange={(e) => soundEngine.setVolume(parseFloat(e.target.value))}
                          className="w-full accent-[var(--accent-color)] cursor-pointer"
                        />
                      </div>
                    </>
                  )}
                  {isMuted && (
                    <p className="text-xs text-[var(--text-muted)] italic py-1">
                      Audio is completely disabled. You can explore the entire universe in peaceful silence.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Reduced Motion Toggle */}
            <button
              onClick={() => {
                soundEngine.playClick();
                onToggleReducedMotion();
              }}
              className={`p-2 rounded-full bg-[var(--bg-card)] border transition-all cursor-pointer ${
                reducedMotion ? 'border-amber-400 text-amber-400' : 'border-[var(--border-color)] text-[var(--text-muted)]'
              }`}
              title={reducedMotion ? 'Reduced Motion: ON' : 'Toggle Reduced Motion'}
              aria-label="Toggle Reduced Motion"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Secret Discovery Progress Modal */}
      {showSecretModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-sm rounded-3xl glass-panel p-6 shadow-2xl border border-[var(--border-color)] text-[var(--text-primary)]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h3 className="font-heading font-bold text-lg">Chotimon's Secret Keepsakes</h3>
              </div>
              <button
                onClick={() => setShowSecretModal(false)}
                className="text-xs px-2.5 py-1 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>

            <p className="text-xs text-[var(--text-muted)] mb-4">
              Little hidden surprises tucked into this tiny universe for you to discover as you explore:
            </p>

            <div className="space-y-2.5 text-xs">
              <div className={`p-2.5 rounded-xl border flex items-center gap-2.5 ${secrets.hippoDoracake ? 'border-amber-400/40 bg-amber-500/10' : 'border-[var(--border-color)] opacity-60'}`}>
                <span>{secrets.hippoDoracake ? '✅' : '🔒'}</span>
                <div>
                  <div className="font-semibold">The Hippo's Secret Doracake</div>
                  <div className="text-[var(--text-muted)]">Find the star in the Hippopotamus Department</div>
                </div>
              </div>

              <div className={`p-2.5 rounded-xl border flex items-center gap-2.5 ${secrets.doracakeBox ? 'border-amber-400/40 bg-amber-500/10' : 'border-[var(--border-color)] opacity-60'}`}>
                <span>{secrets.doracakeBox ? '✅' : '🔒'}</span>
                <div>
                  <div className="font-semibold">The Gift Box Wish</div>
                  <div className="text-[var(--text-muted)]">Taste the three Doracakes in the Bakery</div>
                </div>
              </div>

              <div className={`p-2.5 rounded-xl border flex items-center gap-2.5 ${secrets.flowerPetals ? 'border-amber-400/40 bg-amber-500/10' : 'border-[var(--border-color)] opacity-60'}`}>
                <span>{secrets.flowerPetals ? '✅' : '🔒'}</span>
                <div>
                  <div className="font-semibold">Petals of Care</div>
                  <div className="text-[var(--text-muted)]">Tap the bloomed flower petals in the Garden</div>
                </div>
              </div>

              <div className={`p-2.5 rounded-xl border flex items-center gap-2.5 ${secrets.quietSkySunrise ? 'border-amber-400/40 bg-amber-500/10' : 'border-[var(--border-color)] opacity-60'}`}>
                <span>{secrets.quietSkySunrise ? '✅' : '🔒'}</span>
                <div>
                  <div className="font-semibold">Morning Light</div>
                  <div className="text-[var(--text-muted)]">Wipe the misty window in the Quiet Sky</div>
                </div>
              </div>

              <div className={`p-2.5 rounded-xl border flex items-center gap-2.5 ${secrets.mascotTalk ? 'border-amber-400/40 bg-amber-500/10' : 'border-[var(--border-color)] opacity-60'}`}>
                <span>{secrets.mascotTalk ? '✅' : '🔒'}</span>
                <div>
                  <div className="font-semibold">Choti-bot's Protocol</div>
                  <div className="text-[var(--text-muted)]">Tap our blue robotic cat mascot</div>
                </div>
              </div>

              <div className={`p-2.5 rounded-xl border flex items-center gap-2.5 ${secrets.finalBenchLetter ? 'border-amber-400/40 bg-amber-500/10' : 'border-[var(--border-color)] opacity-60'}`}>
                <span>{secrets.finalBenchLetter ? '✅' : '🔒'}</span>
                <div>
                  <div className="font-semibold">The Bench Keepsake</div>
                  <div className="text-[var(--text-muted)]">Read the final sunrise reflection</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

