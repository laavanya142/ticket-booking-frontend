import { apiClient } from '../../../services/apiClient';
import {
  UserBookingItem,
  UserProfileSummary,
  BookingHistoryFilterParams,
} from '../types/bookingHistory.types';

export const MOCK_USER_PROFILE: UserProfileSummary = {
  userId: 'USR-882190',
  name: 'Laavanya B.',
  email: 'laavanyab145@gmail.com',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  memberTier: 'Cinephile VIP',
  totalBookingsCount: 6,
  upcomingCount: 2,
  completedCount: 3,
  cancelledCount: 1,
  totalSpent: 3840,
};

export const INITIAL_MOCK_BOOKINGS: UserBookingItem[] = [
  {
    id: 'BKG-77123',
    eventId: 'm1',
    eventTitle: 'Dune: Part Two',
    eventPosterUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
    cinemaName: 'PVR INOX Director’s Cut, Forum Mall',
    screenName: 'AUDI 04 (4DX 3D)',
    showDate: 'Today, 27 Jul 2026',
    showTime: '05:30 PM',
    seats: ['H8', 'H9'],
    seatCategory: 'Prime',
    ticketQuantity: 2,
    totalAmountPaid: 716,
    paymentMethod: 'UPI (alex@okicici)',
    status: 'upcoming',
    bookedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'BKG-66012',
    eventId: 'm2',
    eventTitle: 'Spider-Man: Across the Spider-Verse',
    eventPosterUrl: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=800&q=80',
    cinemaName: 'Cinepolis, Nexus Seawoods',
    screenName: 'MACRO-XE 01',
    showDate: 'Saturday, 01 Aug 2026',
    showTime: '08:15 PM',
    seats: ['F12', 'F13', 'F14'],
    seatCategory: 'Recliner',
    ticketQuantity: 3,
    totalAmountPaid: 1250,
    paymentMethod: 'HDFC Credit Card (•••• 4092)',
    status: 'upcoming',
    bookedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'BKG-55901',
    eventId: 'm3',
    eventTitle: 'Oppenheimer',
    eventPosterUrl: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=800&q=80',
    cinemaName: 'PVR Phoenix Palladium, Lower Parel',
    screenName: 'IMAX 70mm Screen 1',
    showDate: 'Friday, 12 Jun 2026',
    showTime: '07:00 PM',
    seats: ['J10', 'J11'],
    seatCategory: 'IMAX Prime',
    ticketQuantity: 2,
    totalAmountPaid: 980,
    paymentMethod: 'Google Pay UPI',
    status: 'completed',
    bookedAt: '2026-06-10T14:30:00Z',
  },
  {
    id: 'BKG-44210',
    eventId: 'm4',
    eventTitle: 'Interstellar (IMAX Re-Release)',
    eventPosterUrl: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=800&q=80',
    cinemaName: 'INOX Megaplex, Inorbit Mall',
    screenName: 'IMAX Laser 02',
    showDate: 'Sunday, 17 May 2026',
    showTime: '03:45 PM',
    seats: ['E5', 'E6'],
    seatCategory: 'Standard',
    ticketQuantity: 2,
    totalAmountPaid: 520,
    paymentMethod: 'Paytm Wallet',
    status: 'completed',
    bookedAt: '2026-05-15T09:15:00Z',
  },
  {
    id: 'BKG-33109',
    eventId: 'm5',
    eventTitle: 'Coldplay Live in Mumbai (Concert Screening)',
    eventPosterUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
    cinemaName: 'PVR ICON, Infinity Mall',
    screenName: 'AUDI 02',
    showDate: 'Saturday, 18 Apr 2026',
    showTime: '09:00 PM',
    seats: ['G4'],
    seatCategory: 'VIP',
    ticketQuantity: 1,
    totalAmountPaid: 374,
    paymentMethod: 'NetBanking (HDFC)',
    status: 'completed',
    bookedAt: '2026-04-12T18:00:00Z',
  },
  {
    id: 'BKG-22001',
    eventId: 'm6',
    eventTitle: 'The Batman: Part II',
    eventPosterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
    cinemaName: 'Carnival Cinemas, IMAX Wadala',
    screenName: 'AUDI 06',
    showDate: 'Thursday, 05 Mar 2026',
    showTime: '10:30 PM',
    seats: ['D10', 'D11'],
    seatCategory: 'Executive',
    ticketQuantity: 2,
    totalAmountPaid: 600,
    paymentMethod: 'ICICI NetBanking',
    status: 'cancelled',
    bookedAt: '2026-03-01T11:20:00Z',
    cancellationRefundAmount: 540,
    cancellationDate: '2026-03-03T16:00:00Z',
  },
];

let bookingsState: UserBookingItem[] = [...INITIAL_MOCK_BOOKINGS];

/**
 * Placeholder Endpoint 1: GET /user/profile/summary
 */
export const fetchUserProfileSummary = async (): Promise<UserProfileSummary> => {
  try {
    const response = await apiClient.get<UserProfileSummary>('/user/profile/summary');
    if (response.data && response.data.userId) {
      return response.data;
    }
    return MOCK_USER_PROFILE;
  } catch {
    return MOCK_USER_PROFILE;
  }
};

/**
 * Placeholder Endpoint 2: GET /bookings/user/history
 * Fetches user's booking history with filtering, searching, and sorting
 */
export const fetchUserBookings = async (
  params?: BookingHistoryFilterParams
): Promise<UserBookingItem[]> => {
  try {
    const response = await apiClient.get<UserBookingItem[]>('/bookings/user/history', { params });
    if (Array.isArray(response.data) && response.data.length > 0) {
      return response.data;
    }
    return filterMockBookings(params);
  } catch {
    // Artificial latency for smooth skeleton preview
    await new Promise((resolve) => setTimeout(resolve, 400));
    return filterMockBookings(params);
  }
};

/**
 * Placeholder Endpoint 3: GET /bookings/{bookingId}
 */
export const fetchBookingDetails = async (bookingId: string): Promise<UserBookingItem> => {
  try {
    const response = await apiClient.get<UserBookingItem>(`/bookings/${bookingId}`);
    return response.data;
  } catch {
    const found = bookingsState.find((b) => b.id === bookingId);
    if (found) return found;
    return bookingsState[0];
  }
};

/**
 * Placeholder Endpoint 4: POST /bookings/{bookingId}/cancel
 * Initiates cancellation & refund processing with Spring Boot Booking Engine
 */
export const cancelBooking = async (
  bookingId: string,
  reason?: string
): Promise<{ success: boolean; refundAmount: number; message: string }> => {
  try {
    const response = await apiClient.post<{ success: boolean; refundAmount: number; message: string }>(
      `/bookings/${bookingId}/cancel`,
      { reason }
    );
    return response.data;
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Update in-memory mock state
    bookingsState = bookingsState.map((b) => {
      if (b.id === bookingId) {
        return {
          ...b,
          status: 'cancelled',
          cancellationRefundAmount: Math.round(b.totalAmountPaid * 0.85), // 85% refund policy
          cancellationDate: new Date().toISOString(),
        };
      }
      return b;
    });

    return {
      success: true,
      refundAmount: 608,
      message: 'Booking cancelled successfully. Refund of 85% initiated to original payment source.',
    };
  }
};

/**
 * Placeholder Endpoint 5: GET /bookings/{bookingId}/download
 */
export const downloadTicket = async (bookingId: string): Promise<{ downloadUrl: string; filename: string }> => {
  try {
    const response = await apiClient.get<{ downloadUrl: string; filename: string }>(`/bookings/${bookingId}/download`);
    return response.data;
  } catch {
    return {
      downloadUrl: '#',
      filename: `Pass-${bookingId}.pdf`,
    };
  }
};

/**
 * Placeholder Endpoint 6: POST /events/{eventId}/rebook
 * Clones past show details and routes to showtime/seat selection
 */
export const rebookEvent = async (eventId: string): Promise<{ targetRoute: string }> => {
  try {
    const response = await apiClient.post<{ targetRoute: string }>(`/events/${eventId}/rebook`);
    return response.data;
  } catch {
    return {
      targetRoute: `/events/${eventId}`,
    };
  }
};

// Helper filter function for local mock engine
function filterMockBookings(params?: BookingHistoryFilterParams): UserBookingItem[] {
  let list = [...bookingsState];

  if (params?.status && params.status !== 'all') {
    list = list.filter((b) => b.status === params.status);
  }

  if (params?.searchQuery && params.searchQuery.trim() !== '') {
    const query = params.searchQuery.toLowerCase().trim();
    list = list.filter(
      (b) =>
        b.eventTitle.toLowerCase().includes(query) ||
        b.cinemaName.toLowerCase().includes(query) ||
        b.id.toLowerCase().includes(query)
    );
  }

  if (params?.sortBy === 'oldest') {
    list.sort((a, b) => new Date(a.bookedAt).getTime() - new Date(b.bookedAt).getTime());
  } else if (params?.sortBy === 'price_high') {
    list.sort((a, b) => b.totalAmountPaid - a.totalAmountPaid);
  } else if (params?.sortBy === 'price_low') {
    list.sort((a, b) => a.totalAmountPaid - b.totalAmountPaid);
  } else {
    // default 'newest'
    list.sort((a, b) => new Date(b.bookedAt).getTime() - new Date(a.bookedAt).getTime());
  }

  return list;
}
