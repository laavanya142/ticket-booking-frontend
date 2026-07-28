import React from 'react';
import { motion } from 'motion/react';
import { Ticket, Building2, Users, Star } from 'lucide-react';

export const StatsSection: React.FC = () => {
  const stats = [
    { label: 'Tickets Booked Monthly', value: '12M+', icon: Ticket, sub: 'Across 150+ cities' },
    { label: 'Cinema Screens & Venues', value: '3,200+', icon: Building2, sub: 'PVR, INOX, Cinépolis & Arenas' },
    { label: 'Active Moviegoers', value: '8.5M+', icon: Users, sub: 'Verified users & app downloads' },
    { label: 'User Satisfaction Rating', value: '4.9 ★', icon: Star, sub: 'Over 250K App Store reviews' },
  ];

  return (
    <section className="py-12 bg-zinc-900 border-y border-zinc-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center p-5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 hover:border-zinc-700 transition"
              >
                <div className="p-2.5 rounded-xl bg-red-600/10 text-red-500 mb-3 border border-red-500/20">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-black text-white tracking-tight">{stat.value}</div>
                <div className="text-xs font-bold text-zinc-300 mt-1">{stat.label}</div>
                <div className="text-[11px] text-zinc-500 mt-0.5">{stat.sub}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
