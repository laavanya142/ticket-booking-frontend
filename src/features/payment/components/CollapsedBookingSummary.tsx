import React, { useState } from 'react';
import { Film, MapPin, Calendar, Ticket, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { PaymentSessionDetails } from '../types/payment.types';

interface CollapsedBookingSummaryProps {
  session: PaymentSessionDetails;
}

export const CollapsedBookingSummary: React.FC<CollapsedBookingSummaryProps> = ({ session }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 space-y-4 text-white shadow-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-red-600/10 border border-red-500/20 text-red-500 flex items-center justify-center shrink-0">
            <Film className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-red-400">Active Order</span>
            <h2 className="text-base font-black text-white">{session.eventTitle}</h2>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="px-3 py-1.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-xs text-zinc-300 font-bold transition flex items-center gap-1.5"
        >
          <span>{isExpanded ? 'Hide Details' : 'View Order Summary'}</span>
          {isExpanded ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
        </button>
      </div>

      {/* Primary summary strip */}
      <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-zinc-300">
          <Ticket className="w-4 h-4 text-emerald-400" />
          <span className="font-semibold">{session.seatsSummary}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-zinc-500">Booking Ref:</span>
          <span className="font-mono font-bold text-white bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
            {session.bookingId}
          </span>
        </div>
      </div>

      {/* Expanded Detailed Breakdown */}
      {isExpanded && (
        <div className="pt-3 border-t border-zinc-800 space-y-3 text-xs text-zinc-300 animate-fadeIn">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-red-500 shrink-0" />
            <span>{session.cinemaName}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-red-500 shrink-0" />
            <span>{session.showTime}</span>
          </div>

          <div className="p-3 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 flex items-center justify-between font-bold text-white">
            <span>Total Payable Amount</span>
            <span className="text-emerald-400 text-base">₹{session.amountPayable}</span>
          </div>
        </div>
      )}
    </div>
  );
};
