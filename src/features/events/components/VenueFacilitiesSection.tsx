import React from 'react';
import { MapPin, Navigation, ShieldCheck, Wifi, Car, Utensils, Accessibility, Volume2, Monitor, Armchair } from 'lucide-react';
import { VenueFacility } from '../types/eventDetails.types';

interface VenueFacilitiesSectionProps {
  venueName?: string;
  address?: string;
  cityName?: string;
  facilities?: VenueFacility[];
}

export const VenueFacilitiesSection: React.FC<VenueFacilitiesSectionProps> = ({
  venueName = 'PVR INOX Director’s Cut',
  address = 'Koramangala 7th Block, Hosur Road, Bengaluru',
  cityName = 'Bengaluru',
  facilities = [],
}) => {
  return (
    <section className="space-y-4 text-white">
      <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
        <MapPin className="w-5 h-5 text-red-500" /> Venue & Theatre Amenities
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 rounded-2xl bg-zinc-900 border border-zinc-800 p-5">
        
        {/* Left 2 Cols: Address & Facilities */}
        <div className="lg:col-span-2 space-y-4">
          <div className="space-y-1">
            <h3 className="font-bold text-base text-white">{venueName}</h3>
            <p className="text-xs text-zinc-400">{address}</p>
          </div>

          <div className="pt-2 border-t border-zinc-800 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Verified Theatre Experience Features
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-950 border border-zinc-800/80 text-xs text-zinc-300">
                <Monitor className="w-4 h-4 text-red-400 shrink-0" />
                <span>4K Laser Screen</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-950 border border-zinc-800/80 text-xs text-zinc-300">
                <Volume2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Dolby Atmos Audio</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-950 border border-zinc-800/80 text-xs text-zinc-300">
                <Armchair className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Luxury Recliners</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-950 border border-zinc-800/80 text-xs text-zinc-300">
                <Utensils className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>In-Seat Dining</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-950 border border-zinc-800/80 text-xs text-zinc-300">
                <Car className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Covered Parking</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-950 border border-zinc-800/80 text-xs text-zinc-300">
                <Accessibility className="w-4 h-4 text-pink-400 shrink-0" />
                <span>Wheelchair Access</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Map Placeholder */}
        <div className="relative rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800 flex flex-col items-center justify-center p-4 text-center min-h-[160px] group">
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 to-zinc-950 opacity-90" />
          <div className="relative z-10 space-y-2">
            <div className="w-10 h-10 rounded-full bg-red-600/10 text-red-500 border border-red-500/20 flex items-center justify-center mx-auto">
              <Navigation className="w-5 h-5" />
            </div>
            <div className="text-xs font-bold text-white">Interactive Map Location</div>
            <p className="text-[11px] text-zinc-400 max-w-[200px]">
              {cityName} • Tap to navigate via Google Maps
            </p>
            <button className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-[11px] font-bold text-white transition">
              Get Directions
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
