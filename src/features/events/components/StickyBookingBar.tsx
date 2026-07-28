import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowUpRight, Ticket } from 'lucide-react';
import { DetailedEventData } from '../types/eventDetails.types';

interface StickyBookingBarProps {
  event: DetailedEventData;
  onBookClick: () => void;
}

export const StickyBookingBar: React.FC<StickyBookingBarProps> = ({ event, onBookClick }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled down past 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-zinc-950/95 border-t border-zinc-800 backdrop-blur px-4 py-3 shadow-2xl transition duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left Event Title & Formats */}
        <div className="flex items-center gap-3 overflow-hidden">
          <img src={event.posterUrl} alt={event.title} className="w-10 h-14 rounded-lg object-cover shrink-0 border border-zinc-700 hidden sm:block" />
          <div className="min-w-0">
            <h4 className="font-black text-sm text-white truncate">{event.title}</h4>
            <p className="text-xs text-zinc-400 truncate">
              {event.languages.slice(0, 2).join(', ')} • {event.formats.slice(0, 2).join(', ')}
            </p>
          </div>
        </div>

        {/* Right CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right hidden sm:block">
            <span className="text-[10px] text-zinc-400 uppercase block">Tickets From</span>
            <span className="text-base font-black text-white">₹{event.startingPrice}</span>
          </div>

          <button
            onClick={onBookClick}
            className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 font-bold text-xs text-white transition shadow-lg shadow-red-600/30 flex items-center gap-2"
          >
            <Ticket className="w-4 h-4" /> Book Seats
          </button>
        </div>

      </div>
    </div>
  );
};
