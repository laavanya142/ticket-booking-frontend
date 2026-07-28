import React, { useState } from 'react';
import { AlertTriangle, X, RefreshCw, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { UserBookingItem } from '../types/bookingHistory.types';
import { useCancelBookingMutation } from '../hooks/useBookingHistoryQuery';

interface CancelBookingModalProps {
  booking: UserBookingItem | null;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const CancelBookingModal: React.FC<CancelBookingModalProps> = ({
  booking,
  onClose,
  onShowToast,
}) => {
  const cancelMutation = useCancelBookingMutation();
  const [reason, setReason] = useState('Change of plans');

  if (!booking) return null;

  const estimatedRefund = Math.round(booking.totalAmountPaid * 0.85); // 85% policy

  const handleConfirmCancel = async () => {
    try {
      const res = await cancelMutation.mutateAsync({
        bookingId: booking.id,
        reason,
      });
      onShowToast(res.message);
      onClose();
    } catch {
      onShowToast('Failed to process cancellation. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center p-4 text-white animate-fadeIn">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 max-w-md w-full space-y-5 shadow-2xl relative">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-red-600/10 border border-red-500/20 text-red-500 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-black text-base text-white">Cancel Booking Confirmation</h3>
            <span className="text-[11px] font-mono text-zinc-400">Ref: {booking.id}</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs">
          <div className="flex justify-between text-zinc-300 font-bold">
            <span>{booking.eventTitle}</span>
            <span className="text-white">₹{booking.totalAmountPaid}</span>
          </div>
          <div className="flex justify-between text-zinc-500 text-[11px]">
            <span>{booking.cinemaName}</span>
            <span>{booking.seats.length} Tickets</span>
          </div>
        </div>

        {/* Policy breakdown */}
        <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-500/30 text-amber-200 text-xs space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Cinema Cancellation Policy (85% Refund)</span>
          </div>
          <p className="text-[11px] text-amber-300/80">
            Cancellations made prior to 2 hours before showtime are eligible for an 85% refund (₹{estimatedRefund}) credited back within 3-5 business days.
          </p>
        </div>

        {/* Reason select */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-zinc-300">Reason for Cancellation</label>
          <select
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full px-4 py-2.5 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-white focus:outline-none focus:border-red-500 cursor-pointer"
          >
            <option value="Change of plans">Change of personal plans</option>
            <option value="Booked wrong showtime">Booked wrong showtime / date</option>
            <option value="Friend/Family unavailable">Friend / family unavailable</option>
            <option value="Found alternative show">Found alternative cinema show</option>
          </select>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 font-bold text-xs transition cursor-pointer"
          >
            Keep Ticket
          </button>
          <button
            onClick={handleConfirmCancel}
            disabled={cancelMutation.isPending}
            className="flex-1 py-3 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 cursor-pointer"
          >
            {cancelMutation.isPending ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Confirm Cancel'}
          </button>
        </div>

      </div>
    </div>
  );
};
