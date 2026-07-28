import React from 'react';
import { Users, Film } from 'lucide-react';
import { CastMember } from '../types/eventDetails.types';

interface CastSectionProps {
  cast: CastMember[];
  directorOrOrganizer: string;
}

export const CastSection: React.FC<CastSectionProps> = ({ cast, directorOrOrganizer }) => {
  return (
    <section className="space-y-4 text-white">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <Users className="w-5 h-5 text-red-500" /> Cast & Key Performers
        </h2>
        {directorOrOrganizer && (
          <div className="text-xs text-zinc-400">
            Director / Host: <span className="text-white font-bold">{directorOrOrganizer}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {cast.map((member) => (
          <div
            key={member.id}
            className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-center space-y-2 hover:border-zinc-700 transition"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden mx-auto border-2 border-zinc-700 bg-zinc-950">
              <img
                src={member.imageUrl}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="font-bold text-xs sm:text-sm text-white line-clamp-1">{member.name}</div>
              <div className="text-[11px] text-zinc-400 line-clamp-1">{member.role}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
