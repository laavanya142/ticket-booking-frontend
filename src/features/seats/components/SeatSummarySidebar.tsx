import React from 'react';
import { motion } from 'motion/react';
import { Ticket, ShieldCheck, Sparkles, AlertCircle, ArrowRight, X } from 'lucide-react';
import { SelectedSeatInfo, SeatLayoutData } from '../types/seats.types';

interface SeatSummarySidebarProps {
  layout: SeatLayoutData;
  selectedSeats: SelectedSeatInfo[];
  onRemoveSeat: (seatId: string) => void;
  onProceedToBooking: () => void;
  isHolding: boolean;
}

export const SeatSummarySidebar: React.FC<SeatSummarySidebarProps> = ({
  layout,
  selectedSeats,
  onRemoveSeat,
  onProceedToBooking,
  isHolding,
}) => {
  const basePriceSum = selectedSeats.reduce((acc, s) => acc + s.price, 0);
  const convenienceFee = selectedSeats.length > 0 ? Math.round(basePriceSum * 0.1) : 0;
  const gstAmount = convenienceFee > 0 ? Math.round(convenienceFee * 0.18) : 0;
  const grandTotal = basePriceSum + convenienceFee + gstAmount;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-6 text-white shadow-2xl sticky top-24">
      
      {/* Show Info Header */}
      <div className="space-y-1 pb-4 border-b border-zinc-800">
        <span className="px-2.5 py-0.5 rounded-md bg-red-600/20 border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-wider">
          {layout.format}
        </span>
        <h3 className="text-lg font-black text-white leading-snug">{layout.movieTitle}</h3>
        <p className="text-xs text-zinc-400 font-medium">{layout.cinemaName}</p>
        <p className="text-xs text-zinc-400">
          {layout.showDate} • <span className="text-white font-bold">{layout.showTime}</span>
        </p>
      </div>

      {/* Selected Seats Pills List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-zinc-400">
          <span>Selected Seats ({selectedSeats.length})</span>
          {selectedSeats.length > 0 && (
            <span className="text-[10px] text-zinc-500">Max 10 seats</span>
          )}
        </div>

        {selectedSeats.length === 0 ? (
          <div className="p-4 rounded-xl bg-zinc-950/60 border border-dashed border-zinc-800 text-center space-y-1">
            <Ticket className="w-6 h-6 text-zinc-600 mx-auto" />
            <p className="text-xs text-zinc-400 font-medium">No seats selected yet</p>
            <p className="text-[11px] text-zinc-600">Tap available seats on the layout to pick</p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto pr-1 scrollbar-thin">
            {selectedSeats.map((seat) => (
              <motion.div
                key={seat.seatId}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold"
              >
                <span>{seat.seatId}</span>
                <span className="text-[10px] text-emerald-400/80">₹{seat.price}</span>
                <button
                  onClick={() => onRemoveSeat(seat.seatId)}
                  className="hover:text-white transition ml-1"
                  title="Remove seat"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Price Breakdown */}
      {selectedSeats.length > 0 && (
        <div className="space-y-2.5 pt-4 border-t border-zinc-800 text-xs text-zinc-300">
          <div className="flex justify-between">
            <span>Ticket Base Price ({selectedSeats.length} seats)</span>
            <span className="font-semibold text-white">₹{basePriceSum}</span>
          </div>

          <div className="flex justify-between text-zinc-400">
            <span className="flex items-center gap-1">
              Convenience Fee <AlertCircle className="w-3 h-3 text-zinc-500" title="Processing fee" />
            </span>
            <span>₹{convenienceFee}</span>
          </div>

          <div className="flex justify-between text-zinc-400">
            <span>Integrated GST (18%)</span>
            <span>₹{gstAmount}</span>
          </div>

          <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between text-sm font-black text-white">
            <span>Total Amount</span>
            <span className="text-emerald-400 text-base">₹{grandTotal}</span>
          </div>
        </div>
      )}

      {/* Guarantee Badge */}
      <div className="p-3 rounded-xl bg-zinc-950/80 border border-zinc-800/80 flex items-center gap-2.5 text-[11px] text-zinc-400">
        <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
        <span>Instant official e-ticket booking confirmation guarantee.</span>
      </div>

      {/* Proceed Button */}
      <button
        disabled={selectedSeats.length === 0 || isHolding}
        onClick={onProceedToBooking}
        className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-lg ${
          selectedSeats.length > 0 && !isHolding
            ? 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/30 cursor-pointer'
            : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
        }`}
      >
        {isHolding ? (
          <>
            <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            Holding Seats...
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" /> Proceed to Booking ({selectedSeats.length}) <ArrowRight className="w-4 h-4 ml-auto" />
          </>
        )}
      </button>

    </div>
  );
};
