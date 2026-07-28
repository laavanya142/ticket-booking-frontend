import React from 'react';
import { Film } from 'lucide-react';

export const PageSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 text-white font-sans">
      <div className="flex flex-col items-center space-y-4 animate-pulse">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 p-0.5 shadow-xl shadow-red-600/20 flex items-center justify-center">
          <div className="w-full h-full bg-zinc-950 rounded-[14px] flex items-center justify-center">
            <Film className="w-8 h-8 text-red-500 animate-bounce" />
          </div>
        </div>
        <div className="h-4 w-32 bg-zinc-800 rounded-full" />
        <p className="text-xs text-zinc-500 font-mono">Loading ShowTix Experience...</p>
      </div>
    </div>
  );
};

export const CardSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-zinc-900/80 border border-zinc-800/80 rounded-3xl overflow-hidden p-4 space-y-4 animate-pulse"
        >
          <div className="w-full h-48 bg-zinc-800/60 rounded-2xl" />
          <div className="space-y-2">
            <div className="h-4 w-3/4 bg-zinc-800 rounded" />
            <div className="h-3 w-1/2 bg-zinc-800/60 rounded" />
          </div>
          <div className="pt-2 flex justify-between items-center">
            <div className="h-6 w-16 bg-zinc-800 rounded-full" />
            <div className="h-8 w-24 bg-zinc-800 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
};
