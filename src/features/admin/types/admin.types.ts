export interface DashboardMetrics {
  totalBookings: number;
  activeEvents: number;
  totalRevenue: number;
  occupancyRate: number; // percentage
  todaysBookings: number;
  pendingPayments: number;
}

export interface ActivityItem {
  id: string;
  timestamp: string;
  type: 'booking' | 'event' | 'payment' | 'showtime';
  title: string;
  description: string;
  user?: string;
  amount?: number;
}

export interface RevenueDataPoint {
  date: string;
  revenue: number;
  bookings: number;
}

export interface BookingDataPoint {
  date: string;
  confirmed: number;
  cancelled: number;
  pending: number;
}

export interface PopularEventItem {
  id: string;
  title: string;
  category: string;
  revenue: number;
  ticketsSold: number;
  occupancy: number;
}

export interface EventOccupancyItem {
  id: string;
  title: string;
  totalSeats: number;
  bookedSeats: number;
  percentage: number;
}

export interface BookingStatusDistribution {
  status: 'CONFIRMED' | 'PENDING' | 'CANCELLED' | 'REFUNDED';
  count: number;
  percentage: number;
  color: string;
}

export interface AdminEvent {
  id: string;
  title: string;
  category: string;
  status: 'UPCOMING' | 'ONGOING' | 'COMPLETED' | 'DRAFT';
  totalShows: number;
  totalRevenue: number;
  avgOccupancy: number;
  startDate: string;
  endDate: string;
  posterUrl: string;
  location: string;
  venue: string;
  rating: string;
  priceRange: string;
}

export interface AdminShowtime {
  id: string;
  eventId: string;
  eventTitle: string;
  screen: string;
  date: string;
  time: string;
  totalSeats: number;
  bookedSeats: number;
  occupancyPercentage: number;
  status: 'AVAILABLE' | 'ALMOST_FULL' | 'SOLD_OUT' | 'CANCELLED';
  ticketPrice: number;
}

export interface AdminBooking {
  id: string;
  bookingCode: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  eventTitle: string;
  showDate: string;
  showTime: string;
  screen: string;
  seats: string[];
  totalAmount: number;
  status: 'CONFIRMED' | 'PENDING' | 'CANCELLED' | 'REFUNDED';
  paymentMethod: string;
  bookedAt: string;
}

export interface EventFilterParams {
  search?: string;
  category?: string;
  status?: string;
  page?: number;
  limit?: number;
}

export interface ShowtimeFilterParams {
  search?: string;
  screen?: string;
  status?: string;
  date?: string;
}

export interface BookingFilterParams {
  search?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
}
