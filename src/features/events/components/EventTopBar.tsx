import React from 'react';
import { Search, LayoutGrid, List, SlidersHorizontal, MapPin } from 'lucide-react';
import { SortOption, ViewMode } from '../types/events.types';

interface EventTopBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  totalResults: number;
  selectedCityName: string;
  onChangeCityClick: () => void;
  onToggleMobileFilters?: () => void;
}

export const EventTopBar: React.FC<EventTopBarProps> = ({
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  sortBy,
  onSortChange,
  totalResults,
  selectedCityName,
  onChangeCityClick,
  onToggleMobileFilters,
}) => {
  return (
    <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-4 space-y-3 sm:space-y-0 sm:flex sm:items-center sm:justify-between text-white shadow-lg backdrop-blur">
      
      {/* Search Input */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search movies, artists, venues, or genres..."
          className="w-full pl-10 pr-4 py-2 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-red-500 focus:outline-none text-xs text-white placeholder-zinc-500 transition"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-500 hover:text-white"
          >
            Clear
          </button>
        )}
      </div>

      {/* Right Controls: City, Mobile Filter, View mode, Sort */}
      <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 sm:gap-3">
        
        {/* City Selector badge */}
        <button
          onClick={onChangeCityClick}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-xs text-zinc-300 font-medium transition"
        >
          <MapPin className="w-3.5 h-3.5 text-red-500" />
          <span>{selectedCityName}</span>
        </button>

        {/* Mobile Filter Toggle Button */}
        {onToggleMobileFilters && (
          <button
            onClick={onToggleMobileFilters}
            className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-white transition"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-red-400" /> Filters
          </button>
        )}

        {/* Sort Dropdown */}
        <div className="flex items-center gap-1.5 bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 py-1">
          <span className="text-[11px] text-zinc-500 font-medium hidden sm:inline">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="bg-transparent text-xs text-white font-semibold focus:outline-none cursor-pointer"
          >
            <option value="popularity" className="bg-zinc-900 text-white">Popularity</option>
            <option value="rating-desc" className="bg-zinc-900 text-white">Top Rated</option>
            <option value="price-asc" className="bg-zinc-900 text-white">Price: Low to High</option>
            <option value="price-desc" className="bg-zinc-900 text-white">Price: High to Low</option>
          </select>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-xl p-0.5">
          <button
            onClick={() => onViewModeChange('grid')}
            className={`p-1.5 rounded-lg transition ${
              viewMode === 'grid' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
            title="Grid View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => onViewModeChange('list')}
            className={`p-1.5 rounded-lg transition ${
              viewMode === 'list' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
            title="List View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
