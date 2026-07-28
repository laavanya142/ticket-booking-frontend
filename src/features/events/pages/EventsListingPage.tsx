import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Navbar } from '../../../components/layout/Navbar';
import { Footer } from '../../../components/layout/Footer';
import { TrailerModal } from '../../../components/common/TrailerModal';
import { CitySelectorModal } from '../../../components/common/CitySelectorModal';
import { useLocation } from '../../../context/LocationContext';
import { CITIES } from '../../landing/data/mockData';
import { useEventsQuery } from '../hooks/useEventsQuery';
import { EventFilterParams, EventType, SortOption, ViewMode } from '../types/events.types';
import { EventCard } from '../components/EventCard';
import { EventFiltersSidebar } from '../components/EventFiltersSidebar';
import { EventTopBar } from '../components/EventTopBar';
import { EventSkeleton } from '../components/EventSkeleton';
import {
  Sparkles,
  SearchX,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  X,
  Film,
  Music,
  Smile,
  Trophy,
  Theater,
  Ticket,
} from 'lucide-react';

export const EventsListingPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { selectedCity, openLocationModal } = useLocation();

  // State
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [activeTrailerUrl, setActiveTrailerUrl] = useState<string | null>(null);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Parse params from URL
  const initialCategory = (searchParams.get('category') as EventType) || 'all';
  const initialSearch = searchParams.get('q') || '';

  const [filters, setFilters] = useState<EventFilterParams>({
    category: initialCategory,
    cityId: selectedCity.id,
    searchQuery: initialSearch,
    sortBy: 'popularity',
    page: 1,
    pageSize: 12,
  });

  // Sync city context to filters
  const effectiveFilters = useMemo(
    () => ({
      ...filters,
      cityId: selectedCity.id,
    }),
    [filters, selectedCity.id]
  );

  // TanStack Query hook
  const { data, isLoading, isError, refetch } = useEventsQuery(effectiveFilters);

  // Calculate active filter count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.category && filters.category !== 'all') count++;
    if (filters.searchQuery && filters.searchQuery.trim().length > 0) count++;
    if (filters.priceRange) count++;
    if (filters.formats && filters.formats.length > 0) count += filters.formats.length;
    if (filters.languages && filters.languages.length > 0) count += filters.languages.length;
    if (filters.genres && filters.genres.length > 0) count += filters.genres.length;
    return count;
  }, [filters]);

  const handleFilterChange = (updated: Partial<EventFilterParams>) => {
    setFilters((prev) => ({
      ...prev,
      ...updated,
      page: updated.page ?? 1,
    }));
  };

  const handleResetFilters = () => {
    setFilters({
      category: 'all',
      cityId: selectedCity.id,
      searchQuery: '',
      sortBy: 'popularity',
      page: 1,
      pageSize: 12,
    });
    setSearchParams({});
  };

  const handleSelectEvent = (id: string) => {
    // Navigate to event details (Feature 3)
    navigate(`/events/${id}`);
  };

  const categoryIcons: Record<EventType, React.FC<{ className?: string }>> = {
    all: Ticket,
    movies: Film,
    concerts: Music,
    comedy: Smile,
    sports: Trophy,
    plays: Theater,
    activities: Sparkles,
  };

  const CategoryHeaderIcon = categoryIcons[filters.category] || Ticket;

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans selection:bg-red-500 selection:text-white">
      {/* Sticky Header */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Page Banner Title */}
        <div className="rounded-3xl bg-gradient-to-r from-red-950/60 via-zinc-900 to-zinc-950 border border-zinc-800/80 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/15 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider">
              <CategoryHeaderIcon className="w-3.5 h-3.5" />
              <span>{filters.category === 'all' ? 'All Experiences' : filters.category}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Explore Live Events & Movies in <span className="text-red-500">{selectedCity.name}</span>
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              Book direct seats for blockbusters, stadium music concerts, comedy stand-ups, and theatre plays.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right hidden sm:block">
              <div className="text-xs text-zinc-400">Showing Results</div>
              <div className="text-xl font-black text-white">
                {data?.totalCount ?? 0} <span className="text-xs font-normal text-zinc-400">Events</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search, Filter & Sort Controls */}
        <EventTopBar
          searchQuery={filters.searchQuery || ''}
          onSearchChange={(q) => handleFilterChange({ searchQuery: q })}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          sortBy={filters.sortBy || 'popularity'}
          onSortChange={(sort) => handleFilterChange({ sortBy: sort })}
          totalResults={data?.totalCount ?? 0}
          selectedCityName={selectedCity.name}
          onChangeCityClick={openLocationModal}
          onToggleMobileFilters={() => setIsMobileFiltersOpen(true)}
        />

        {/* Content Area: Sidebar + Grid */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block">
            <EventFiltersSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
              activeFilterCount={activeFilterCount}
            />
          </div>

          {/* Main Results Display */}
          <div className="flex-1 w-full space-y-6">
            
            {/* Loading Skeletons */}
            {isLoading && <EventSkeleton viewMode={viewMode} count={8} />}

            {/* Error State */}
            {isError && !isLoading && (
              <div className="py-16 text-center space-y-4 rounded-3xl bg-zinc-900/60 border border-red-500/30 p-8">
                <div className="w-12 h-12 rounded-full bg-red-600/10 text-red-500 border border-red-500/30 flex items-center justify-center mx-auto">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white">Unable to Load Events</h3>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                    We encountered an issue connecting to the Event Service microservice. Please verify your network or try again.
                  </p>
                </div>
                <button
                  onClick={() => refetch()}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 font-bold text-xs text-white transition shadow-lg shadow-red-600/20"
                >
                  Retry Connection
                </button>
              </div>
            )}

            {/* Empty State */}
            {!isLoading && !isError && data?.items.length === 0 && (
              <div className="py-20 text-center space-y-4 rounded-3xl bg-zinc-900/40 border border-zinc-800 p-8">
                <div className="w-14 h-14 rounded-2xl bg-zinc-800 text-zinc-400 flex items-center justify-center mx-auto">
                  <SearchX className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-black text-white">No Matching Events Found</h3>
                  <p className="text-xs text-zinc-400 max-w-md mx-auto">
                    We couldn't find any shows or events matching your criteria in <span className="text-white font-bold">{selectedCity.name}</span>. Try resetting your search filters or choosing another city.
                  </p>
                </div>
                <button
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 font-bold text-xs text-white transition shadow-lg shadow-red-600/20"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Event List Rendering */}
            {!isLoading && !isError && data && data.items.length > 0 && (
              <>
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6'
                      : 'flex flex-col gap-4'
                  }
                >
                  {data.items.map((item) => (
                    <EventCard
                      key={item.id}
                      event={item}
                      viewMode={viewMode}
                      onPlayTrailer={(url) => setActiveTrailerUrl(url)}
                      onSelectEvent={handleSelectEvent}
                    />
                  ))}
                </div>

                {/* Pagination Controls */}
                {data.totalPages > 1 && (
                  <div className="pt-6 border-t border-zinc-800/80 flex items-center justify-between">
                    <button
                      disabled={filters.page === 1}
                      onClick={() => handleFilterChange({ page: (filters.page || 1) - 1 })}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-bold text-white transition"
                    >
                      <ChevronLeft className="w-4 h-4" /> Previous
                    </button>

                    <div className="text-xs text-zinc-400 font-medium">
                      Page <span className="text-white font-bold">{data.currentPage}</span> of{' '}
                      <span className="text-white font-bold">{data.totalPages}</span>
                    </div>

                    <button
                      disabled={filters.page === data.totalPages}
                      onClick={() => handleFilterChange({ page: (filters.page || 1) + 1 })}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-bold text-white transition"
                    >
                      Next <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            )}

          </div>

        </div>

      </main>

      {/* Mobile Filters Modal Drawer */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4">
          <div className="w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-t-3xl sm:rounded-3xl p-6 space-y-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <h3 className="text-lg font-bold text-white">Filter Events</h3>
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="p-1 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <EventFiltersSidebar
              filters={filters}
              onFilterChange={(updated) => {
                handleFilterChange(updated);
              }}
              onResetFilters={() => {
                handleResetFilters();
              }}
              activeFilterCount={activeFilterCount}
            />

            <button
              onClick={() => setIsMobileFiltersOpen(false)}
              className="w-full py-3 rounded-xl bg-red-600 font-bold text-sm text-white shadow-lg shadow-red-600/30"
            >
              Apply Filters ({data?.totalCount ?? 0} Events)
            </button>
          </div>
        </div>
      )}

      {/* Trailer Modal */}
      {activeTrailerUrl && (
        <TrailerModal
          trailerUrl={activeTrailerUrl}
          onClose={() => setActiveTrailerUrl(null)}
        />
      )}

      {/* City Selector Modal */}
      <CitySelectorModal />

      {/* Footer */}
      <Footer />
    </div>
  );
};
