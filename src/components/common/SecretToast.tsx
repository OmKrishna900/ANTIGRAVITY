import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../../services/soundEngine';
import { Sparkles, X } from 'lucide-react';

interface SecretToastProps {
  message: string | null;
  onClose: () => void;
}

export const SecretToast: React.FC<SecretToastProps> = ({ message, onClose }) => {
  useEffect(() => {
    if (message) {
      soundEngine.playChime();
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#f59e0b', '#ec4899', '#8b5cf6', '#3b82f6', '#10b981'],
        });
      } catch {
        // Confetti fallback
      }

      const timer = setTimeout(() => {
        onClose();
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-[90%] animate-bounce">
      <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-600 text-white shadow-2xl border border-white/30 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-white/20">
            <Sparkles className="w-5 h-5 text-amber-200 animate-spin-slow" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider font-bold text-amber-200">
              Secret Keepsake Unlocked!
            </div>
            <div className="text-sm font-semibold">{message}</div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-full hover:bg-white/20 transition-colors cursor-pointer"
          aria-label="Dismiss toast"
        >
          <X className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );
};

