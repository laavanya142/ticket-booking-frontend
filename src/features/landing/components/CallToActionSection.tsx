import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, QrCode, Ticket, ArrowRight, Apple, Play } from 'lucide-react';

export const CallToActionSection: React.FC = () => {
  return (
    <section className="py-12 bg-zinc-950 text-white border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center rounded-3xl bg-gradient-to-r from-red-950/40 via-zinc-900 to-zinc-950 border border-red-500/20 p-6 sm:p-10 relative overflow-hidden">
          
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Left Column: App download */}
          <div className="space-y-5 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/15 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider">
              <Smartphone className="w-3.5 h-3.5" /> Mobile Experience
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight">
              Book Tickets on the Go with the <span className="text-red-500">ShowTix App</span>
            </h2>
            
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-md">
              Unlock exclusive app-only seat upgrades, fast Apple Pay/UPI payments, and real-time live event entry notifications.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 transition text-white">
                <Apple className="w-5 h-5 text-white" />
                <div className="text-left">
                  <div className="text-[9px] uppercase tracking-wider text-zinc-400">Download on the</div>
                  <div className="text-xs font-bold leading-tight">App Store</div>
                </div>
              </button>

              <button className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 transition text-white">
                <Play className="w-5 h-5 text-white fill-white" />
                <div className="text-left">
                  <div className="text-[9px] uppercase tracking-wider text-zinc-400">GET IT ON</div>
                  <div className="text-xs font-bold leading-tight">Google Play</div>
                </div>
              </button>
            </div>
          </div>

          {/* Right Column: List Your Show / Host Event Partner Callout */}
          <div className="bg-zinc-950/80 border border-zinc-800 rounded-2xl p-6 space-y-4 relative z-10 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-500/20 text-red-500 flex items-center justify-center">
                <Ticket className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-white">List Your Event on ShowTix</h3>
                <p className="text-xs text-zinc-400">Reach millions of audience members nationwide</p>
              </div>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed">
              Are you an event organizer, theater manager, or live performer? Access full analytics, automated ticket distribution, and instant payouts.
            </p>

            <div className="pt-2">
              <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 font-bold text-xs text-white transition shadow-lg shadow-red-600/20">
                Partner with ShowTix <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
