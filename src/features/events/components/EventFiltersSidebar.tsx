import React from 'react';
import { Filter, RotateCcw, Check, ChevronDown, Sparkles } from 'lucide-react';
import { EventFilterParams, EventType } from '../types/events.types';

interface EventFiltersSidebarProps {
  filters: EventFilterParams;
  onFilterChange: (updated: Partial<EventFilterParams>) => void;
  onResetFilters: () => void;
  activeFilterCount: number;
}

export const EventFiltersSidebar: React.FC<EventFiltersSidebarProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  activeFilterCount,
}) => {
  const categories: { id: EventType; label: string }[] = [
    { id: 'all', label: 'All Categories' },
    { id: 'movies', label: 'Movies' },
    { id: 'concerts', label: 'Concerts & Music' },
    { id: 'comedy', label: 'Comedy Shows' },
    { id: 'sports', label: 'Sports Matches' },
    { id: 'plays', label: 'Plays & Theatre' },
    { id: 'activities', label: 'Workshops & Activities' },
  ];

  const availableFormats = ['IMAX 3D', '3D', '2D', '4DX', 'Dolby Atmos', 'Live Event', 'VIP Pass'];
  const availableLanguages = ['Hindi', 'English', 'Telugu', 'Tamil', 'Kannada', 'Malayalam'];
  const availableGenres = ['Action', 'Comedy', 'Sci-Fi', 'Horror', 'Drama', 'Stand-up', 'Music'];

  const toggleFormat = (fmt: string) => {
    const current = filters.formats || [];
    const updated = current.includes(fmt)
      ? current.filter((f) => f !== fmt)
      : [...current, fmt];
    onFilterChange({ formats: updated, page: 1 });
  };

  const toggleLanguage = (lang: string) => {
    const current = filters.languages || [];
    const updated = current.includes(lang)
      ? current.filter((l) => l !== lang)
      : [...current, lang];
    onFilterChange({ languages: updated, page: 1 });
  };

  const toggleGenre = (genre: string) => {
    const current = filters.genres || [];
    const updated = current.includes(genre)
      ? current.filter((g) => g !== genre)
      : [...current, genre];
    onFilterChange({ genres: updated, page: 1 });
  };

  const handlePricePreset = (max: number) => {
    onFilterChange({ priceRange: [0, max], page: 1 });
  };

  return (
    <aside className="w-full lg:w-64 space-y-6 text-white shrink-0">
      
      {/* Header & Reset */}
      <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
        <div className="flex items-center gap-2 font-bold text-base">
          <Filter className="w-4 h-4 text-red-500" /> Filters
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-red-600 text-xs font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            onClick={onResetFilters}
            className="text-xs text-zinc-400 hover:text-red-400 flex items-center gap-1 transition"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        )}
      </div>

      {/* Category Section */}
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          Category
        </label>
        <div className="space-y-1">
          {categories.map((cat) => {
            const isActive = filters.category === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onFilterChange({ category: cat.id, page: 1 })}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition ${
                  isActive
                    ? 'bg-red-600 text-white font-bold shadow-md shadow-red-600/20'
                    : 'bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300'
                }`}
              >
                <span>{cat.label}</span>
                {isActive && <Check className="w-3.5 h-3.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="space-y-2 pt-2 border-t border-zinc-800">
        <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          Max Ticket Price
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {[500, 1500, 5000].map((price) => {
            const isSelected = filters.priceRange && filters.priceRange[1] === price;
            return (
              <button
                key={price}
                onClick={() => handlePricePreset(price)}
                className={`px-2 py-1.5 rounded-lg text-xs text-center border font-semibold transition ${
                  isSelected
                    ? 'bg-red-600/20 border-red-500 text-red-400'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                ≤ ₹{price}
              </button>
            );
          })}
        </div>
      </div>

      {/* Experience Formats */}
      <div className="space-y-2 pt-2 border-t border-zinc-800">
        <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          Formats & Experience
        </label>
        <div className="flex flex-wrap gap-1.5">
          {availableFormats.map((fmt) => {
            const active = filters.formats?.includes(fmt);
            return (
              <button
                key={fmt}
                onClick={() => toggleFormat(fmt)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                  active
                    ? 'bg-red-600 border-red-500 text-white'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                {fmt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Languages */}
      <div className="space-y-2 pt-2 border-t border-zinc-800">
        <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          Languages
        </label>
        <div className="flex flex-wrap gap-1.5">
          {availableLanguages.map((lang) => {
            const active = filters.languages?.includes(lang);
            return (
              <button
                key={lang}
                onClick={() => toggleLanguage(lang)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                  active
                    ? 'bg-red-600 border-red-500 text-white'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                {lang}
              </button>
            );
          })}
        </div>
      </div>

      {/* Genres */}
      <div className="space-y-2 pt-2 border-t border-zinc-800">
        <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          Genres & Tags
        </label>
        <div className="flex flex-wrap gap-1.5">
          {availableGenres.map((g) => {
            const active = filters.genres?.includes(g);
            return (
              <button
                key={g}
                onClick={() => toggleGenre(g)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                  active
                    ? 'bg-red-600 border-red-500 text-white'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                {g}
              </button>
            );
          })}
        </div>
      </div>

    </aside>
  );
};
