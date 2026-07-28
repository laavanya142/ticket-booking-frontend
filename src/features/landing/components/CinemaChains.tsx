import React from 'react';
import { Film, Sparkles, Building2, ChevronRight } from 'lucide-react';
import { CinemaChain } from '../types/landing.types';

interface CinemaChainsProps {
  chains: CinemaChain[];
}

export const CinemaChains: React.FC<CinemaChainsProps> = ({ chains }) => {
  const safeChains = Array.isArray(chains) ? chains : [];

  return (
    <section className="py-8 bg-zinc-900 border-t border-zinc-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-red-500" />
            <h2 className="text-xl font-black text-white">Partner Cinema Chains & Formats</h2>
          </div>
          <span className="text-xs text-zinc-400">Over 3,000+ screens nationwide</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {safeChains.map((chain) => (
            <div
              key={chain.id}
              className="group p-4 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-red-500/50 transition flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className={`inline-block px-2.5 py-1 rounded-lg text-xs font-black text-white ${chain.color}`}>
                  {chain.logoText}
                </div>
                <h3 className="font-bold text-sm text-white">{chain.name}</h3>
                <p className="text-xs text-zinc-400">{chain.screensCount}+ Screens Available</p>
              </div>

              <div className="mt-3 pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[11px]">
                <span className="text-amber-400 font-semibold">{chain.speciality}</span>
                <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
