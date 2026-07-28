import React, { useState } from 'react';
import {
  LayoutDashboard,
  BarChart3,
  Film,
  Clock,
  Ticket,
  RefreshCw,
  Shield,
  Sparkles,
  Search,
} from 'lucide-react';
import { Navbar } from '../../../components/layout/Navbar';
import { Footer } from '../../../components/layout/Footer';
import { OverviewMetrics } from '../components/OverviewMetrics';
import { AnalyticsCharts } from '../components/AnalyticsCharts';
import { EventManagementTable } from '../components/EventManagementTable';
import { ShowtimeManagementTable } from '../components/ShowtimeManagementTable';
import { BookingManagementTable } from '../components/BookingManagementTable';
import { RecentActivityFeed } from '../components/RecentActivityFeed';
import {
  useDashboardMetrics,
  useRevenueAnalytics,
  useBookingAnalytics,
  usePopularEvents,
  useEventOccupancy,
  useBookingStatusDistribution,
  useAdminEvents,
  useAdminShowtimes,
  useAdminBookings,
  useRecentActivity,
} from '../hooks/useAdminQuery';

export const AdminDashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'analytics' | 'events' | 'showtimes' | 'bookings'>('overview');

  // React Query Hooks
  const { data: metrics, isLoading: isMetricsLoading, refetch: refetchMetrics } = useDashboardMetrics();
  const { data: revenueData, isLoading: isRevenueLoading } = useRevenueAnalytics();
  const { data: bookingData, isLoading: isBookingLoading } = useBookingAnalytics();
  const { data: popularEvents, isLoading: isPopularLoading } = usePopularEvents();
  const { data: occupancyData, isLoading: isOccupancyLoading } = useEventOccupancy();
  const { data: statusDistribution, isLoading: isStatusLoading } = useBookingStatusDistribution();

  const { data: eventsData, isLoading: isEventsLoading } = useAdminEvents();
  const { data: showtimesData, isLoading: isShowtimesLoading } = useAdminShowtimes();
  const { data: bookingsData, isLoading: isBookingsLoading } = useAdminBookings();
  const { data: activityData, isLoading: isActivityLoading } = useRecentActivity();

  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    await refetchMetrics();
    setTimeout(() => setIsRefreshing(false), 600);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans selection:bg-red-500 selection:text-white">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
        
        {/* Admin Header Banner */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-red-600/10 border border-red-500/30 text-red-400 text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" /> ShowTix Admin Console
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Microservice Operational
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Backend Services & Management Dashboard
              </h1>
              <p className="text-xs text-zinc-400 max-w-2xl">
                Real-time operational portal visualizing revenue metrics, event catalog, theater showtimes, seat occupancy, and customer bookings across microservices.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={handleManualRefresh}
                className="px-4 py-2.5 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 font-bold text-xs transition flex items-center gap-2 cursor-pointer shadow-lg"
              >
                <RefreshCw className={`w-4 h-4 text-red-500 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span>Refresh Services</span>
              </button>
            </div>

          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex bg-zinc-900 p-1.5 rounded-2xl border border-zinc-800 text-xs font-bold overflow-x-auto shadow-lg">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-2.5 px-5 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" /> System Overview
          </button>
          
          <button
            onClick={() => setActiveTab('analytics')}
            className={`py-2.5 px-5 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'analytics'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
            }`}
          >
            <BarChart3 className="w-4 h-4" /> Analytics & Reports
          </button>

          <button
            onClick={() => setActiveTab('events')}
            className={`py-2.5 px-5 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'events'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
            }`}
          >
            <Film className="w-4 h-4" /> Event Catalog
          </button>

          <button
            onClick={() => setActiveTab('showtimes')}
            className={`py-2.5 px-5 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'showtimes'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
            }`}
          >
            <Clock className="w-4 h-4" /> Showtimes & Occupancy
          </button>

          <button
            onClick={() => setActiveTab('bookings')}
            className={`py-2.5 px-5 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'bookings'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
            }`}
          >
            <Ticket className="w-4 h-4" /> Booking Orders
          </button>
        </div>

        {/* TAB 1: System Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            {/* KPI Cards */}
            <OverviewMetrics metrics={metrics} isLoading={isMetricsLoading} />

            {/* Main Visualizations Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <AnalyticsCharts
                  revenueData={revenueData}
                  bookingData={bookingData}
                  popularEvents={popularEvents}
                  occupancyData={occupancyData}
                  statusDistribution={statusDistribution}
                  isLoading={isRevenueLoading || isBookingLoading}
                />
              </div>

              <div className="lg:col-span-1 space-y-6">
                <RecentActivityFeed activity={activityData} isLoading={isActivityLoading} />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Full Analytics View */}
        {activeTab === 'analytics' && (
          <div className="space-y-8 animate-fadeIn">
            <AnalyticsCharts
              revenueData={revenueData}
              bookingData={bookingData}
              popularEvents={popularEvents}
              occupancyData={occupancyData}
              statusDistribution={statusDistribution}
              isLoading={isRevenueLoading || isBookingLoading || isPopularLoading || isOccupancyLoading || isStatusLoading}
            />
          </div>
        )}

        {/* TAB 3: Event Catalog Management */}
        {activeTab === 'events' && (
          <div className="animate-fadeIn">
            <EventManagementTable
              events={eventsData?.events}
              total={eventsData?.total}
              isLoading={isEventsLoading}
            />
          </div>
        )}

        {/* TAB 4: Showtimes & Occupancy Management */}
        {activeTab === 'showtimes' && (
          <div className="animate-fadeIn">
            <ShowtimeManagementTable
              showtimes={showtimesData?.showtimes}
              isLoading={isShowtimesLoading}
            />
          </div>
        )}

        {/* TAB 5: Booking Orders Management */}
        {activeTab === 'bookings' && (
          <div className="animate-fadeIn">
            <BookingManagementTable
              bookings={bookingsData?.bookings}
              isLoading={isBookingsLoading}
            />
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
};
