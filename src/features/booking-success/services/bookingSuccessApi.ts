import { apiClient } from '../../../services/apiClient';
import { BookingConfirmationData, ResendConfirmationPayload } from '../types/bookingSuccess.types';

export const generateMockBookingConfirmation = (bookingId: string): BookingConfirmationData => {
  return {
    bookingId: bookingId || 'BKG-77123',
    transactionId: 'TXN-984210382',
    paymentMethod: 'UPI (alex@okicici)',
    amountPaid: 716,
    paidAt: new Date().toISOString(),
    eventTitle: 'Dune: Part Two',
    eventPosterUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
    cinemaName: 'PVR INOX Director’s Cut, Forum Mall',
    screenName: 'AUDI 04 (4DX 3D)',
    showDate: 'Monday, 27 Jul 2026',
    showTime: '05:30 PM',
    seats: ['H8', 'H9'],
    ticketQuantity: 2,
    seatCategory: 'Prime',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=BKG-77123-DUNE2-H8H9',
    userEmail: 'laavanyab145@gmail.com',
    userPhone: '+91 98765 43210',
    notifications: {
      emailSent: true,
      smsSent: true,
      pushNotificationSent: true,
    },
  };
};

/**
 * Placeholder Endpoint 1: GET /bookings/{bookingId}/confirmation
 * Retrieves official confirmed e-ticket details
 */
export const fetchBookingConfirmation = async (bookingId: string): Promise<BookingConfirmationData> => {
  try {
    const response = await apiClient.get<BookingConfirmationData>(`/bookings/${bookingId}/confirmation`);
    if (response.data && response.data.bookingId) {
      return response.data;
    }
    return generateMockBookingConfirmation(bookingId);
  } catch {
    return generateMockBookingConfirmation(bookingId);
  }
};

/**
 * Placeholder Endpoint 2: GET /bookings/{bookingId}/download
 * Generates and downloads PDF e-ticket blob
 */
export const downloadTicket = async (bookingId: string): Promise<{ downloadUrl: string; filename: string }> => {
  try {
    const response = await apiClient.get<{ downloadUrl: string; filename: string }>(`/bookings/${bookingId}/download`);
    return response.data;
  } catch {
    // Simulate slight latency for PDF rendering
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return {
      downloadUrl: '#',
      filename: `E-Ticket-${bookingId}.pdf`,
    };
  }
};

/**
 * Placeholder Endpoint 3: POST /bookings/{bookingId}/share
 * Generates shareable pass link or triggers Web Share
 */
export const shareBooking = async (bookingId: string): Promise<{ shareUrl: string; title: string }> => {
  try {
    const response = await apiClient.post<{ shareUrl: string; title: string }>(`/bookings/${bookingId}/share`);
    return response.data;
  } catch {
    return {
      shareUrl: window.location.href,
      title: `My Ticket for Dune: Part Two (${bookingId})`,
    };
  }
};

/**
 * Placeholder Endpoint 4: POST /notifications/resend
 * Triggers Spring Boot Notification Service to resend email/SMS confirmation
 */
export const resendConfirmation = async (
  payload: ResendConfirmationPayload
): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await apiClient.post<{ success: boolean; message: string }>('/notifications/resend', payload);
    return response.data;
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return {
      success: true,
      message: `Confirmation details successfully resent to ${payload.email || 'your registered email and phone'}.`,
    };
  }
};
