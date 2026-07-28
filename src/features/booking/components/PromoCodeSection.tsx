import React, { useState } from 'react';
import { Tag, Sparkles, Check, AlertCircle, X } from 'lucide-react';

interface PromoCodeSectionProps {
  onApplyPromo: (code: string) => Promise<boolean>;
  onRemovePromo: () => void;
  appliedCode?: string;
  discountAmount?: number;
  isLoading?: boolean;
}

export const PromoCodeSection: React.FC<PromoCodeSectionProps> = ({
  onApplyPromo,
  onRemovePromo,
  appliedCode,
  discountAmount = 0,
  isLoading = false,
}) => {
  const [inputCode, setInputCode] = useState('');
  const [feedback, setFeedback] = useState<{ isError: boolean; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;

    setFeedback(null);
    const success = await onApplyPromo(inputCode.trim());
    if (success) {
      setFeedback({ isError: false, message: `Coupon '${inputCode.toUpperCase()}' applied!` });
    } else {
      setFeedback({ isError: true, message: 'Invalid or expired coupon code. Try EVENT100 or CINEMA20' });
    }
  };

  const handleQuickApply = async (code: string) => {
    setInputCode(code);
    setFeedback(null);
    const success = await onApplyPromo(code);
    if (success) {
      setFeedback({ isError: false, message: `Coupon '${code}' applied!` });
    } else {
      setFeedback({ isError: true, message: 'Failed to apply coupon.' });
    }
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 space-y-4 text-white shadow-xl">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-sm text-white flex items-center gap-2">
          <Tag className="w-4 h-4 text-red-500" /> Apply Coupon / Offers
        </h3>
        {appliedCode && (
          <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
            <Check className="w-3.5 h-3.5" /> Saved ₹{discountAmount}
          </span>
        )}
      </div>

      {/* Applied Promo Pill or Input form */}
      {appliedCode ? (
        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
            <div>
              <span className="font-black text-white">{appliedCode}</span>
              <p className="text-[11px] text-emerald-300">Discount of ₹{discountAmount} applied to cart total</p>
            </div>
          </div>
          <button
            onClick={onRemovePromo}
            className="p-1.5 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 text-emerald-200 transition"
            title="Remove coupon"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value.toUpperCase())}
            placeholder="Enter promo code (e.g. EVENT100)"
            className="flex-1 px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 font-mono tracking-wider uppercase"
          />
          <button
            type="submit"
            disabled={!inputCode.trim() || isLoading}
            className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-bold text-xs transition shrink-0"
          >
            {isLoading ? 'Checking...' : 'Apply'}
          </button>
        </form>
      )}

      {/* Quick Offers Tags */}
      {!appliedCode && (
        <div className="space-y-1.5 pt-1">
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Available Offers</span>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleQuickApply('EVENT100')}
              className="px-2.5 py-1 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-[11px] font-bold text-zinc-300 hover:text-white transition flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3 text-amber-400" /> EVENT100 (₹100 OFF)
            </button>
            <button
              onClick={() => handleQuickApply('CINEMA20')}
              className="px-2.5 py-1 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-[11px] font-bold text-zinc-300 hover:text-white transition flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3 text-blue-400" /> CINEMA20 (20% OFF)
            </button>
          </div>
        </div>
      )}

      {/* Feedback Alert */}
      {feedback && (
        <div className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
          feedback.isError
            ? 'bg-red-950/60 border-red-500/30 text-red-300'
            : 'bg-emerald-950/60 border-emerald-500/30 text-emerald-300'
        }`}>
          {feedback.isError ? <AlertCircle className="w-4 h-4 text-red-400 shrink-0" /> : <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
          <span>{feedback.message}</span>
        </div>
      )}

    </div>
  );
};
