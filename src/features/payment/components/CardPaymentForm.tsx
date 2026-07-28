import React from 'react';
import { CreditCard, Lock, ShieldCheck } from 'lucide-react';

interface CardDetailsState {
  cardNumber: string;
  cardHolder: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  saveCard: boolean;
}

interface CardPaymentFormProps {
  cardDetails: CardDetailsState;
  onChangeCardDetails: (updated: CardDetailsState) => void;
}

export const CardPaymentForm: React.FC<CardPaymentFormProps> = ({
  cardDetails,
  onChangeCardDetails,
}) => {
  const handleChange = (field: keyof CardDetailsState, value: any) => {
    onChangeCardDetails({
      ...cardDetails,
      [field]: value,
    });
  };

  const formatCardNumber = (val: string) => {
    const raw = val.replace(/\D/g, '').slice(0, 16);
    return raw.replace(/(\d{4})/g, '$1 ').trim();
  };

  return (
    <div className="space-y-4 pt-2">
      
      {/* Card Number */}
      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-zinc-300">Card Number</label>
        <div className="relative">
          <input
            type="text"
            value={formatCardNumber(cardDetails.cardNumber)}
            onChange={(e) => handleChange('cardNumber', e.target.value.replace(/\s+/g, ''))}
            placeholder="4532 0000 0000 0000"
            maxLength={19}
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-white placeholder-zinc-500 font-mono focus:outline-none focus:border-red-500"
          />
          <CreditCard className="w-5 h-5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Card Holder Name */}
      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-zinc-300">Cardholder Name</label>
        <input
          type="text"
          value={cardDetails.cardHolder}
          onChange={(e) => handleChange('cardHolder', e.target.value.toUpperCase())}
          placeholder="NAME AS PRINTED ON CARD"
          className="w-full px-4 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 uppercase tracking-wider"
        />
      </div>

      {/* Expiry & CVV */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-zinc-300">Expiry (MM/YY)</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={cardDetails.expiryMonth}
              onChange={(e) => handleChange('expiryMonth', e.target.value.slice(0, 2))}
              placeholder="MM"
              maxLength={2}
              className="w-1/2 px-3 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-center text-white placeholder-zinc-500 font-mono focus:outline-none focus:border-red-500"
            />
            <input
              type="text"
              value={cardDetails.expiryYear}
              onChange={(e) => handleChange('expiryYear', e.target.value.slice(0, 2))}
              placeholder="YY"
              maxLength={2}
              className="w-1/2 px-3 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-center text-white placeholder-zinc-500 font-mono focus:outline-none focus:border-red-500"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-zinc-300">CVV / CVC</label>
          <div className="relative">
            <input
              type="password"
              value={cardDetails.cvv}
              onChange={(e) => handleChange('cvv', e.target.value.slice(0, 4))}
              placeholder="•••"
              maxLength={4}
              className="w-full pl-4 pr-10 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-white placeholder-zinc-500 font-mono focus:outline-none focus:border-red-500"
            />
            <Lock className="w-4 h-4 text-zinc-500 absolute right-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </div>

      {/* Save card checkbox */}
      <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={cardDetails.saveCard}
          onChange={(e) => handleChange('saveCard', e.target.checked)}
          className="w-4 h-4 rounded border-zinc-700 bg-zinc-950 text-red-600 focus:ring-red-500"
        />
        <span className="text-xs text-zinc-300">Save card securely according to RBI Tokenization guidelines</span>
      </label>

      <div className="p-3 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 flex items-center gap-2.5 text-[11px] text-zinc-400">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>Supports Visa, Mastercard, RuPay, Diners Club, and Amex cards.</span>
      </div>

    </div>
  );
};
