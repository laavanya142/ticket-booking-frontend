import { useQuery } from '@tanstack/react-query';
import { DetailedEventData } from '../types/eventDetails.types';
import { UnifiedEventItem } from '../types/events.types';
import { fetchEventDetailsApi, fetchRecommendedEventsApi } from '../services/eventDetailsApi';

export const useEventDetailsQuery = (eventId?: string) => {
  return useQuery<DetailedEventData, Error>({
    queryKey: ['event-details', eventId],
    queryFn: () => {
      if (!eventId) throw new Error('Event ID is required');
      return fetchEventDetailsApi(eventId);
    },
    enabled: Boolean(eventId),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

export const useRecommendedEventsQuery = (eventId?: string) => {
  return useQuery<UnifiedEventItem[], Error>({
    queryKey: ['event-recommendations', eventId],
    queryFn: () => {
      if (!eventId) throw new Error('Event ID is required');
      return fetchRecommendedEventsApi(eventId);
    },
    enabled: Boolean(eventId),
    staleTime: 1000 * 60 * 5,
  });
};
