import React from 'react';
import { ShieldCheck, Info } from 'lucide-react';
import { BookingSummaryData } from '../types/booking.types';

interface PriceBreakdownProps {
  summary: BookingSummaryData;
  discountAmount?: number;
}

export const PriceBreakdown: React.FC<PriceBreakdownProps> = ({ summary, discountAmount = 0 }) => {
  const finalGrandTotal = Math.max(0, summary.grandTotal - discountAmount);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 sm:p-6 space-y-4 text-white shadow-xl">
      <h3 className="font-bold text-sm text-white flex items-center justify-between border-b border-zinc-800 pb-3">
        <span>Payment & Price Breakdown</span>
        <span className="text-xs font-normal text-zinc-400">All prices in INR (₹)</span>
      </h3>

      <div className="space-y-3 text-xs text-zinc-300">
        
        {/* Ticket Base Total */}
        <div className="flex justify-between items-center">
          <span className="text-zinc-400">
            Ticket Base Price ({summary.ticketQuantity} {summary.ticketQuantity === 1 ? 'ticket' : 'tickets'})
          </span>
          <span className="font-semibold text-white">₹{summary.ticketPriceTotal}</span>
        </div>

        {/* Convenience Fee */}
        <div className="flex justify-between items-center text-zinc-400">
          <span className="flex items-center gap-1">
            Convenience Fee <Info className="w-3.5 h-3.5 text-zinc-500" title="Booking & platform processing fee" />
          </span>
          <span>₹{summary.convenienceFee}</span>
        </div>

        {/* Integrated Tax */}
        <div className="flex justify-between items-center text-zinc-400">
          <span>Integrated GST Tax (18%)</span>
          <span>₹{summary.taxAmount}</span>
        </div>

        {/* Coupon Discount */}
        {discountAmount > 0 && (
          <div className="flex justify-between items-center text-emerald-400 font-semibold pt-1 border-t border-zinc-800/80">
            <span>Promo Coupon Discount</span>
            <span>- ₹{discountAmount}</span>
          </div>
        )}

        {/* Grand Total */}
        <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-base font-black text-white">
          <span>Amount Payable</span>
          <span className="text-emerald-400 text-xl font-black">₹{finalGrandTotal}</span>
        </div>

      </div>

      <div className="p-3 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 flex items-center gap-2.5 text-[11px] text-zinc-400">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>100% secure 256-bit SSL encrypted checkout platform.</span>
      </div>
    </div>
  );
};
