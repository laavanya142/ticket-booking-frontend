import React from 'react';
import { CreditCard, Smartphone, Check, Sparkles } from 'lucide-react';
import { PaymentSessionDetails } from '../types/payment.types';

interface SavedMethodsSectionProps {
  savedMethods: PaymentSessionDetails['savedMethods'];
  selectedMethodId: string | null;
  onSelectSavedMethod: (id: string) => void;
}

export const SavedMethodsSection: React.FC<SavedMethodsSectionProps> = ({
  savedMethods,
  selectedMethodId,
  onSelectSavedMethod,
}) => {
  if (!savedMethods || savedMethods.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-bold text-zinc-400">
        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        <span>Saved Payment Options (Recommended)</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {savedMethods.map((method) => {
          const isSelected = selectedMethodId === method.id;

          return (
            <div
              key={method.id}
              onClick={() => onSelectSavedMethod(method.id)}
              className={`p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                isSelected
                  ? 'bg-red-950/20 border-red-500 text-white shadow-lg shadow-red-500/10'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 shrink-0">
                  {method.type === 'card' ? <CreditCard className="w-5 h-5 text-red-400" /> : <Smartphone className="w-5 h-5 text-emerald-400" />}
                </div>
                <div>
                  <h4 className="font-bold text-xs text-white">{method.label}</h4>
                  <p className="text-[11px] text-zinc-500 font-mono">{method.subLabel}</p>
                </div>
              </div>

              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                isSelected ? 'border-red-500 bg-red-600 text-white' : 'border-zinc-700'
              }`}>
                {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
