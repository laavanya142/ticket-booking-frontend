import React from 'react';
import { Check, Lock, Ban, Armchair, Accessibility } from 'lucide-react';

export const SeatLegend: React.FC = () => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 py-3 px-4 bg-zinc-900/90 border border-zinc-800 rounded-2xl text-xs text-zinc-300 shadow-md">
      {/* Available */}
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-md border-2 border-emerald-500/80 bg-emerald-500/10 flex items-center justify-center">
          <Armchair className="w-3 h-3 text-emerald-400" />
        </div>
        <span>Available</span>
      </div>

      {/* Selected */}
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-md bg-emerald-500 border border-emerald-400 text-zinc-950 flex items-center justify-center font-bold">
          <Check className="w-3.5 h-3.5 stroke-[3]" />
        </div>
        <span className="font-semibold text-white">Selected</span>
      </div>

      {/* Reserved */}
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-md bg-zinc-800 border border-zinc-700 text-zinc-600 flex items-center justify-center">
          <Ban className="w-3 h-3" />
        </div>
        <span className="text-zinc-500">Reserved / Sold</span>
      </div>

      {/* Locked */}
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-md bg-amber-500/20 border border-amber-500/50 text-amber-400 flex items-center justify-center">
          <Lock className="w-3 h-3" />
        </div>
        <span className="text-amber-400/90">Locked (In Process)</span>
      </div>

      {/* Wheelchair */}
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-md bg-blue-500/20 border border-blue-500/60 text-blue-400 flex items-center justify-center">
          <Accessibility className="w-3.5 h-3.5" />
        </div>
        <span>Accessible</span>
      </div>
    </div>
  );
};
