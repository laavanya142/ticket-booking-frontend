import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Play, Share2, Heart, Clock, Calendar, MapPin, Sparkles, ShieldAlert, Check } from 'lucide-react';
import { DetailedEventData } from '../types/eventDetails.types';

interface EventDetailsHeroProps {
  event: DetailedEventData;
  onPlayTrailer?: (url: string) => void;
  onBookClick?: () => void;
}

export const EventDetailsHero: React.FC<EventDetailsHeroProps> = ({
  event,
  onPlayTrailer,
  onBookClick,
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="relative w-full bg-zinc-950 border-b border-zinc-800 text-white overflow-hidden">
      
      {/* Background Banner Backdrop with Overlay Blur */}
      <div className="absolute inset-0 z-0 opacity-25 filter blur-xl scale-105 pointer-events-none">
        <img src={event.bannerUrl || event.posterUrl} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="absolute inset-0 z-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-start md:items-center">
          
          {/* Left Poster Thumbnail */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-44 sm:w-56 aspect-[2/3] rounded-2xl overflow-hidden shrink-0 border-2 border-zinc-800 shadow-2xl bg-zinc-900 group mx-auto md:mx-0"
          >
            <img src={event.posterUrl} alt={event.title} className="w-full h-full object-cover" />

            {/* Age Rating Badge */}
            {event.ageRating && (
              <div className="absolute top-3 left-3 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur border border-zinc-700 text-[10px] font-black text-amber-400 uppercase">
                {event.ageRating}
              </div>
            )}

            {/* Play Trailer Overlay */}
            {event.trailerUrl && onPlayTrailer && (
              <button
                onClick={() => onPlayTrailer(event.trailerUrl!)}
                className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center gap-2"
              >
                <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl">
                  <Play className="w-5 h-5 fill-white ml-0.5" />
                </div>
                <span className="text-xs font-bold text-white bg-black/70 px-3 py-1 rounded-full border border-white/20">
                  Trailer
                </span>
              </button>
            )}
          </motion.div>

          {/* Right Details Info */}
          <div className="flex-1 space-y-4 text-center md:text-left">
            
            {/* Category / Formats pills */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span className="px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider">
                {event.category}
              </span>
              {event.formats.map((fmt) => (
                <span
                  key={fmt}
                  className="px-2.5 py-0.5 rounded-md bg-zinc-800/80 border border-zinc-700/80 text-xs font-semibold text-zinc-300"
                >
                  {fmt}
                </span>
              ))}
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              {event.title}
            </h1>

            {/* Rating & Votes Card */}
            {event.rating && (
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-inner">
                <div className="flex items-center gap-1.5 font-black text-amber-400 text-base">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  <span>{event.rating} / 10</span>
                </div>
                <div className="h-4 w-px bg-zinc-800" />
                <span className="text-xs text-zinc-400 font-medium">
                  {event.votesCount ? `${(event.votesCount / 1000).toFixed(1)}k verified ratings` : 'Audience Rating'}
                </span>
              </div>
            )}

            {/* Language & Genre */}
            <div className="text-xs sm:text-sm text-zinc-300 space-y-1">
              <div>
                <span className="text-zinc-500 uppercase text-[11px] font-bold block sm:inline sm:mr-2">Languages:</span>
                <span className="font-semibold text-white">{event.languages.join(', ')}</span>
              </div>
              <div>
                <span className="text-zinc-500 uppercase text-[11px] font-bold block sm:inline sm:mr-2">Genres:</span>
                <span className="text-zinc-300">{event.genres.join(' • ')}</span>
              </div>
            </div>

            {/* Duration / Release date / Venue */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-zinc-400 pt-1">
              {event.durationMinutes && (
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-red-500" />
                  {Math.floor(event.durationMinutes / 60)}h {event.durationMinutes % 60}m
                </span>
              )}
              {event.dateRangeStr && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-red-500" />
                  {event.dateRangeStr}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-red-500" />
                {event.cityName}
              </span>
            </div>

            {/* Quick Action Buttons */}
            <div className="pt-3 flex flex-wrap items-center justify-center md:justify-start gap-3">
              {onBookClick && (
                <button
                  onClick={onBookClick}
                  className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm transition shadow-lg shadow-red-600/30 flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" /> Book Tickets (From ₹{event.startingPrice})
                </button>
              )}

              {event.trailerUrl && onPlayTrailer && (
                <button
                  onClick={() => onPlayTrailer(event.trailerUrl!)}
                  className="px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-white font-semibold text-xs transition flex items-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" /> Watch Trailer
                </button>
              )}

              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`p-3 rounded-xl border transition ${
                  isLiked
                    ? 'bg-red-600/20 border-red-500 text-red-400'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                }`}
                title="Wishlist"
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500' : ''}`} />
              </button>

              <button
                onClick={handleShare}
                className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition"
                title="Share Event"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
