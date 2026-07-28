import React, { useState } from 'react';
import { Calendar, MapPin, Sparkles, Clock, Info, ShieldCheck } from 'lucide-react';
import { CinemaShowtimeVenue, ShowtimeSlot } from '../types/eventDetails.types';

interface ShowtimeSelectorProps {
  venues: CinemaShowtimeVenue[];
  onSelectSlot: (venue: CinemaShowtimeVenue, slot: ShowtimeSlot) => void;
}

export const ShowtimeSelector: React.FC<ShowtimeSelectorProps> = ({
  venues,
  onSelectSlot,
}) => {
  // Generate 5 dates starting Today
  const dates = [
    { id: 'd0', label: 'TODAY', day: '27 JUL' },
    { id: 'd1', label: 'TOMORROW', day: '28 JUL' },
    { id: 'd2', label: 'WED', day: '29 JUL' },
    { id: 'd3', label: 'THU', day: '30 JUL' },
    { id: 'd4', label: 'FRI', day: '31 JUL' },
  ];

  const [selectedDateId, setSelectedDateId] = useState('d0');

  const getAvailabilityClass = (status: ShowtimeSlot['availability']) => {
    switch (status) {
      case 'almost-full':
        return 'border-amber-500/50 bg-amber-500/10 text-amber-400';
      case 'filling-fast':
        return 'border-orange-500/50 bg-orange-500/10 text-orange-400';
      case 'sold-out':
        return 'border-zinc-800 bg-zinc-900/40 text-zinc-600 opacity-50 cursor-not-allowed';
      default:
        return 'border-zinc-800 bg-zinc-950 text-white hover:border-red-500 hover:text-red-400';
    }
  };

  return (
    <section id="showtimes-section" className="space-y-6 text-white pt-2">
      
      {/* Title & Date Bar Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-red-500" /> Showtimings & Venues
            </h2>
            <p className="text-xs text-zinc-400">
              Select your preferred cinema theatre, date, and show slot to reserve seats.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-zinc-400 bg-zinc-900/80 px-3 py-1.5 rounded-xl border border-zinc-800/80">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Available
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block ml-2" /> Filling Fast
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block ml-2" /> Almost Full
          </div>
        </div>

        {/* Date Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {dates.map((d) => {
            const isSelected = selectedDateId === d.id;
            return (
              <button
                key={d.id}
                onClick={() => setSelectedDateId(d.id)}
                className={`flex flex-col items-center px-5 py-2.5 rounded-2xl border text-center shrink-0 transition ${
                  isSelected
                    ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/30'
                    : 'bg-zinc-900/80 border-zinc-800/80 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <span className="text-[10px] font-black tracking-wider uppercase opacity-80">
                  {d.label}
                </span>
                <span className="text-sm font-black">{d.day}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cinema Venues List */}
      <div className="space-y-4">
        {venues.map((venue) => (
          <div
            key={venue.id}
            className="p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-4 shadow-lg hover:border-zinc-700 transition"
          >
            {/* Cinema Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-zinc-800/80">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-base text-white hover:text-red-400 transition cursor-pointer">
                    {venue.cinemaName}
                  </h3>
                  {venue.distanceKm && (
                    <span className="text-[10px] text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded-full">
                      {venue.distanceKm} km away
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-400 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500" /> {venue.address}
                </p>
              </div>

              {/* Facilities icons */}
              <div className="flex flex-wrap gap-1.5 pt-1 sm:pt-0">
                {venue.facilities.map((fac) => (
                  <span
                    key={fac.id}
                    className="px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-[10px] font-medium text-zinc-400"
                  >
                    {fac.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Slots Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {venue.slots.map((slot) => {
                const availClass = getAvailabilityClass(slot.availability);
                const isSoldOut = slot.availability === 'sold-out';

                return (
                  <button
                    key={slot.id}
                    disabled={isSoldOut}
                    onClick={() => onSelectSlot(venue, slot)}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-between text-center transition ${availClass}`}
                  >
                    <div>
                      <div className="text-sm font-black tracking-tight">{slot.time}</div>
                      <div className="text-[10px] font-semibold opacity-80 mt-0.5">
                        {slot.format} • {slot.language}
                      </div>
                    </div>

                    <div className="mt-2 pt-1 border-t border-white/10 w-full flex items-center justify-between text-[10px]">
                      <span className="font-bold">₹{slot.priceMin} - ₹{slot.priceMax}</span>
                      {slot.cancellationAvailable && (
                        <span className="text-[9px] text-emerald-400 font-semibold" title="Cancellation Available">
                          Refundable
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};
