import React, { useEffect, useState } from 'react';
import { CheckCircle2, Copy, Check, Sparkles, PartyPopper } from 'lucide-react';

interface SuccessBannerProps {
  bookingId: string;
}

export const SuccessBanner: React.FC<SuccessBannerProps> = ({ bookingId }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyId = () => {
    navigator.clipboard.writeText(bookingId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-emerald-950/40 via-zinc-900 to-zinc-900 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-2xl">
      
      {/* Decorative ambient background blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-32 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* Confetti Particle Overlay (CSS simulated sparkles) */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-4 left-1/4 w-2 h-2 rounded-full bg-amber-400 animate-ping" />
        <div className="absolute top-8 right-1/4 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-bounce" />
        <div className="absolute bottom-6 left-1/3 w-2 h-2 rounded-full bg-red-400 animate-pulse" />
        <div className="absolute top-12 right-12 w-3 h-3 rounded-full bg-blue-400 animate-ping" />
      </div>

      {/* Animated Checkmark Badge */}
      <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-emerald-500/20 border-2 border-emerald-500 animate-pulse" />
        <div className="w-16 h-16 rounded-full bg-emerald-500 text-zinc-950 flex items-center justify-center shadow-lg shadow-emerald-500/30">
          <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
        </div>
      </div>

      <div className="space-y-1.5 max-w-md mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-black uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> Order Successfully Processed
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Booking Confirmed!</h1>
        <p className="text-xs text-zinc-400 leading-relaxed">
          Your showtime seats have been reserved. Show the QR code at the cinema entrance for express admission.
        </p>
      </div>

      {/* Booking Reference Pill */}
      <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 font-mono">
        <span className="text-zinc-500 font-sans uppercase text-[10px] tracking-wider font-bold">Booking Ref:</span>
        <span className="font-bold text-emerald-400">{bookingId}</span>
        <button
          onClick={handleCopyId}
          className="p-1.5 rounded-lg hover:bg-zinc-900 text-zinc-400 hover:text-white transition cursor-pointer"
          title="Copy Booking Ref"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>

    </div>
  );
};
