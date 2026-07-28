import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, CheckCircle } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const reviews = [
    {
      id: 'rev-1',
      name: 'Ananya Sharma',
      role: 'Movie Enthusiast • Mumbai',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
      rating: 5,
      comment: 'ShowTix made booking Dune 2 in IMAX 3D effortless! The interactive 3D seat map gave me the exact eye-level middle recliner view I wanted.',
      event: 'Dune: Part Two (IMAX 3D)',
    },
    {
      id: 'rev-2',
      name: 'Rohan Mehta',
      role: 'Concertgoer • Bengaluru',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
      rating: 5,
      comment: 'Got tickets for Coldplay live at DY Patil in under 20 seconds. Zero lag during high peak ticket drop. Unbelievably smooth checkout!',
      event: 'Coldplay Sphere World Tour',
    },
    {
      id: 'rev-3',
      name: 'Priya Nambiar',
      role: 'Stand-Up Fan • Delhi',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
      rating: 5,
      comment: 'Loved the WhatsApp instant QR ticket feature. Scanned at Siri Fort auditorium entry without printing anything. Highly recommended!',
      event: 'Zakir Khan Stand-up',
    },
  ];

  return (
    <section className="py-12 bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Loved by Millions of Entertainment Fans</h2>
          <p className="text-xs sm:text-sm text-zinc-400">See what real moviegoers and concert attendees say about ShowTix</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col justify-between space-y-4 hover:border-zinc-700 transition"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-zinc-700" />
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed italic">"{rev.comment}"</p>
              </div>

              <div className="pt-3 border-t border-zinc-800/80 flex items-center gap-3">
                <img src={rev.avatar} alt={rev.name} className="w-10 h-10 rounded-full object-cover border border-zinc-700" />
                <div>
                  <div className="flex items-center gap-1 font-bold text-sm text-white">
                    {rev.name} <CheckCircle className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400/20" />
                  </div>
                  <div className="text-[11px] text-zinc-400">{rev.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
