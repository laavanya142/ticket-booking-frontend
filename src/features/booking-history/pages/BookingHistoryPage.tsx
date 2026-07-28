import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, RefreshCw, Ticket, Sparkles, Film, ArrowLeft } from 'lucide-react';
import { Navbar } from '../../../components/layout/Navbar';
import { Footer } from '../../../components/layout/Footer';
import { useUserProfileQuery, useUserBookingsQuery } from '../hooks/useBookingHistoryQuery';
import { DashboardOverviewHeader } from '../components/DashboardOverviewHeader';
import { BookingFilterBar } from '../components/BookingFilterBar';
import { BookingCard } from '../components/BookingCard';
import { CancelBookingModal } from '../components/CancelBookingModal';
import { UserBookingItem, BookingHistoryFilterParams } from '../types/bookingHistory.types';

export const BookingHistoryPage: React.FC = () => {
  const navigate = useNavigate();

  // Filters State
  const [filters, setFilters] = useState<BookingHistoryFilterParams>({
    status: 'all',
    searchQuery: '',
    sortBy: 'newest',
  });

  // Cancel Modal State
  const [cancelModalTarget, setCancelModalTarget] = useState<UserBookingItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // TanStack Queries
  const { data: profile, isLoading: isProfileLoading } = useUserProfileQuery();
  const { data: bookings, isLoading: isBookingsLoading, isError, refetch } = useUserBookingsQuery(filters);

  // Compute status tab counts from master list
  const { data: allUnfilteredBookings } = useUserBookingsQuery({ status: 'all' });

  const statusCounts = useMemo(() => {
    const list = allUnfilteredBookings || [];
    return {
      all: list.length,
      upcoming: list.filter((b) => b.status === 'upcoming').length,
      completed: list.filter((b) => b.status === 'completed').length,
      cancelled: list.filter((b) => b.status === 'cancelled').length,
    };
  }, [allUnfilteredBookings]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans selection:bg-red-500 selection:text-white">
      <Navbar />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-emerald-950 border border-emerald-500/50 px-5 py-3 rounded-2xl text-emerald-200 text-xs font-bold shadow-2xl flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      <CancelBookingModal
        booking={cancelModalTarget}
        onClose={() => setCancelModalTarget(null)}
        onShowToast={showToast}
      />

      {/* Breadcrumb Header Bar */}
      <div className="bg-zinc-900/80 border-b border-zinc-800 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-xs text-zinc-400">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 hover:text-white transition font-medium cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Movies
          </button>
          <div className="flex items-center gap-2 text-[11px]">
            <span>Home</span>
            <span>/</span>
            <span>Dashboard</span>
            <span>/</span>
            <span className="text-white font-semibold">Booking History</span>
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
        
        {/* Dashboard User Summary Overview */}
        {isProfileLoading || !profile ? (
          <div className="h-48 bg-zinc-900 border border-zinc-800 rounded-3xl animate-pulse" />
        ) : (
          <DashboardOverviewHeader profile={profile} />
        )}

        {/* Filter & Search Toolbar */}
        <BookingFilterBar
          filters={filters}
          onFilterChange={setFilters}
          counts={statusCounts}
        />

        {/* Bookings List Section */}
        <div className="space-y-4">
          
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span className="font-bold uppercase tracking-wider text-zinc-500">
              Showing {bookings?.length || 0} Booking Records
            </span>
            {filters.searchQuery && (
              <button
                onClick={() => setFilters({ ...filters, searchQuery: '' })}
                className="text-red-400 hover:underline cursor-pointer"
              >
                Clear Search
              </button>
            )}
          </div>

          {/* Loading Skeleton State */}
          {isBookingsLoading && (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-44 bg-zinc-900 border border-zinc-800 rounded-3xl animate-pulse" />
              ))}
            </div>
          )}

          {/* Error State */}
          {isError && (
            <div className="p-8 bg-zinc-900 border border-red-500/30 rounded-3xl text-center space-y-4">
              <AlertTriangle className="w-10 h-10 text-red-500 mx-auto" />
              <h3 className="text-lg font-black text-white">Failed to Load Booking History</h3>
              <p className="text-xs text-zinc-400 max-w-md mx-auto">
                There was an issue communicating with the Booking Service API.
              </p>
              <button
                onClick={() => refetch()}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 font-bold text-xs text-white shadow-lg shadow-red-600/30 transition flex items-center gap-2 mx-auto cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" /> Retry Query
              </button>
            </div>
          )}

          {/* Empty State */}
          {!isBookingsLoading && !isError && bookings?.length === 0 && (
            <div className="p-12 bg-zinc-900 border border-zinc-800 rounded-3xl text-center space-y-4 max-w-lg mx-auto">
              <div className="w-16 h-16 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-500 flex items-center justify-center mx-auto">
                <Film className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-black text-white">No Bookings Found</h3>
                <p className="text-xs text-zinc-400">
                  {filters.searchQuery
                    ? `No movie orders match your search term "${filters.searchQuery}".`
                    : `You have no ${filters.status !== 'all' ? filters.status : ''} bookings recorded in your account yet.`}
                </p>
              </div>
              <button
                onClick={() => navigate('/')}
                className="px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-500 font-bold text-xs text-white uppercase tracking-wider transition shadow-lg shadow-red-600/30 inline-flex items-center gap-2 cursor-pointer"
              >
                <Ticket className="w-4 h-4" /> Explore Movies & Book Tickets
              </button>
            </div>
          )}

          {/* Render Cards Grid */}
          {!isBookingsLoading && !isError && bookings && bookings.length > 0 && (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <BookingCard
                  key={booking.id}
                  booking={booking}
                  onRequestCancel={(target) => setCancelModalTarget(target)}
                  onShowToast={showToast}
                />
              ))}
            </div>
          )}

        </div>

      </main>

      <Footer />
    </div>
  );
};
