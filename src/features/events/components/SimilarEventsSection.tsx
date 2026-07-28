import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Star, ArrowRight } from 'lucide-react';
import { UnifiedEventItem } from '../types/events.types';

interface SimilarEventsSectionProps {
  events: UnifiedEventItem[];
}

export const SimilarEventsSection: React.FC<SimilarEventsSectionProps> = ({ events }) => {
  const navigate = useNavigate();

  if (!events || events.length === 0) return null;

  return (
    <section className="space-y-4 text-white pt-4 border-t border-zinc-900">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-red-500" /> You Might Also Like
          </h2>
          <p className="text-xs text-zinc-400">Handpicked movies and events similar to this show</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {events.map((evt) => (
          <div
            key={evt.id}
            onClick={() => {
              navigate(`/events/${evt.id}`);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group cursor-pointer rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-red-500/50 transition overflow-hidden flex flex-col justify-between p-2 space-y-2"
          >
            <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-zinc-950">
              <img
                src={evt.posterUrl}
                alt={evt.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              {evt.rating && (
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/80 backdrop-blur text-[10px] font-bold text-amber-400 flex items-center gap-1 border border-amber-500/30">
                  <Star className="w-2.5 h-2.5 fill-amber-400" /> {evt.rating}
                </div>
              )}
            </div>

            <div className="space-y-1 p-1">
              <h3 className="font-bold text-xs text-white group-hover:text-red-400 transition line-clamp-1">
                {evt.title}
              </h3>
              <p className="text-[10px] text-zinc-400 line-clamp-1">{evt.durationOrDate}</p>
              <div className="text-[11px] font-black text-white pt-0.5">₹{evt.startingPrice}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
