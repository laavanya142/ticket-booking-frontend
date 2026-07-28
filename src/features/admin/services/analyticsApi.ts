import {
  DashboardMetrics,
  RevenueDataPoint,
  BookingDataPoint,
  PopularEventItem,
  EventOccupancyItem,
  BookingStatusDistribution,
} from '../types/admin.types';

// Placeholder Analytics API Service
export const analyticsApi = {
  // Fetch high-level overview KPIs
  async fetchDashboardMetrics(): Promise<DashboardMetrics> {
    // Simulate API delay
    await new Promise((res) => setTimeout(res, 200));

    return {
      totalBookings: 12480,
      activeEvents: 18,
      totalRevenue: 6842500,
      occupancyRate: 78.4,
      todaysBookings: 342,
      pendingPayments: 14,
    };
  },

  // Fetch 14-day revenue & booking trends
  async fetchRevenueAnalytics(): Promise<RevenueDataPoint[]> {
    await new Promise((res) => setTimeout(res, 200));

    return [
      { date: 'Jul 14', revenue: 320000, bookings: 510 },
      { date: 'Jul 15', revenue: 380000, bookings: 620 },
      { date: 'Jul 16', revenue: 290000, bookings: 480 },
      { date: 'Jul 17', revenue: 410000, bookings: 690 },
      { date: 'Jul 18', revenue: 520000, bookings: 830 },
      { date: 'Jul 19', revenue: 640000, bookings: 980 },
      { date: 'Jul 20', revenue: 710000, bookings: 1120 },
      { date: 'Jul 21', revenue: 450000, bookings: 730 },
      { date: 'Jul 22', revenue: 390000, bookings: 610 },
      { date: 'Jul 23', revenue: 480000, bookings: 760 },
      { date: 'Jul 24', revenue: 560000, bookings: 890 },
      { date: 'Jul 25', revenue: 680000, bookings: 1040 },
      { date: 'Jul 26', revenue: 790000, bookings: 1210 },
      { date: 'Jul 27', revenue: 632500, bookings: 942 },
    ];
  },

  // Fetch daily booking status breakdown
  async fetchBookingAnalytics(): Promise<BookingDataPoint[]> {
    await new Promise((res) => setTimeout(res, 200));

    return [
      { date: 'Mon', confirmed: 450, cancelled: 22, pending: 18 },
      { date: 'Tue', confirmed: 520, cancelled: 15, pending: 12 },
      { date: 'Wed', confirmed: 480, cancelled: 30, pending: 25 },
      { date: 'Thu', confirmed: 610, cancelled: 18, pending: 20 },
      { date: 'Fri', confirmed: 890, cancelled: 35, pending: 40 },
      { date: 'Sat', confirmed: 1150, cancelled: 42, pending: 38 },
      { date: 'Sun', confirmed: 1020, cancelled: 28, pending: 30 },
    ];
  },

  // Fetch top popular events by sales & revenue
  async fetchPopularEvents(): Promise<PopularEventItem[]> {
    await new Promise((res) => setTimeout(res, 200));

    return [
      {
        id: 'evt-1',
        title: 'Kalki 2898 AD',
        category: 'Movies',
        revenue: 2450000,
        ticketsSold: 4200,
        occupancy: 92.5,
      },
      {
        id: 'evt-2',
        title: 'AR Rahman Live - Marakkuma Nenjam',
        category: 'Concerts',
        revenue: 1850000,
        ticketsSold: 1850,
        occupancy: 96.0,
      },
      {
        id: 'evt-3',
        title: 'Deadpool & Wolverine',
        category: 'Movies',
        revenue: 1420000,
        ticketsSold: 2840,
        occupancy: 88.0,
      },
      {
        id: 'evt-4',
        title: 'Zakir Khan - Tathastu Live',
        category: 'Standup Comedy',
        revenue: 620000,
        ticketsSold: 980,
        occupancy: 94.2,
      },
      {
        id: 'evt-5',
        title: 'Stree 2 - Midnight Special',
        category: 'Movies',
        revenue: 502500,
        ticketsSold: 1210,
        occupancy: 82.1,
      },
    ];
  },

  // Fetch event occupancy breakdown
  async fetchEventOccupancy(): Promise<EventOccupancyItem[]> {
    await new Promise((res) => setTimeout(res, 200));

    return [
      { id: 'evt-1', title: 'Kalki 2898 AD', totalSeats: 4500, bookedSeats: 4160, percentage: 92.4 },
      { id: 'evt-2', title: 'AR Rahman Live', totalSeats: 2000, bookedSeats: 1920, percentage: 96.0 },
      { id: 'evt-3', title: 'Deadpool & Wolverine', totalSeats: 3200, bookedSeats: 2816, percentage: 88.0 },
      { id: 'evt-4', title: 'Zakir Khan Comedy', totalSeats: 1050, bookedSeats: 989, percentage: 94.2 },
      { id: 'evt-5', title: 'Sunburn Arena EDM', totalSeats: 5000, bookedSeats: 3400, percentage: 68.0 },
      { id: 'evt-6', title: 'Standup Open Mic', totalSeats: 300, bookedSeats: 210, percentage: 70.0 },
    ];
  },

  // Fetch overall booking status distribution percentage
  async fetchBookingStatusDistribution(): Promise<BookingStatusDistribution[]> {
    await new Promise((res) => setTimeout(res, 200));

    return [
      { status: 'CONFIRMED', count: 10850, percentage: 86.9, color: '#10b981' },
      { status: 'PENDING', count: 720, percentage: 5.8, color: '#f59e0b' },
      { status: 'CANCELLED', count: 640, percentage: 5.1, color: '#ef4444' },
      { status: 'REFUNDED', count: 270, percentage: 2.2, color: '#3b82f6' },
    ];
  },
};
