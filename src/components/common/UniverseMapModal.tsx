import React from 'react';
import type { RoomId } from '../../types';
import { ROOMS } from '../../data/rooms';
import { soundEngine } from '../../services/soundEngine';
import { X, Sparkles, Compass } from 'lucide-react';

interface UniverseMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRoom: RoomId;
  onSelectRoom: (roomId: RoomId) => void;
}

export const UniverseMapModal: React.FC<UniverseMapModalProps> = ({
  isOpen,
  onClose,
  currentRoom,
  onSelectRoom,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl glass-panel p-5 sm:p-8 shadow-2xl border border-[var(--border-color)] text-[var(--text-primary)]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-[var(--accent-glow)] text-[var(--accent-color)]">
              <Compass className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-xl sm:text-2xl">
                The Universe Map
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                Eight celestial destinations. Travel freely to any room anytime.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close Map"
          >
            <X className="w-6 h-6 text-[var(--text-muted)] hover:text-[var(--text-primary)]" />
          </button>
        </div>

        {/* Map Grid of 8 Rooms */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 my-6">
          {ROOMS.map((room) => {
            const isCurrent = room.id === currentRoom;

            return (
              <div
                key={room.id}
                onClick={() => {
                  soundEngine.playWhoosh();
                  onSelectRoom(room.id);
                  onClose();
                }}
                className={`group relative p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isCurrent
                    ? 'border-[var(--accent-color)] bg-[var(--accent-glow)] shadow-lg shadow-[var(--accent-glow)]'
                    : 'border-[var(--border-color)] hover:border-[var(--accent-color)] hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl sm:text-4xl group-hover:scale-110 transition-transform">
                      {room.icon}
                    </span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-black/10 dark:bg-white/10 text-[var(--text-muted)]">
                      Room {room.number}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-base sm:text-lg mb-1 group-hover:text-[var(--accent-color)] transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-xs font-medium text-[var(--accent-color)] mb-1.5 opacity-90">
                    {room.subtitle}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    {room.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[var(--border-color)] flex items-center justify-between text-xs">
                  {isCurrent ? (
                    <span className="flex items-center gap-1 text-[var(--accent-color)] font-semibold">
                      <Sparkles className="w-3.5 h-3.5" />
                      You are here
                    </span>
                  ) : (
                    <span className="text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
                      Tap to visit →
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info note */}
        <div className="pt-3 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span>💫 No pressure to complete in order. Explore as you wish.</span>
          <button
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="px-4 py-2 rounded-xl bg-[var(--accent-color)] text-white font-medium hover:opacity-90 transition-opacity cursor-pointer"
          >
            Return to Room
          </button>
        </div>
      </div>
    </div>
  );
};

