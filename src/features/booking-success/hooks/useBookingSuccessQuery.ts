import { useQuery, useMutation } from '@tanstack/react-query';
import { BookingConfirmationData, ResendConfirmationPayload } from '../types/bookingSuccess.types';
import {
  fetchBookingConfirmation,
  downloadTicket,
  shareBooking,
  resendConfirmation,
} from '../services/bookingSuccessApi';

export const useBookingConfirmationQuery = (bookingId: string) => {
  return useQuery<BookingConfirmationData, Error>({
    queryKey: ['booking-confirmation', bookingId],
    queryFn: () => fetchBookingConfirmation(bookingId),
    enabled: Boolean(bookingId),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

export const useDownloadTicketMutation = () => {
  return useMutation<{ downloadUrl: string; filename: string }, Error, string>({
    mutationFn: (bookingId) => downloadTicket(bookingId),
  });
};

export const useShareBookingMutation = () => {
  return useMutation<{ shareUrl: string; title: string }, Error, string>({
    mutationFn: (bookingId) => shareBooking(bookingId),
  });
};

export const useResendConfirmationMutation = () => {
  return useMutation<{ success: boolean; message: string }, Error, ResendConfirmationPayload>({
    mutationFn: (payload) => resendConfirmation(payload),
  });
};
