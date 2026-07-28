import React from 'react';
import { motion } from 'motion/react';
import { QrCode, Armchair, ShieldCheck, Zap, Sparkles, RefreshCw } from 'lucide-react';

export const WhyChooseUsSection: React.FC = () => {
  const features = [
    {
      icon: QrCode,
      title: 'Instant Contactless QR Pass',
      description: 'Skip the box-office queues. Receive encrypted QR e-tickets directly on WhatsApp, Apple Wallet & SMS.',
      color: 'from-red-500/20 to-red-600/5 text-red-400 border-red-500/30',
    },
    {
      icon: Armchair,
      title: 'Interactive 3D Seat Map',
      description: 'Preview exact stage sightlines and legroom from your selected recliner or IMAX seat before booking.',
      color: 'from-amber-500/20 to-amber-600/5 text-amber-400 border-amber-500/30',
    },
    {
      icon: Zap,
      title: 'ShowTix Pass: Zero Fee',
      description: 'Subscribe to ShowTix Pass for zero convenience fees, priority access to high-demand concerts & early bird pricing.',
      color: 'from-purple-500/20 to-purple-600/5 text-purple-400 border-purple-500/30',
    },
    {
      icon: RefreshCw,
      title: 'Instant Cancellation & Refunds',
      description: 'Plans changed? Cancel up to 2 hours prior to showtime for 100% instant refund in ShowTix Wallet.',
      color: 'from-emerald-500/20 to-emerald-600/5 text-emerald-400 border-emerald-500/30',
    },
  ];

  return (
    <section className="py-12 bg-zinc-950 text-white border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Why Choose ShowTix
          </div>
          <h2 className="text-3xl font-black text-white tracking-tight sm:text-4xl">
            Built for Unmatched Movie & Live Experience Standards
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Engineered on high-throughput microservices for lightning-fast seat lockouts and sub-second checkout.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`p-6 rounded-2xl bg-gradient-to-b ${feat.color} border bg-zinc-900/60 backdrop-blur space-y-3 hover:scale-[1.02] transition transform`}
              >
                <div className="w-11 h-11 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-lg">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-white">{feat.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{feat.description}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
