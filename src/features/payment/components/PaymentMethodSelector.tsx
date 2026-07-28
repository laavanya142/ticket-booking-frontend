import React from 'react';
import { Smartphone, CreditCard, Building2, Wallet, ShieldCheck } from 'lucide-react';
import { PaymentMethodType, PaymentSessionDetails } from '../types/payment.types';
import { SavedMethodsSection } from './SavedMethodsSection';
import { UpiPaymentForm } from './UpiPaymentForm';
import { CardPaymentForm } from './CardPaymentForm';
import { NetBankingForm } from './NetBankingForm';
import { WalletsForm } from './WalletsForm';

interface PaymentMethodSelectorProps {
  session: PaymentSessionDetails;
  selectedMethodType: PaymentMethodType;
  onSelectMethodType: (type: PaymentMethodType) => void;
  selectedSavedMethodId: string | null;
  onSelectSavedMethod: (id: string) => void;

  upiId: string;
  onUpiIdChange: (val: string) => void;

  cardDetails: any;
  onChangeCardDetails: (updated: any) => void;

  selectedBank: string;
  onSelectBank: (code: string) => void;

  selectedWallet: string;
  onSelectWallet: (provider: string) => void;
}

export const PaymentMethodSelector: React.FC<PaymentMethodSelectorProps> = ({
  session,
  selectedMethodType,
  onSelectMethodType,
  selectedSavedMethodId,
  onSelectSavedMethod,
  upiId,
  onUpiIdChange,
  cardDetails,
  onChangeCardDetails,
  selectedBank,
  onSelectBank,
  selectedWallet,
  onSelectWallet,
}) => {
  const methodTabs: { id: PaymentMethodType; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'upi', label: 'UPI / QR', icon: Smartphone },
    { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
    { id: 'netbanking', label: 'Net Banking', icon: Building2 },
    { id: 'wallet', label: 'Wallets', icon: Wallet },
  ];

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 sm:p-6 space-y-6 text-white shadow-xl">
      
      {/* Saved Options First */}
      <SavedMethodsSection
        savedMethods={session.savedMethods}
        selectedMethodId={selectedSavedMethodId}
        onSelectSavedMethod={onSelectSavedMethod}
      />

      <div className="space-y-4 pt-2 border-t border-zinc-800">
        <h3 className="font-bold text-sm text-white flex items-center justify-between">
          <span>Choose Other Payment Method</span>
          <span className="text-[11px] text-zinc-500 flex items-center gap-1 font-normal">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 100% Encrypted
          </span>
        </h3>

        {/* Tab Headers */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-zinc-950 p-1.5 rounded-2xl border border-zinc-800">
          {methodTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = selectedMethodType === tab.id && !selectedSavedMethodId;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectMethodType(tab.id)}
                className={`py-2.5 px-3 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 ${
                  isActive
                    ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Form Body */}
        <div className="bg-zinc-950/60 p-4 rounded-2xl border border-zinc-800">
          {selectedMethodType === 'upi' && (
            <UpiPaymentForm upiId={upiId} onUpiIdChange={onUpiIdChange} />
          )}

          {selectedMethodType === 'card' && (
            <CardPaymentForm cardDetails={cardDetails} onChangeCardDetails={onChangeCardDetails} />
          )}

          {selectedMethodType === 'netbanking' && (
            <NetBankingForm selectedBank={selectedBank} onSelectBank={onSelectBank} />
          )}

          {selectedMethodType === 'wallet' && (
            <WalletsForm selectedWallet={selectedWallet} onSelectWallet={onSelectWallet} />
          )}
        </div>
      </div>

    </div>
  );
};
