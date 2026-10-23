import React, { useState } from 'react';
import { soundEngine } from '../../services/soundEngine';
import { ChevronLeft, ChevronRight, BookOpen, Sparkles } from 'lucide-react';

interface BookProps {
  onPageChange?: (page: number) => void;
  className?: string;
}

export const BookIllustration: React.FC<BookProps> = ({
  onPageChange,
  className = '',
}) => {
  const [currentPage, setCurrentPage] = useState<number>(0); // 0: Closed Cover, 1: Page 1, 2: Page 2, 3: Page 3

  const nextPage = () => {
    if (currentPage < 3) {
      soundEngine.playPageTurn();
      const next = currentPage + 1;
      setCurrentPage(next);
      onPageChange?.(next);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      soundEngine.playPageTurn();
      const prev = currentPage - 1;
      setCurrentPage(prev);
      onPageChange?.(prev);
    }
  };

  return (
    <div className={`relative max-w-xl w-full mx-auto select-none ${className}`}>
      {/* 3D Book Container */}
      <div className="relative min-h-[380px] sm:min-h-[420px] rounded-2xl bg-amber-950/20 p-2 sm:p-4 backdrop-blur-sm border border-amber-900/30 shadow-2xl flex items-center justify-center">
        {/* Closed Book State */}
        {currentPage === 0 && (
          <div
            onClick={nextPage}
            className="cursor-pointer group relative w-72 sm:w-84 h-96 sm:h-[400px] rounded-r-2xl rounded-l-md bg-gradient-to-r from-amber-900 via-amber-800 to-amber-950 p-6 flex flex-col justify-between text-amber-100 shadow-2xl border-l-8 border-amber-950 transition-all duration-300 hover:scale-[1.03] hover:shadow-amber-900/40"
          >
            {/* Book Spine Stitching */}
            <div className="absolute left-3 top-0 bottom-0 w-1 border-r border-dashed border-amber-400/40" />

            {/* Embossed Gold Border */}
            <div className="border-2 border-amber-400/50 rounded-xl h-full p-4 flex flex-col justify-between text-center relative overflow-hidden">
              <div className="absolute -right-8 -top-8 w-24 h-24 bg-amber-400/10 rounded-full blur-xl" />

              <div className="pt-4">
                <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold flex items-center justify-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  Top Secret Strategy File
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold mt-3 text-amber-100 drop-shadow">
                  The Book That Was Not A Book
                </h3>
                <p className="text-xs text-amber-200/80 mt-1 italic">
                  (Classified Doracake Dossier)
                </p>
              </div>

              {/* Center Emblem */}
              <div className="my-auto flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-amber-950/60 border border-amber-400/50 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition-transform">
                  📚🍩
                </div>
                <span className="text-xs text-amber-300/90 font-mono mt-3">
                  For: Chotimon
                </span>
              </div>

              {/* Tap prompt */}
              <div className="pb-2">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400/20 text-amber-200 text-xs font-medium border border-amber-400/30 group-hover:bg-amber-400/30 transition-colors">
                  <BookOpen className="w-4 h-4" />
                  <span>Tap to open the book</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Opened Book View (Pages 1, 2, 3) */}
        {currentPage > 0 && (
          <div className="relative w-full rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50/90 dark:from-stone-900 dark:to-neutral-900 border-2 border-amber-200/80 dark:border-amber-900/40 p-6 sm:p-8 text-amber-950 dark:text-amber-100 shadow-2xl transition-all duration-500">
            {/* Center Crease shadow */}
            <div className="absolute left-1/2 top-0 bottom-0 w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/5 dark:via-black/30 to-transparent pointer-events-none" />

            {/* Page Header */}
            <div className="flex items-center justify-between border-b border-amber-200/60 dark:border-amber-800/40 pb-3 mb-5">
              <span className="text-xs uppercase tracking-wider font-semibold text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                Dossier Page {currentPage} of 3
              </span>
              <span className="text-xs text-amber-600/80 dark:text-amber-400/70 font-mono">
                Code: CHOTIMON-DORACAKE
              </span>
            </div>

            {/* Page Content */}
            <div className="min-h-[220px] flex flex-col justify-center">
              {currentPage === 1 && (
                <div className="space-y-4 animate-fadeIn">
                  <span className="text-4xl">🤫</span>
                  <h4 className="font-heading text-xl sm:text-2xl font-bold text-amber-900 dark:text-amber-200">
                    "Well... there was a little more to that plan than I admitted."
                  </h4>
                  <p className="text-amber-800/90 dark:text-amber-300/90 leading-relaxed font-body">
                    You remember when I casually mentioned I had some books to give you? 
                    It sounded very sensible, didn't it? Very studious. Very innocent.
                  </p>
                  <p className="text-sm text-amber-700/80 dark:text-amber-400/80 italic">
                    Turn to page 2 to see the actual truth...
                  </p>
                </div>
              )}

              {currentPage === 2 && (
                <div className="space-y-4 animate-fadeIn text-center py-2">
                  <div className="inline-block p-3 rounded-full bg-amber-100 dark:bg-amber-950/60 text-4xl animate-bounce">
                    🍩✨🍩
                  </div>
                  <h4 className="font-heading text-xl sm:text-2xl font-black text-amber-900 dark:text-amber-200 uppercase tracking-wide">
                    "THE BOOKS WERE MY SECRET DORACAKE DELIVERY STRATEGY."
                  </h4>
                  <p className="text-amber-800 dark:text-amber-300 leading-relaxed max-w-md mx-auto">
                    The entire literary operation was a covert distraction. The books were merely the packaging for something much sweeter.
                  </p>
                  {/* Floating miniature doracakes around the page */}
                  <div className="flex justify-center gap-3 pt-2">
                    <span className="text-2xl animate-pulse">🍩</span>
                    <span className="text-2xl animate-bounce">🦛</span>
                    <span className="text-2xl animate-pulse">🍩</span>
                  </div>
                </div>
              )}

              {currentPage === 3 && (
                <div className="space-y-3.5 animate-fadeIn text-left text-sm sm:text-base leading-relaxed text-amber-900 dark:text-amber-100 font-body max-h-[300px] overflow-y-auto pr-1">
                  <h4 className="font-heading text-lg sm:text-xl font-bold text-amber-950 dark:text-amber-200 border-b border-amber-200 dark:border-amber-800/50 pb-2 flex items-center justify-between">
                    <span>The Full Confession</span>
                    <span className="text-xl">😭🍩</span>
                  </h4>
                  <p>
                    "Okay, I admit it. The books were my excuse to find a way to give you Doracakes. 😭🍩"
                  </p>
                  <p>
                    "You once told me to feed you with my own hands, and somehow that little thing stayed in my mind."
                  </p>
                  <p>
                    "I kept thinking about how I could actually do it. And then my wonderfully irritating brain came up with a plan: find an excuse, bring the Doracakes, and hopefully make Chotimon smile."
                  </p>
                  <p className="italic text-amber-800 dark:text-amber-300">
                    "Was it the most intelligent plan in human history? Probably not."
                  </p>
                  <p className="font-semibold text-amber-950 dark:text-amber-100">
                    "Was the thought behind it genuine? Absolutely."
                  </p>
                  <p>
                    "I wasn't trying to do something extraordinary. I simply wanted to give you something sweet, something that might brighten your day, and a little moment that felt special to me because it involved you."
                  </p>
                  <p>
                    "And honestly, if Doraemon loves Doracakes this much, how could my little Hippopotamus be left out?"
                  </p>
                  <p className="font-bold text-amber-700 dark:text-amber-300 pt-1">
                    "Case closed. The suspect is guilty of excessive Doracake planning."
                  </p>
                </div>
              )}
            </div>

            {/* Page Navigation Controls */}
            <div className="flex items-center justify-between pt-4 mt-4 border-t border-amber-200/60 dark:border-amber-800/40">
              <button
                onClick={prevPage}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-200/50 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200 text-xs font-medium hover:bg-amber-200 dark:hover:bg-amber-800/60 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{currentPage === 1 ? 'Close Cover' : 'Previous Page'}</span>
              </button>

              <div className="flex gap-1.5">
                {[1, 2, 3].map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      soundEngine.playPageTurn();
                      setCurrentPage(p);
                      onPageChange?.(p);
                    }}
                    className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                      currentPage === p 
                        ? 'bg-amber-600 dark:bg-amber-400 w-5' 
                        : 'bg-amber-300 dark:bg-amber-700/60'
                    }`}
                    aria-label={`Jump to page ${p}`}
                  />
                ))}
              </div>

              {currentPage < 3 ? (
                <button
                  onClick={nextPage}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-600 dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-semibold hover:bg-amber-700 dark:hover:bg-amber-400 transition-colors shadow-sm cursor-pointer"
                >
                  <span>Next Page</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">
                  Mystery Solved ✨
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

