import { apiClient } from '../../../services/apiClient';
import {
  BookingSummaryData,
  PromoValidationResult,
  CreateBookingPayload,
} from '../types/booking.types';

export const generateMockBookingSummary = (bookingId: string): BookingSummaryData => {
  return {
    bookingId: bookingId || `BKG-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    holdToken: `HOLD-98213-${Date.now()}`,
    eventId: 'm1',
    eventTitle: 'Dune: Part Two',
    eventPosterUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=400&auto=format&fit=crop',
    cinemaName: 'PVR INOX Director’s Cut, Forum Mall',
    screenName: 'Screen 1 (IMAX Laser)',
    showTime: '05:30 PM',
    showDate: 'Today, 27 Jul 2026',
    language: 'English',
    format: 'IMAX 3D',
    seats: [
      { id: 'H8', row: 'H', number: 8, category: 'Prime', price: 320 },
      { id: 'H9', row: 'H', number: 9, category: 'Prime', price: 320 },
    ],
    seatCategorySummary: 'Prime (H8, H9)',
    ticketQuantity: 2,
    ticketPriceTotal: 640,
    convenienceFee: 64,
    taxAmount: 12,
    discountAmount: 0,
    grandTotal: 716,
    expiresAt: new Date(Date.now() + 8 * 60 * 1000).toISOString(), // 8 minutes hold
  };
};

/**
 * Placeholder Endpoint 1: GET /bookings/{bookingId}/summary
 * Fetches existing booking summary before payment
 */
export const fetchBookingSummary = async (bookingId: string): Promise<BookingSummaryData> => {
  try {
    const response = await apiClient.get<BookingSummaryData>(`/bookings/${bookingId}/summary`);
    if (response.data && response.data.bookingId) {
      return response.data;
    }
    return generateMockBookingSummary(bookingId);
  } catch {
    return generateMockBookingSummary(bookingId);
  }
};

/**
 * Placeholder Endpoint 2: POST /bookings/create
 * Creates a pending booking record linked to hold token
 */
export const createBooking = async (payload: CreateBookingPayload): Promise<BookingSummaryData> => {
  try {
    const response = await apiClient.post<BookingSummaryData>('/bookings/create', payload);
    if (response.data && response.data.bookingId) {
      return response.data;
    }
    throw new Error('Fallback mock booking');
  } catch {
    const newId = `BKG-${Date.now().toString().slice(-6)}`;
    return {
      ...generateMockBookingSummary(newId),
      holdToken: payload.holdToken,
      eventId: payload.eventId,
      seats: payload.seats.map((s, idx) => ({
        id: s,
        row: s.slice(0, 1),
        number: parseInt(s.slice(1)) || idx + 1,
        category: 'Prime',
        price: 320,
      })),
      ticketQuantity: payload.seats.length,
      ticketPriceTotal: payload.seats.length * 320,
      convenienceFee: payload.seats.length * 32,
      taxAmount: Math.round(payload.seats.length * 32 * 0.18),
      grandTotal: payload.seats.length * 320 + payload.seats.length * 32 + Math.round(payload.seats.length * 32 * 0.18),
    };
  }
};

/**
 * Placeholder Endpoint 3: POST /bookings/validate-promo
 * Validates promo coupon codes against cart amount
 */
export const validatePromoCode = async (
  code: string,
  cartTotal: number
): Promise<PromoValidationResult> => {
  try {
    const response = await apiClient.post<PromoValidationResult>('/bookings/validate-promo', { code, cartTotal });
    if (response.data) {
      return response.data;
    }
    throw new Error('Fallback promo validation');
  } catch {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'EVENT100' || cleanCode === 'OFFER100') {
      return {
        valid: true,
        code: cleanCode,
        discountAmount: 100,
        message: '₹100 Flat discount applied successfully!',
      };
    }
    if (cleanCode === 'WELCOME50' || cleanCode === 'FIRST50') {
      return {
        valid: true,
        code: cleanCode,
        discountAmount: 50,
        message: '₹50 First booking discount applied!',
      };
    }
    if (cleanCode === 'CINEMA20') {
      const disc = Math.min(Math.round(cartTotal * 0.2), 150);
      return {
        valid: true,
        code: cleanCode,
        discountAmount: disc,
        message: `20% Discount up to ₹150 applied (Saved ₹${disc})!`,
      };
    }

    return {
      valid: false,
      code: cleanCode,
      discountAmount: 0,
      message: 'Invalid promo code or expired coupon offer.',
    };
  }
};

/**
 * Placeholder Endpoint 4: POST /bookings/{bookingId}/cancel
 * Cancels a pending booking and releases seats
 */
export const cancelBooking = async (bookingId: string): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await apiClient.post<{ success: boolean; message: string }>(`/bookings/${bookingId}/cancel`);
    return response.data;
  } catch {
    return {
      success: true,
      message: `Booking ${bookingId} has been cancelled and seats released.`,
    };
  }
};
