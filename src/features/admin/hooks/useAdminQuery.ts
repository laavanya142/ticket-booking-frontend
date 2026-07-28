import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { analyticsApi } from '../services/analyticsApi';
import { adminApi } from '../services/adminApi';
import {
  EventFilterParams,
  ShowtimeFilterParams,
  BookingFilterParams,
  AdminEvent,
} from '../types/admin.types';

// Query Keys
export const ADMIN_QUERY_KEYS = {
  metrics: ['admin', 'metrics'],
  revenue: ['admin', 'revenue'],
  bookingAnalytics: ['admin', 'bookingAnalytics'],
  popularEvents: ['admin', 'popularEvents'],
  eventOccupancy: ['admin', 'eventOccupancy'],
  statusDistribution: ['admin', 'statusDistribution'],
  events: (params?: EventFilterParams) => ['admin', 'events', params],
  showtimes: (params?: ShowtimeFilterParams) => ['admin', 'showtimes', params],
  bookings: (params?: BookingFilterParams) => ['admin', 'bookings', params],
  activity: ['admin', 'activity'],
};

// Analytics Hooks
export const useDashboardMetrics = () => {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.metrics,
    queryFn: () => analyticsApi.fetchDashboardMetrics(),
    staleTime: 1000 * 60 * 5, // 5 mins
  });
};

export const useRevenueAnalytics = () => {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.revenue,
    queryFn: () => analyticsApi.fetchRevenueAnalytics(),
    staleTime: 1000 * 60 * 5,
  });
};

export const useBookingAnalytics = () => {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.bookingAnalytics,
    queryFn: () => analyticsApi.fetchBookingAnalytics(),
    staleTime: 1000 * 60 * 5,
  });
};

export const usePopularEvents = () => {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.popularEvents,
    queryFn: () => analyticsApi.fetchPopularEvents(),
    staleTime: 1000 * 60 * 5,
  });
};

export const useEventOccupancy = () => {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.eventOccupancy,
    queryFn: () => analyticsApi.fetchEventOccupancy(),
    staleTime: 1000 * 60 * 5,
  });
};

export const useBookingStatusDistribution = () => {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.statusDistribution,
    queryFn: () => analyticsApi.fetchBookingStatusDistribution(),
    staleTime: 1000 * 60 * 5,
  });
};

// Management Hooks
export const useAdminEvents = (params?: EventFilterParams) => {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.events(params),
    queryFn: () => adminApi.fetchEvents(params),
    staleTime: 1000 * 60 * 2,
  });
};

export const useAdminShowtimes = (params?: ShowtimeFilterParams) => {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.showtimes(params),
    queryFn: () => adminApi.fetchShowtimes(params),
    staleTime: 1000 * 60 * 2,
  });
};

export const useAdminBookings = (params?: BookingFilterParams) => {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.bookings(params),
    queryFn: () => adminApi.fetchRecentBookings(params),
    staleTime: 1000 * 60 * 2,
  });
};

export const useRecentActivity = () => {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.activity,
    queryFn: () => adminApi.fetchRecentActivity(),
    staleTime: 1000 * 60 * 2,
  });
};

// Placeholder Mutations
export const useAddEventMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<AdminEvent>) => adminApi.addEventPlaceholder(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'events'] });
    },
  });
};

export const useEditEventMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<AdminEvent> }) =>
      adminApi.editEventPlaceholder(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'events'] });
    },
  });
};

export const useDeleteEventMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => adminApi.deleteEventPlaceholder(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'events'] });
    },
  });
};
