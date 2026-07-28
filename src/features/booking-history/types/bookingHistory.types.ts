export type BookingStatus = 'upcoming' | 'completed' | 'cancelled';

export interface UserBookingItem {
  id: string; // Booking ID e.g. "BKG-77123"
  eventId: string;
  eventTitle: string;
  eventPosterUrl: string;
  cinemaName: string;
  screenName: string;
  showDate: string;
  showTime: string;
  seats: string[];
  seatCategory: string;
  ticketQuantity: number;
  totalAmountPaid: number;
  paymentMethod: string;
  status: BookingStatus;
  bookedAt: string; // ISO string
  cancellationRefundAmount?: number;
  cancellationDate?: string;
}

export interface UserProfileSummary {
  userId: string;
  name: string;
  email: string;
  avatarUrl: string;
  memberTier: string;
  totalBookingsCount: number;
  upcomingCount: number;
  completedCount: number;
  cancelledCount: number;
  totalSpent: number;
}

export interface BookingHistoryFilterParams {
  status?: BookingStatus | 'all';
  searchQuery?: string;
  sortBy?: 'newest' | 'oldest' | 'price_high' | 'price_low';
  page?: number;
  limit?: number;
}
