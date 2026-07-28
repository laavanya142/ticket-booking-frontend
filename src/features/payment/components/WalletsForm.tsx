import React from 'react';
import { Wallet, Check } from 'lucide-react';

interface WalletsFormProps {
  selectedWallet: string;
  onSelectWallet: (provider: string) => void;
}

export const WalletsForm: React.FC<WalletsFormProps> = ({
  selectedWallet,
  onSelectWallet,
}) => {
  const wallets = [
    { code: 'paytm_wallet', name: 'Paytm Wallet', badge: 'Fastest' },
    { code: 'mobikwik', name: 'MobiKwik', badge: 'Cashback Offer' },
    { code: 'amazon_pay', name: 'Amazon Pay Balance', badge: 'Instant' },
    { code: 'phonepe_wallet', name: 'PhonePe Wallet', badge: 'Popular' },
  ];

  return (
    <div className="space-y-3 pt-2">
      <span className="block text-xs font-bold text-zinc-300">Select Digital Wallet</span>

      <div className="space-y-2">
        {wallets.map((wallet) => {
          const isSelected = selectedWallet === wallet.code;

          return (
            <div
              key={wallet.code}
              onClick={() => onSelectWallet(wallet.code)}
              className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                isSelected
                  ? 'bg-red-950/20 border-red-500 text-white font-bold'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-400 shrink-0">
                  <Wallet className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">{wallet.name}</span>
                  <span className="text-[10px] text-emerald-400">{wallet.badge}</span>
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
