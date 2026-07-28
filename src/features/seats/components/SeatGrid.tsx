import React from 'react';
import { motion } from 'motion/react';
import { Check, Lock, Ban, Accessibility, Armchair } from 'lucide-react';
import { SeatRow, Seat, SelectedSeatInfo } from '../types/seats.types';

interface SeatGridProps {
  rows: SeatRow[];
  selectedSeats: SelectedSeatInfo[];
  onToggleSeat: (seat: Seat) => void;
  onSeatNotice: (msg: string) => void;
}

export const SeatGrid: React.FC<SeatGridProps> = ({
  rows,
  selectedSeats,
  onToggleSeat,
  onSeatNotice,
}) => {
  const selectedSeatIds = new Set(selectedSeats.map((s) => s.seatId));

  // Group rows by category
  const categories = Array.from(new Set(rows.map((r) => r.category)));

  const handleSeatClick = (seat: Seat) => {
    if (seat.status === 'reserved') {
      onSeatNotice(`Seat ${seat.id} is already reserved by another ticket holder.`);
      return;
    }
    if (seat.status === 'locked') {
      onSeatNotice(`Seat ${seat.id} is temporarily locked for payment in another active session.`);
      return;
    }
    onToggleSeat(seat);
  };

  return (
    <div className="w-full space-y-8 select-none">
      
      {/* Screen Arc Indicator */}
      <div className="flex flex-col items-center justify-center space-y-2 pt-2">
        <div className="relative w-full max-w-2xl h-10 overflow-hidden flex items-center justify-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-16 rounded-t-[100%] border-t-4 border-red-500 shadow-[0_-10px_35px_rgba(239,68,68,0.5)] bg-gradient-to-b from-red-500/10 to-transparent" />
        </div>
        <div className="text-[11px] font-black tracking-widest text-zinc-400 uppercase flex items-center gap-2">
          <span>All Eyes This Way</span>
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span>Screen 1 IMAX</span>
        </div>
      </div>

      {/* Grid Container with Horizontal Scroll support on small screens */}
      <div className="overflow-x-auto pb-6 pt-2 scrollbar-none flex justify-center">
        <div className="inline-block min-w-[620px] px-4 space-y-8">
          {categories.map((catName) => {
            const catRows = rows.filter((r) => r.category === catName);
            const samplePrice = catRows[0]?.price || 300;

            return (
              <div key={catName} className="space-y-3">
                
                {/* Category Price Divider */}
                <div className="flex items-center gap-4 text-xs font-bold text-zinc-400 border-b border-zinc-800/80 pb-1.5">
                  <span className="text-white uppercase tracking-wider text-[11px] bg-zinc-900 px-3 py-1 rounded-lg border border-zinc-800">
                    {catName} — ₹{samplePrice}
                  </span>
                  <div className="h-px bg-zinc-800 flex-1" />
                </div>

                {/* Rows in this Category */}
                <div className="space-y-2.5">
                  {catRows.map((row) => {
                    const midIndex = Math.ceil(row.seats.length / 2);
                    const leftSeats = row.seats.slice(0, midIndex);
                    const rightSeats = row.seats.slice(midIndex);

                    return (
                      <div key={row.rowLabel} className="flex items-center justify-center gap-3">
                        
                        {/* Row Label Left */}
                        <div className="w-6 text-center text-xs font-black text-zinc-500 shrink-0">
                          {row.rowLabel}
                        </div>

                        {/* Left Wing Seats */}
                        <div className="flex items-center gap-1.5">
                          {leftSeats.map((seat) => renderSeatButton(seat, selectedSeatIds.has(seat.id), () => handleSeatClick(seat)))}
                        </div>

                        {/* Aisle Space Gap */}
                        <div className="w-8 sm:w-12 text-[10px] font-bold text-zinc-700 text-center uppercase tracking-tighter shrink-0 pointer-events-none">
                          Aisle
                        </div>

                        {/* Right Wing Seats */}
                        <div className="flex items-center gap-1.5">
                          {rightSeats.map((seat) => renderSeatButton(seat, selectedSeatIds.has(seat.id), () => handleSeatClick(seat)))}
                        </div>

                        {/* Row Label Right */}
                        <div className="w-6 text-center text-xs font-black text-zinc-500 shrink-0">
                          {row.rowLabel}
                        </div>

                      </div>
                    );
                  })}
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

// Helper renderer for individual seat button
function renderSeatButton(seat: Seat, isSelected: boolean, onClick: () => void) {
  if (isSelected) {
    return (
      <motion.button
        key={seat.id}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        onClick={onClick}
        title={`Seat ${seat.id} - Selected (₹${seat.price})`}
        className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-500 border border-emerald-400 text-zinc-950 font-black text-[11px] flex items-center justify-center shadow-lg shadow-emerald-500/30 transition cursor-pointer"
      >
        <Check className="w-4 h-4 stroke-[3]" />
      </motion.button>
    );
  }

  if (seat.status === 'reserved') {
    return (
      <button
        key={seat.id}
        onClick={onClick}
        title={`Seat ${seat.id} - Reserved`}
        className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-zinc-800/80 border border-zinc-700/60 text-zinc-600 font-bold text-[10px] flex items-center justify-center cursor-not-allowed"
      >
        <Ban className="w-3.5 h-3.5 opacity-50" />
      </button>
    );
  }

  if (seat.status === 'locked') {
    return (
      <button
        key={seat.id}
        onClick={onClick}
        title={`Seat ${seat.id} - Locked for payment`}
        className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-400 font-bold text-[10px] flex items-center justify-center cursor-not-allowed"
      >
        <Lock className="w-3.5 h-3.5" />
      </button>
    );
  }

  if (seat.isAccessible) {
    return (
      <button
        key={seat.id}
        onClick={onClick}
        title={`Seat ${seat.id} - Wheelchair Accessible (₹${seat.price})`}
        className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-500/10 border-2 border-blue-500/60 text-blue-400 font-bold text-[10px] flex items-center justify-center hover:bg-blue-500 hover:text-white transition cursor-pointer"
      >
        <Accessibility className="w-4 h-4" />
      </button>
    );
  }

  // Standard Available
  return (
    <button
      key={seat.id}
      onClick={onClick}
      title={`Seat ${seat.id} - ₹${seat.price}`}
      className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-zinc-950 border-2 border-emerald-500/60 text-zinc-300 font-bold text-[10px] flex items-center justify-center hover:border-emerald-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition cursor-pointer"
    >
      {seat.number}
    </button>
  );
}
