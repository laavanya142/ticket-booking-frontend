import {
  AdminEvent,
  AdminShowtime,
  AdminBooking,
  ActivityItem,
  EventFilterParams,
  ShowtimeFilterParams,
  BookingFilterParams,
} from '../types/admin.types';

// Mock Data Sets
const MOCK_ADMIN_EVENTS: AdminEvent[] = [
  {
    id: 'evt-1',
    title: 'Kalki 2898 AD',
    category: 'Movies',
    status: 'ONGOING',
    totalShows: 28,
    totalRevenue: 2450000,
    avgOccupancy: 92.5,
    startDate: '2026-07-01',
    endDate: '2026-08-15',
    posterUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&auto=format&fit=crop&q=80',
    location: 'Mumbai, IN',
    venue: 'PVR INOX Icon, Phoenix Palladium',
    rating: 'UA 16+',
    priceRange: '₹250 - ₹950',
  },
  {
    id: 'evt-2',
    title: 'AR Rahman Live - Marakkuma Nenjam',
    category: 'Concerts',
    status: 'UPCOMING',
    totalShows: 2,
    totalRevenue: 1850000,
    avgOccupancy: 96.0,
    startDate: '2026-08-10',
    endDate: '2026-08-11',
    posterUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80',
    location: 'Bengaluru, IN',
    venue: 'Nandi Hills Outdoor Arena',
    rating: 'All Ages',
    priceRange: '₹1200 - ₹5000',
  },
  {
    id: 'evt-3',
    title: 'Deadpool & Wolverine',
    category: 'Movies',
    status: 'ONGOING',
    totalShows: 24,
    totalRevenue: 1420000,
    avgOccupancy: 88.0,
    startDate: '2026-07-20',
    endDate: '2026-08-30',
    posterUrl: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500&auto=format&fit=crop&q=80',
    location: 'Mumbai, IN',
    venue: 'Cinepolis, Viviana Mall',
    rating: 'A (Adults Only)',
    priceRange: '₹300 - ₹800',
  },
  {
    id: 'evt-4',
    title: 'Zakir Khan - Tathastu Standup',
    category: 'Standup Comedy',
    status: 'ONGOING',
    totalShows: 6,
    totalRevenue: 620000,
    avgOccupancy: 94.2,
    startDate: '2026-07-25',
    endDate: '2026-08-05',
    posterUrl: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=500&auto=format&fit=crop&q=80',
    location: 'Delhi NCR',
    venue: 'Siri Fort Auditorium',
    rating: '18+',
    priceRange: '₹799 - ₹2499',
  },
  {
    id: 'evt-5',
    title: 'Sunburn EDM Arena 2026',
    category: 'Music Festival',
    status: 'UPCOMING',
    totalShows: 1,
    totalRevenue: 890000,
    avgOccupancy: 68.0,
    startDate: '2026-09-15',
    endDate: '2026-09-15',
    posterUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
    location: 'Goa, IN',
    venue: 'Vagator Beach Grounds',
    rating: '18+',
    priceRange: '₹1500 - ₹7500',
  },
  {
    id: 'evt-6',
    title: 'Stree 2 - Horror Comedy',
    category: 'Movies',
    status: 'COMPLETED',
    totalShows: 32,
    totalRevenue: 2100000,
    avgOccupancy: 91.0,
    startDate: '2026-06-01',
    endDate: '2026-07-15',
    posterUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=80',
    location: 'Hyderabad, IN',
    venue: 'Prasads IMAX Screen 1',
    rating: 'UA',
    priceRange: '₹200 - ₹600',
  },
];

const MOCK_SHOWTIMES: AdminShowtime[] = [
  {
    id: 'show-101',
    eventId: 'evt-1',
    eventTitle: 'Kalki 2898 AD',
    screen: 'Auditorium 1 (IMAX 3D)',
    date: '2026-07-27',
    time: '10:30 AM',
    totalSeats: 320,
    bookedSeats: 310,
    occupancyPercentage: 96.8,
    status: 'ALMOST_FULL',
    ticketPrice: 450,
  },
  {
    id: 'show-102',
    eventId: 'evt-1',
    eventTitle: 'Kalki 2898 AD',
    screen: 'Auditorium 1 (IMAX 3D)',
    date: '2026-07-27',
    time: '02:15 PM',
    totalSeats: 320,
    bookedSeats: 320,
    occupancyPercentage: 100.0,
    status: 'SOLD_OUT',
    ticketPrice: 450,
  },
  {
    id: 'show-103',
    eventId: 'evt-1',
    eventTitle: 'Kalki 2898 AD',
    screen: 'Auditorium 1 (IMAX 3D)',
    date: '2026-07-27',
    time: '06:45 PM',
    totalSeats: 320,
    bookedSeats: 320,
    occupancyPercentage: 100.0,
    status: 'SOLD_OUT',
    ticketPrice: 550,
  },
  {
    id: 'show-104',
    eventId: 'evt-3',
    eventTitle: 'Deadpool & Wolverine',
    screen: 'Auditorium 3 (4DX)',
    date: '2026-07-27',
    time: '04:00 PM',
    totalSeats: 220,
    bookedSeats: 180,
    occupancyPercentage: 81.8,
    status: 'AVAILABLE',
    ticketPrice: 400,
  },
  {
    id: 'show-105',
    eventId: 'evt-3',
    eventTitle: 'Deadpool & Wolverine',
    screen: 'Auditorium 3 (4DX)',
    date: '2026-07-27',
    time: '08:30 PM',
    totalSeats: 220,
    bookedSeats: 215,
    occupancyPercentage: 97.7,
    status: 'ALMOST_FULL',
    ticketPrice: 450,
  },
  {
    id: 'show-106',
    eventId: 'evt-4',
    eventTitle: 'Zakir Khan - Standup',
    screen: 'Main Stage Arena',
    date: '2026-07-28',
    time: '07:00 PM',
    totalSeats: 800,
    bookedSeats: 760,
    occupancyPercentage: 95.0,
    status: 'ALMOST_FULL',
    ticketPrice: 999,
  },
];

const MOCK_RECENT_BOOKINGS: AdminBooking[] = [
  {
    id: 'bk-901',
    bookingCode: 'STX-849201',
    customerName: 'Aarav Sharma',
    customerEmail: 'aarav.sharma@example.com',
    customerPhone: '+91 98765 43210',
    eventTitle: 'Kalki 2898 AD',
    showDate: '2026-07-27',
    showTime: '06:45 PM',
    screen: 'IMAX 3D - Screen 1',
    seats: ['F12', 'F13', 'F14'],
    totalAmount: 1650,
    status: 'CONFIRMED',
    paymentMethod: 'UPI (GPay)',
    bookedAt: '10 mins ago',
  },
  {
    id: 'bk-902',
    bookingCode: 'STX-849202',
    customerName: 'Priya Patel',
    customerEmail: 'priya.patel@example.com',
    customerPhone: '+91 98123 56789',
    eventTitle: 'AR Rahman Live',
    showDate: '2026-08-10',
    showTime: '07:00 PM',
    screen: 'VIP Section A',
    seats: ['VIP-04', 'VIP-05'],
    totalAmount: 7000,
    status: 'CONFIRMED',
    paymentMethod: 'Credit Card (HDFC)',
    bookedAt: '25 mins ago',
  },
  {
    id: 'bk-903',
    bookingCode: 'STX-849203',
    customerName: 'Rohan Verma',
    customerEmail: 'rohan.v@example.com',
    customerPhone: '+91 99887 11223',
    eventTitle: 'Deadpool & Wolverine',
    showDate: '2026-07-27',
    showTime: '04:00 PM',
    screen: '4DX - Screen 3',
    seats: ['D08'],
    totalAmount: 400,
    status: 'PENDING',
    paymentMethod: 'NetBanking (ICICI)',
    bookedAt: '42 mins ago',
  },
  {
    id: 'bk-904',
    bookingCode: 'STX-849204',
    customerName: 'Ananya Iyer',
    customerEmail: 'ananya.iyer@example.com',
    customerPhone: '+91 97654 32109',
    eventTitle: 'Zakir Khan Standup',
    showDate: '2026-07-28',
    showTime: '07:00 PM',
    screen: 'Gold Gallery',
    seats: ['G10', 'G11'],
    totalAmount: 1998,
    status: 'CONFIRMED',
    paymentMethod: 'UPI (Paytm)',
    bookedAt: '1 hour ago',
  },
  {
    id: 'bk-905',
    bookingCode: 'STX-849205',
    customerName: 'Karan Malhotra',
    customerEmail: 'karan.m@example.com',
    customerPhone: '+91 91234 56789',
    eventTitle: 'Kalki 2898 AD',
    showDate: '2026-07-27',
    showTime: '02:15 PM',
    screen: 'IMAX 3D - Screen 1',
    seats: ['E01', 'E02'],
    totalAmount: 900,
    status: 'CANCELLED',
    paymentMethod: 'Debit Card',
    bookedAt: '2 hours ago',
  },
];

const MOCK_RECENT_ACTIVITY: ActivityItem[] = [
  {
    id: 'act-1',
    timestamp: '5 mins ago',
    type: 'booking',
    title: 'New Booking Confirmed',
    description: 'Aarav Sharma booked 3 seats for Kalki 2898 AD (IMAX 3D)',
    user: 'Aarav Sharma',
    amount: 1650,
  },
  {
    id: 'act-2',
    timestamp: '18 mins ago',
    type: 'showtime',
    title: 'Showtime Sold Out',
    description: 'Kalki 2898 AD (02:15 PM) reached 100% capacity',
  },
  {
    id: 'act-3',
    timestamp: '45 mins ago',
    type: 'payment',
    title: 'Payment Received',
    description: 'Priya Patel completed UPI payment for AR Rahman Live',
    amount: 7000,
  },
  {
    id: 'act-4',
    timestamp: '1 hour ago',
    type: 'event',
    title: 'Event Showtime Added',
    description: 'New late night show added for Deadpool & Wolverine',
  },
];

// Placeholder Admin API Service
export const adminApi = {
  // Fetch Events with filter & pagination
  async fetchEvents(params?: EventFilterParams): Promise<{ events: AdminEvent[]; total: number }> {
    await new Promise((res) => setTimeout(res, 200));

    let filtered = [...MOCK_ADMIN_EVENTS];

    if (params?.search) {
      const q = params.search.toLowerCase();
      filtered = filtered.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.location.toLowerCase().includes(q)
      );
    }

    if (params?.category && params.category !== 'ALL') {
      filtered = filtered.filter((e) => e.category.toLowerCase() === params.category?.toLowerCase());
    }

    if (params?.status && params.status !== 'ALL') {
      filtered = filtered.filter((e) => e.status === params.status);
    }

    return {
      events: filtered,
      total: filtered.length,
    };
  },

  // Fetch Showtimes with filter
  async fetchShowtimes(params?: ShowtimeFilterParams): Promise<{ showtimes: AdminShowtime[] }> {
    await new Promise((res) => setTimeout(res, 200));

    let filtered = [...MOCK_SHOWTIMES];

    if (params?.search) {
      const q = params.search.toLowerCase();
      filtered = filtered.filter(
        (s) => s.eventTitle.toLowerCase().includes(q) || s.screen.toLowerCase().includes(q)
      );
    }

    if (params?.status && params.status !== 'ALL') {
      filtered = filtered.filter((s) => s.status === params.status);
    }

    return {
      showtimes: filtered,
    };
  },

  // Fetch Recent Bookings with filter
  async fetchRecentBookings(params?: BookingFilterParams): Promise<{ bookings: AdminBooking[] }> {
    await new Promise((res) => setTimeout(res, 200));

    let filtered = [...MOCK_RECENT_BOOKINGS];

    if (params?.search) {
      const q = params.search.toLowerCase();
      filtered = filtered.filter(
        (b) =>
          b.bookingCode.toLowerCase().includes(q) ||
          b.customerName.toLowerCase().includes(q) ||
          b.customerEmail.toLowerCase().includes(q) ||
          b.eventTitle.toLowerCase().includes(q)
      );
    }

    if (params?.status && params.status !== 'ALL') {
      filtered = filtered.filter((b) => b.status === params.status);
    }

    return {
      bookings: filtered,
    };
  },

  // Fetch Activity Feed
  async fetchRecentActivity(): Promise<ActivityItem[]> {
    await new Promise((res) => setTimeout(res, 200));
    return MOCK_RECENT_ACTIVITY;
  },

  // Placeholder mutation hooks (Simulated Backend Endpoints)
  async addEventPlaceholder(data: Partial<AdminEvent>): Promise<{ success: boolean; message: string }> {
    await new Promise((res) => setTimeout(res, 300));
    return {
      success: true,
      message: `Event "${data.title || 'New Event'}" added to catalog (Backend Endpoint Placeholder)`,
    };
  },

  async editEventPlaceholder(id: string, data: Partial<AdminEvent>): Promise<{ success: boolean; message: string }> {
    await new Promise((res) => setTimeout(res, 300));
    return {
      success: true,
      message: `Event #${id} updated successfully (Backend Endpoint Placeholder)`,
    };
  },

  async deleteEventPlaceholder(id: string): Promise<{ success: boolean; message: string }> {
    await new Promise((res) => setTimeout(res, 300));
    return {
      success: true,
      message: `Event #${id} removed from catalog (Backend Endpoint Placeholder)`,
    };
  },
};
