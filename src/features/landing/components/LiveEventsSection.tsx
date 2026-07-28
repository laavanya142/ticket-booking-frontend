import React, { useState } from 'react';
import { Music, Calendar, MapPin, Ticket, Star, Sparkles, ChevronRight, Trophy, Theater } from 'lucide-react';
import { LiveEvent } from '../types/landing.types';

interface LiveEventsSectionProps {
  events: LiveEvent[];
  onSelectEvent: (event: LiveEvent) => void;
}

export const LiveEventsSection: React.FC<LiveEventsSectionProps> = ({ events, onSelectEvent }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Live Events' },
    { id: 'concert', label: 'Concerts & Music' },
    { id: 'comedy', label: 'Stand-up Comedy' },
    { id: 'sports', label: 'Sports Matches' },
    { id: 'play', label: 'Theatre & Plays' },
    { id: 'activity', label: 'Workshops & Activities' },
  ];

  const safeEvents = Array.isArray(events) ? events : [];

  const filteredEvents = safeEvents.filter((e) => {
    if (activeCategory === 'all') return true;
    return e.category === activeCategory;
  });

  return (
    <section className="py-10 bg-zinc-900 border-y border-zinc-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Header & Category Pills */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Music className="w-5 h-5 text-amber-500" />
              <h2 className="text-2xl font-black tracking-tight text-white">The Best of Live Events</h2>
            </div>
            <p className="text-xs text-zinc-400 mt-1">Concerts, Comedy, Matches & Cultural Performances</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                  activeCategory === cat.id
                    ? 'bg-amber-500 text-zinc-950 font-bold shadow-md shadow-amber-500/20'
                    : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => onSelectEvent(event)}
              className="group relative bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden hover:border-amber-500/50 transition duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Event Image */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900">
                  <img
                    src={event.posterUrl}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />

                  {/* Category Pill Badge */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-zinc-900/90 text-amber-400 border border-amber-500/30 backdrop-blur">
                    {event.category}
                  </span>

                  {/* Price Tag Badge */}
                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-red-600 text-white font-extrabold text-xs shadow-lg">
                    ₹{event.startingPrice} onwards
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-4 space-y-2">
                  <h3 className="font-extrabold text-base text-white line-clamp-1 group-hover:text-amber-400 transition">
                    {event.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-amber-300 font-medium">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{event.dateStr}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                    <span className="truncate">{event.venue}, {event.cityName}</span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {event.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded text-[10px] font-semibold bg-zinc-900 text-zinc-400 border border-zinc-800">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-4 pt-0">
                <button
                  onClick={() => onSelectEvent(event)}
                  className="w-full py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-zinc-950 border border-amber-500/20 text-xs font-bold transition flex items-center justify-center gap-1.5"
                >
                  <Ticket className="w-4 h-4" /> Book Experience
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
