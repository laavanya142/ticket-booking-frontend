import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, Star, Ticket, Sparkles } from 'lucide-react';
import { HeroBanner } from '../types/landing.types';

interface HeroCarouselProps {
  banners: HeroBanner[];
  onOpenTrailer: (trailerUrl: string, title: string) => void;
  onBookNow: (banner: HeroBanner) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ banners, onOpenTrailer, onBookNow }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || !Array.isArray(banners) || banners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, banners]);

  if (!Array.isArray(banners) || banners.length === 0) return null;

  const current = banners[currentIndex];

  return (
    <div
      className="relative w-full overflow-hidden bg-zinc-950 text-white py-4 md:py-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl min-h-[380px] sm:min-h-[440px] md:min-h-[480px] flex items-center">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              {/* Background Image */}
              <img
                src={current.imageUrl}
                alt={current.title}
                className="w-full h-full object-cover object-center"
              />

              {/* Gradient Overlays */}
              <div className={`absolute inset-0 bg-gradient-to-r ${current.bgGradient}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Banner Content */}
          <div className="relative z-10 p-6 sm:p-10 md:p-14 max-w-2xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-red-600 text-white shadow-md shadow-red-600/30">
                {current.badgeText}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-zinc-900/80 backdrop-blur border border-zinc-700/60 text-zinc-300">
                {current.category}
              </span>
              {current.rating && (
                <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {current.rating} / 10
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              {current.title}
            </h1>

            <p className="text-base sm:text-lg font-medium text-zinc-200">
              {current.subtitle}
            </p>

            <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2 max-w-lg">
              {current.tagline}
            </p>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onBookNow(current)}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-bold text-sm shadow-xl shadow-red-600/30 hover:scale-105 transition transform"
              >
                <Ticket className="w-4 h-4" />
                <span>Book Tickets</span>
              </button>

              <button
                onClick={() => onOpenTrailer(current.trailerUrl, current.title)}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700/80 text-white font-semibold text-sm backdrop-blur transition"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Watch Trailer</span>
              </button>
            </div>
          </div>

          {/* Previous / Next Controls */}
          <button
            onClick={() => setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-zinc-900/60 hover:bg-zinc-900/90 border border-zinc-700/50 text-white backdrop-blur transition"
            aria-label="Previous banner"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % banners.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-zinc-900/60 hover:bg-zinc-900/90 border border-zinc-700/50 text-white backdrop-blur transition"
            aria-label="Next banner"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {banners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentIndex ? 'w-8 bg-red-500' : 'w-2 bg-zinc-600 hover:bg-zinc-400'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
