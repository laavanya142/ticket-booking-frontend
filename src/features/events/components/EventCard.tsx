import React from 'react';
import { motion } from 'motion/react';
import { Star, Play, MapPin, Tag, ArrowRight, Sparkles } from 'lucide-react';
import { UnifiedEventItem, ViewMode } from '../types/events.types';

interface EventCardProps {
  event: UnifiedEventItem;
  viewMode?: ViewMode;
  onPlayTrailer?: (url: string) => void;
  onSelectEvent?: (id: string) => void;
}

export const EventCard: React.FC<EventCardProps> = ({
  event,
  viewMode = 'grid',
  onPlayTrailer,
  onSelectEvent,
}) => {
  const handleClick = () => {
    if (onSelectEvent) {
      onSelectEvent(event.id);
    }
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        whileHover={{ y: -2 }}
        className="group relative flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800/80 hover:border-red-500/40 transition shadow-lg overflow-hidden"
      >
        {/* Poster thumbnail */}
        <div className="relative w-full sm:w-32 h-44 sm:h-36 rounded-xl overflow-hidden shrink-0 bg-zinc-950">
          <img
            src={event.posterUrl}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
          {event.rating && (
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/80 backdrop-blur text-[11px] font-bold text-amber-400 flex items-center gap-1 border border-amber-500/30">
              <Star className="w-3 h-3 fill-amber-400" /> {event.rating}
            </div>
          )}
          {event.trailerUrl && onPlayTrailer && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPlayTrailer(event.trailerUrl!);
              }}
              className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition"
              title="Watch Trailer"
            >
              <div className="w-9 h-9 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg">
                <Play className="w-4 h-4 fill-white ml-0.5" />
              </div>
            </button>
          )}
        </div>

        {/* Content details */}
        <div className="flex-1 flex flex-col justify-between space-y-2">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-red-600/10 border border-red-500/20 text-red-400 text-[10px] font-bold uppercase tracking-wider">
                {event.category}
              </span>
              {event.isPromoted && (
                <span className="px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" /> Trending
                </span>
              )}
              {event.languages && event.languages.length > 0 && (
                <span className="text-zinc-400 text-xs">
                  • {event.languages.slice(0, 3).join(', ')}
                </span>
              )}
            </div>

            <h3
              onClick={handleClick}
              className="font-black text-lg text-white group-hover:text-red-400 transition cursor-pointer line-clamp-1"
            >
              {event.title}
            </h3>

            <div className="text-xs text-zinc-400 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>{event.durationOrDate}</span>
              {event.venueOrDirector && (
                <span className="flex items-center gap-1 text-zinc-300">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500" /> {event.venueOrDirector}
                </span>
              )}
            </div>

            {/* Formats / Genre pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {event.formats?.map((fmt) => (
                <span
                  key={fmt}
                  className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] font-semibold text-zinc-300"
                >
                  {fmt}
                </span>
              ))}
              {event.genres?.slice(0, 2).map((g) => (
                <span
                  key={g}
                  className="px-2 py-0.5 rounded bg-zinc-800/60 text-[10px] text-zinc-400"
                >
                  {g}
                </span>
              ))}
            </div>
          </div>

          {/* Price & Action */}
          <div className="pt-2 border-t border-zinc-800/60 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">
                Starting From
              </span>
              <span className="text-base font-black text-white">
                ₹{event.startingPrice}{' '}
                <span className="text-xs font-normal text-zinc-400">/ ticket</span>
              </span>
            </div>

            <button
              onClick={handleClick}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center gap-1.5 transition shadow-lg shadow-red-600/20"
            >
              Book Now <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  // Grid Mode
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col rounded-2xl bg-zinc-900 border border-zinc-800/80 hover:border-red-500/50 transition overflow-hidden shadow-lg"
    >
      {/* Poster Image Container */}
      <div className="relative w-full aspect-[2/3] overflow-hidden bg-zinc-950">
        <img
          src={event.posterUrl}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
          {event.rating ? (
            <div className="px-2.5 py-1 rounded-full bg-black/80 backdrop-blur text-xs font-black text-amber-400 flex items-center gap-1 border border-amber-500/30">
              <Star className="w-3.5 h-3.5 fill-amber-400" /> {event.rating}
              {event.votesCount && (
                <span className="text-[10px] text-zinc-400 font-normal">
                  ({(event.votesCount / 1000).toFixed(0)}k)
                </span>
              )}
            </div>
          ) : <div />}

          <span className="px-2 py-0.5 rounded-full bg-black/80 backdrop-blur text-[10px] font-bold text-red-400 uppercase border border-red-500/30">
            {event.category}
          </span>
        </div>

        {/* Hover Trailer Overlay */}
        {event.trailerUrl && onPlayTrailer && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPlayTrailer(event.trailerUrl!);
            }}
            className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center gap-2"
          >
            <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl transform scale-90 group-hover:scale-100 transition duration-300">
              <Play className="w-5 h-5 fill-white ml-0.5" />
            </div>
            <span className="text-xs font-bold text-white tracking-wider uppercase bg-black/60 px-3 py-1 rounded-full border border-white/20">
              Watch Trailer
            </span>
          </button>
        )}
      </div>

      {/* Details Footer */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-2">
        <div className="space-y-1">
          {/* Formats badges */}
          <div className="flex flex-wrap gap-1 mb-1">
            {event.formats?.slice(0, 3).map((fmt) => (
              <span
                key={fmt}
                className="px-1.5 py-0.5 rounded bg-zinc-800 text-[9px] font-semibold text-zinc-300"
              >
                {fmt}
              </span>
            ))}
          </div>

          <h3
            onClick={handleClick}
            className="font-bold text-sm sm:text-base text-white group-hover:text-red-400 transition cursor-pointer line-clamp-1"
          >
            {event.title}
          </h3>

          <p className="text-xs text-zinc-400 line-clamp-1">
            {event.durationOrDate}
          </p>

          {event.languages && (
            <p className="text-[11px] text-zinc-500 line-clamp-1">
              {event.languages.join(', ')}
            </p>
          )}
        </div>

        <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-zinc-500 block uppercase">From</span>
            <span className="text-sm font-black text-white">₹{event.startingPrice}</span>
          </div>

          <button
            onClick={handleClick}
            className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs transition shadow"
          >
            Book
          </button>
        </div>
      </div>
    </motion.div>
  );
};
