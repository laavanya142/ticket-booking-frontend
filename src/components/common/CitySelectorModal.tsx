import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Navigation, X, Check } from 'lucide-react';
import { useLocation } from '../../context/LocationContext';
import { CITIES } from '../../features/landing/data/mockData';

export const CitySelectorModal: React.FC = () => {
  const { selectedCity, setSelectedCity, isLocationModalOpen, closeLocationModal, detectCurrentLocation, isDetecting } = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  if (!isLocationModalOpen) return null;

  const popularCities = CITIES.filter(c => c.isPopular);
  const filteredCities = CITIES.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (c.state && c.state.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-100 shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/80">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-red-500" />
              <h2 className="text-lg font-bold text-white">Select Your City</h2>
            </div>
            <button
              onClick={closeLocationModal}
              className="p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto custom-scrollbar">
            {/* Search Input & GPS button */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search for your city or state..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-800 border border-zinc-700 text-sm text-white placeholder-zinc-400 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition"
                />
              </div>

              <button
                onClick={detectCurrentLocation}
                disabled={isDetecting}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600/10 hover:bg-red-600/20 border border-red-500/30 text-red-400 text-sm font-medium transition disabled:opacity-50 whitespace-nowrap"
              >
                <Navigation className={`w-4 h-4 ${isDetecting ? 'animate-spin' : ''}`} />
                {isDetecting ? 'Detecting Location...' : 'Detect My Location'}
              </button>
            </div>

            {/* Popular Cities */}
            {!searchQuery && (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                  Popular Cities
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {popularCities.map((city) => {
                    const isSelected = selectedCity.id === city.id;
                    return (
                      <button
                        key={city.id}
                        onClick={() => setSelectedCity(city)}
                        className={`group relative flex flex-col items-center justify-center p-3 rounded-xl border text-center transition ${
                          isSelected
                            ? 'border-red-500 bg-red-500/10 text-white'
                            : 'border-zinc-800 bg-zinc-800/50 hover:border-zinc-700 hover:bg-zinc-800 text-zinc-300'
                        }`}
                      >
                        {isSelected && (
                          <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-red-500 flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 text-white" />
                          </div>
                        )}
                        <span className="text-sm font-semibold group-hover:text-white transition">{city.name}</span>
                        {city.state && <span className="text-[11px] text-zinc-500">{city.state}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* All Cities List */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                {searchQuery ? `Search Results (${filteredCities.length})` : 'Other Cities'}
              </h3>
              {filteredCities.length === 0 ? (
                <div className="py-8 text-center text-zinc-500">
                  No cities found matching "{searchQuery}"
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  {filteredCities.map((city) => {
                    const isSelected = selectedCity.id === city.id;
                    return (
                      <button
                        key={city.id}
                        onClick={() => setSelectedCity(city)}
                        className={`flex items-center justify-between px-3.5 py-2 rounded-lg text-left text-sm transition ${
                          isSelected
                            ? 'bg-red-500/15 text-red-400 font-semibold border border-red-500/30'
                            : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
                        }`}
                      >
                        <span>{city.name}</span>
                        {isSelected && <Check className="w-4 h-4 text-red-500" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
