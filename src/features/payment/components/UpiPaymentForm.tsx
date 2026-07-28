import React, { useState } from 'react';
import { QrCode, Smartphone, CheckCircle2, ShieldCheck } from 'lucide-react';

interface UpiPaymentFormProps {
  upiId: string;
  onUpiIdChange: (val: string) => void;
}

export const UpiPaymentForm: React.FC<UpiPaymentFormProps> = ({ upiId, onUpiIdChange }) => {
  const [activeSubTab, setActiveSubTab] = useState<'id' | 'qr'>('id');

  return (
    <div className="space-y-4 pt-2">
      
      {/* Sub tabs: Enter VPA ID vs Scan QR */}
      <div className="flex bg-zinc-950 p-1 rounded-2xl border border-zinc-800 text-xs font-bold">
        <button
          type="button"
          onClick={() => setActiveSubTab('id')}
          className={`flex-1 py-2 rounded-xl transition flex items-center justify-center gap-2 ${
            activeSubTab === 'id' ? 'bg-zinc-800 text-white shadow' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Smartphone className="w-4 h-4 text-emerald-400" /> Enter VPA / UPI ID
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('qr')}
          className={`flex-1 py-2 rounded-xl transition flex items-center justify-center gap-2 ${
            activeSubTab === 'qr' ? 'bg-zinc-800 text-white shadow' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <QrCode className="w-4 h-4 text-amber-400" /> Scan QR Code
        </button>
      </div>

      {activeSubTab === 'id' ? (
        <div className="space-y-3">
          <label className="block text-xs font-bold text-zinc-300">Enter Virtual Payment Address (VPA)</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={upiId}
              onChange={(e) => onUpiIdChange(e.target.value)}
              placeholder="e.g. username@okicici, mobile@paytm"
              className="flex-1 px-4 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500"
            />
          </div>
          <p className="text-[11px] text-zinc-500">
            A payment collect request will be sent directly to your GPay, PhonePe, or Paytm app.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {['@okicici', '@paytm', '@ybl', '@postbank'].map((suffix) => (
              <button
                key={suffix}
                type="button"
                onClick={() => {
                  const base = upiId.split('@')[0] || 'user';
                  onUpiIdChange(`${base}${suffix}`);
                }}
                className="px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] text-zinc-400 hover:text-white hover:border-zinc-700 transition"
              >
                {suffix}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-6 bg-zinc-950 rounded-2xl border border-zinc-800 text-center space-y-3">
          <div className="w-40 h-40 mx-auto bg-white p-3 rounded-2xl flex items-center justify-center border-4 border-emerald-500 shadow-xl">
            {/* Simulated QR Code SVG */}
            <svg className="w-full h-full text-zinc-950" viewBox="0 0 100 100" fill="currentColor">
              <path d="M0,0 h30 v30 h-30 z M40,0 h20 v10 h-20 z M70,0 h30 v30 h-30 z M10,10 h10 v10 h-10 z M80,10 h10 v10 h-10 z M0,40 h10 v20 h-10 z M20,40 h30 v10 h-30 z M60,40 h40 v10 h-40 z M0,70 h30 v30 h-30 z M40,70 h20 v30 h-20 z M70,70 h30 v30 h-30 z M10,80 h10 v10 h-10 z M80,80 h10 v10 h-10 z" />
            </svg>
          </div>
          <p className="text-xs text-zinc-300 font-bold">Scan using any UPI App (GPay, PhonePe, Paytm)</p>
          <p className="text-[11px] text-zinc-500">QR code dynamically updates upon payment confirmation</p>
        </div>
      )}

      <div className="p-3 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 flex items-center gap-2.5 text-[11px] text-zinc-400">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>No extra convenience charges applied for instant UPI transactions.</span>
      </div>

    </div>
  );
};
