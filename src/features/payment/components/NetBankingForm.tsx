import React from 'react';
import { Building2, Check } from 'lucide-react';

interface NetBankingFormProps {
  selectedBank: string;
  onSelectBank: (code: string) => void;
}

export const NetBankingForm: React.FC<NetBankingFormProps> = ({
  selectedBank,
  onSelectBank,
}) => {
  const popularBanks = [
    { code: 'HDFC', name: 'HDFC Bank' },
    { code: 'SBI', name: 'State Bank of India' },
    { code: 'ICICI', name: 'ICICI Bank' },
    { code: 'AXIS', name: 'Axis Bank' },
    { code: 'KOTAK', name: 'Kotak Mahindra Bank' },
    { code: 'PNB', name: 'Punjab National Bank' },
  ];

  return (
    <div className="space-y-4 pt-2">
      <span className="block text-xs font-bold text-zinc-300">Popular Banks</span>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {popularBanks.map((bank) => {
          const isSelected = selectedBank === bank.code;
          return (
            <button
              key={bank.code}
              type="button"
              onClick={() => onSelectBank(bank.code)}
              className={`p-3 rounded-2xl border text-left transition flex items-center justify-between gap-2 ${
                isSelected
                  ? 'bg-red-950/20 border-red-500 text-white font-bold'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-red-500 shrink-0" />
                <span className="text-xs truncate">{bank.name}</span>
              </div>
              {isSelected && <Check className="w-4 h-4 text-red-500 shrink-0 stroke-[3]" />}
            </button>
          );
        })}
      </div>

      <div className="space-y-1.5 pt-2">
        <label className="block text-xs font-bold text-zinc-300">Or Select Other Bank</label>
        <select
          value={selectedBank}
          onChange={(e) => onSelectBank(e.target.value)}
          className="w-full px-4 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-white focus:outline-none focus:border-red-500"
        >
          <option value="">-- Choose from all Indian banks --</option>
          <option value="BOB">Bank of Baroda</option>
          <option value="CANARA">Canara Bank</option>
          <option value="INDUSIND">IndusInd Bank</option>
          <option value="IDFC">IDFC FIRST Bank</option>
          <option value="UNION">Union Bank of India</option>
          <option value="YES">Yes Bank</option>
        </select>
      </div>
    </div>
  );
};
