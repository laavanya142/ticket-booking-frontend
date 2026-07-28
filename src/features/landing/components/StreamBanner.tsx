import React from 'react';
import { Tv, Play, Sparkles, ShieldAlert, Film, ArrowRight } from 'lucide-react';

export const StreamBanner: React.FC = () => {
  return (
    <section className="py-8 bg-gradient-to-r from-blue-950 via-zinc-950 to-purple-950 text-white border-y border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 sm:p-8 rounded-2xl bg-zinc-900/60 border border-blue-500/20 backdrop-blur">
          
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/30">
              <Tv className="w-6 h-6 text-white" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-white">SHOWTIX <span className="text-blue-400">STREAM</span></span>
                <span className="px-2 py-0.5 rounded text-[10px] font-black bg-blue-500 text-white uppercase">EXCLUSIVE</span>
              </div>
              <p className="text-sm text-zinc-300 font-medium">
                Rent or Buy handpicked premiere cinema titles on any device.
              </p>
              <p className="text-xs text-zinc-400">
                No monthly subscription required — pay only for what you watch in 4K HDR & Dolby Atmos.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition">
              <Play className="w-4 h-4 fill-white" /> Explore Stream Titles
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
