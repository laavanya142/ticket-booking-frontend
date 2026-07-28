import React from 'react';
import { CreditCard, Sparkles, ArrowRight, Clock, AlertTriangle } from 'lucide-react';

interface StickyPaymentBarProps {
  grandTotal: number;
  discountAmount?: number;
  isTimerExpired: boolean;
  termsAccepted: boolean;
  onProceedToPayment: () => void;
}

export const StickyPaymentBar: React.FC<StickyPaymentBarProps> = ({
  grandTotal,
  discountAmount = 0,
  isTimerExpired,
  termsAccepted,
  onProceedToPayment,
}) => {
  const isDisabled = isTimerExpired || !termsAccepted;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-zinc-950/95 border-t border-zinc-800 backdrop-blur px-4 py-3.5 shadow-2xl transition duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left Total Info */}
        <div>
          <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">Grand Total Payable</span>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-emerald-400">₹{grandTotal}</span>
            {discountAmount > 0 && (
              <span className="text-xs text-zinc-500 line-through">₹{grandTotal + discountAmount}</span>
            )}
          </div>
        </div>

        {/* Right Action */}
        <div className="flex items-center gap-3">
          {isTimerExpired && (
            <span className="text-xs text-red-400 font-bold flex items-center gap-1 hidden sm:flex">
              <AlertTriangle className="w-4 h-4" /> Seat Hold Expired
            </span>
          )}

          <button
            disabled={isDisabled}
            onClick={onProceedToPayment}
            className={`px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center gap-2 ${
              isDisabled
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                : 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/30 cursor-pointer'
            }`}
          >
            <CreditCard className="w-4 h-4" /> Proceed to Payment <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>

      </div>
    </div>
  );
};
