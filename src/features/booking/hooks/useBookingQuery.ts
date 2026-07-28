import { useQuery, useMutation } from '@tanstack/react-query';
import { BookingSummaryData, PromoValidationResult } from '../types/booking.types';
import { fetchBookingSummary, validatePromoCode, cancelBooking } from '../services/bookingApi';

export const useBookingSummaryQuery = (bookingId?: string) => {
  return useQuery<BookingSummaryData, Error>({
    queryKey: ['booking-summary', bookingId],
    queryFn: () => fetchBookingSummary(bookingId || 'BKG-DEFAULT'),
    enabled: Boolean(bookingId),
    staleTime: 1000 * 60, // 1 minute
  });
};

export const useValidatePromoMutation = () => {
  return useMutation<PromoValidationResult, Error, { code: string; cartTotal: number }>({
    mutationFn: ({ code, cartTotal }) => validatePromoCode(code, cartTotal),
  });
};

export const useCancelBookingMutation = () => {
  return useMutation<{ success: boolean; message: string }, Error, string>({
    mutationFn: (bookingId) => cancelBooking(bookingId),
  });
};
