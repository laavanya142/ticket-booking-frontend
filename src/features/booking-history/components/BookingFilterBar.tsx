import React from 'react';
import { Search, SlidersHorizontal, Ticket, CalendarCheck, CheckCircle2, XCircle } from 'lucide-react';
import { BookingStatus, BookingHistoryFilterParams } from '../types/bookingHistory.types';

interface BookingFilterBarProps {
  filters: BookingHistoryFilterParams;
  onFilterChange: (updated: BookingHistoryFilterParams) => void;
  counts: {
    all: number;
    upcoming: number;
    completed: number;
    cancelled: number;
  };
}

export const BookingFilterBar: React.FC<BookingFilterBarProps> = ({
  filters,
  onFilterChange,
  counts,
}) => {
  const statusTabs: { id: BookingStatus | 'all'; label: string; count: number; icon: React.FC<{ className?: string }> }[] = [
    { id: 'all', label: 'All Bookings', count: counts.all, icon: Ticket },
    { id: 'upcoming', label: 'Upcoming', count: counts.upcoming, icon: CalendarCheck },
    { id: 'completed', label: 'Completed', count: counts.completed, icon: CheckCircle2 },
    { id: 'cancelled', label: 'Cancelled', count: counts.cancelled, icon: XCircle },
  ];

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 sm:p-5 space-y-4 text-white shadow-xl">
      
      {/* Top Filter Bar: Tabs + Search + Sort */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        
        {/* Status Tabs */}
        <div className="flex bg-zinc-950 p-1 rounded-2xl border border-zinc-800 text-xs font-bold overflow-x-auto">
          {statusTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = (filters.status || 'all') === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onFilterChange({ ...filters, status: tab.id })}
                className={`py-2 px-3.5 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  isActive ? 'bg-white/20 text-white' : 'bg-zinc-900 text-zinc-400'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-2">
          
          {/* Search Field */}
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              value={filters.searchQuery || ''}
              onChange={(e) => onFilterChange({ ...filters, searchQuery: e.target.value })}
              placeholder="Search movie, venue, ref..."
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500"
            />
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          {/* Sort Dropdown */}
          <div className="relative w-full sm:w-auto">
            <select
              value={filters.sortBy || 'newest'}
              onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value as any })}
              className="w-full sm:w-auto px-4 py-2.5 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-white focus:outline-none focus:border-red-500 cursor-pointer"
            >
              <option value="newest">Sort: Booked Date (Newest)</option>
              <option value="oldest">Sort: Booked Date (Oldest)</option>
              <option value="price_high">Sort: Amount (High to Low)</option>
              <option value="price_low">Sort: Amount (Low to High)</option>
            </select>
          </div>

        </div>

      </div>

    </div>
  );
};
