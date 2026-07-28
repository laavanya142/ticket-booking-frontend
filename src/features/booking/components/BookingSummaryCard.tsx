import React from 'react';
import { Calendar, Clock, MapPin, Film, Ticket, ShieldCheck, Hash } from 'lucide-react';
import { BookingSummaryData } from '../types/booking.types';

interface BookingSummaryCardProps {
  summary: BookingSummaryData;
}

export const BookingSummaryCard: React.FC<BookingSummaryCardProps> = ({ summary }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 sm:p-6 space-y-6 text-white shadow-xl">
      
      {/* Top Header & Booking Reference ID */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
        <div className="space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-red-400 bg-red-600/10 px-2.5 py-1 rounded-md border border-red-500/20">
            Booking Order Summary
          </span>
          <h2 className="text-xl font-black text-white">{summary.eventTitle}</h2>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono bg-zinc-950 border border-zinc-800 px-3 py-1.5 rounded-xl text-zinc-300 self-start sm:self-auto">
          <Hash className="w-3.5 h-3.5 text-zinc-500" />
          <span className="text-zinc-500">REF:</span>
          <span className="font-bold text-white">{summary.bookingId}</span>
        </div>
      </div>

      {/* Main Details Grid: Poster + Event Details */}
      <div className="flex flex-col sm:flex-row gap-5 items-start">
        <img
          src={summary.eventPosterUrl}
          alt={summary.eventTitle}
          className="w-28 sm:w-32 aspect-[2/3] rounded-2xl object-cover shrink-0 border border-zinc-700 shadow-md bg-zinc-950 mx-auto sm:mx-0"
        />

        <div className="flex-1 space-y-3.5 w-full">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-zinc-800 text-zinc-300 text-xs font-bold border border-zinc-700">
              {summary.format}
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-zinc-800 text-zinc-300 text-xs font-bold border border-zinc-700">
              {summary.language}
            </span>
          </div>

          <div className="space-y-1 text-xs text-zinc-300">
            <div className="flex items-center gap-2 font-bold text-white text-sm">
              <MapPin className="w-4 h-4 text-red-500 shrink-0" />
              <span>{summary.cinemaName}</span>
            </div>
            <p className="pl-6 text-zinc-400 text-xs font-medium">{summary.screenName}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-300 pt-1">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-red-500" />
              <span>{summary.showDate}</span>
            </div>
            <div className="flex items-center gap-1.5 font-bold text-white">
              <Clock className="w-4 h-4 text-red-500" />
              <span>{summary.showTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Seat & Ticket Summary Box */}
      <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-zinc-400 border-b border-zinc-800/80 pb-2">
          <span className="flex items-center gap-1.5 text-white">
            <Ticket className="w-4 h-4 text-emerald-400" /> Selected Seats ({summary.ticketQuantity})
          </span>
          <span className="text-zinc-400">{summary.seatCategorySummary}</span>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {summary.seats.map((seat) => (
            <div
              key={seat.id}
              className="px-3 py-1 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-bold text-white flex items-center gap-2"
            >
              <span>{seat.id}</span>
              <span className="text-[10px] text-zinc-400">₹{seat.price}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
