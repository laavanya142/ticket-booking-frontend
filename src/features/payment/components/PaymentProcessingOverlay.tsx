import React from 'react';
import { ShieldCheck, Lock, RefreshCw } from 'lucide-react';

interface PaymentProcessingOverlayProps {
  isProcessing: boolean;
}

export const PaymentProcessingOverlay: React.FC<PaymentProcessingOverlayProps> = ({ isProcessing }) => {
  if (!isProcessing) return null;

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center select-none animate-fadeIn">
      <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-6 shadow-2xl relative overflow-hidden">
        
        {/* Glow backdrop effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-red-600/20 rounded-full blur-3xl pointer-events-none" />

        {/* Spinner ring */}
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-red-500/20 border-t-red-500 animate-spin" />
          <div className="w-16 h-16 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center text-red-500 shadow-inner">
            <Lock className="w-8 h-8 animate-pulse" />
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-black text-white">Processing Payment</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Communicating securely with issuing bank and Payment Gateway (PG)...
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center gap-2 text-left">
          <RefreshCw className="w-4 h-4 text-amber-400 shrink-0 animate-spin" />
          <span>Please do not press back or refresh this browser window while authorization finishes.</span>
        </div>

        <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-500 font-mono">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>256-bit TLS Gateway Security Standard</span>
        </div>

      </div>
    </div>
  );
};
