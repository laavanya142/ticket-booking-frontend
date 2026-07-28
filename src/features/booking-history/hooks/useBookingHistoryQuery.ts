import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  UserBookingItem,
  UserProfileSummary,
  BookingHistoryFilterParams,
} from '../types/bookingHistory.types';
import {
  fetchUserProfileSummary,
  fetchUserBookings,
  fetchBookingDetails,
  cancelBooking,
  downloadTicket,
  rebookEvent,
} from '../services/bookingHistoryApi';

export const useUserProfileQuery = () => {
  return useQuery<UserProfileSummary, Error>({
    queryKey: ['user-profile-summary'],
    queryFn: fetchUserProfileSummary,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};

export const useUserBookingsQuery = (params?: BookingHistoryFilterParams) => {
  return useQuery<UserBookingItem[], Error>({
    queryKey: ['user-bookings-list', params],
    queryFn: () => fetchUserBookings(params),
    staleTime: 1000 * 30, // 30 seconds
  });
};

export const useBookingDetailsQuery = (bookingId: string) => {
  return useQuery<UserBookingItem, Error>({
    queryKey: ['booking-detail', bookingId],
    queryFn: () => fetchBookingDetails(bookingId),
    enabled: Boolean(bookingId),
  });
};

export const useCancelBookingMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<{ success: boolean; refundAmount: number; message: string }, Error, { bookingId: string; reason?: string }>({
    mutationFn: ({ bookingId, reason }) => cancelBooking(bookingId, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-bookings-list'] });
      queryClient.invalidateQueries({ queryKey: ['user-profile-summary'] });
    },
  });
};

export const useDownloadTicketMutation = () => {
  return useMutation<{ downloadUrl: string; filename: string }, Error, string>({
    mutationFn: (bookingId) => downloadTicket(bookingId),
  });
};

export const useRebookEventMutation = () => {
  return useMutation<{ targetRoute: string }, Error, string>({
    mutationFn: (eventId) => rebookEvent(eventId),
  });
};
