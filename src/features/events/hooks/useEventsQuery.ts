import { useQuery } from '@tanstack/react-query';
import { EventFilterParams, PaginatedEventsResult } from '../types/events.types';
import { fetchEventsListApi } from '../services/eventsApi';

export const useEventsQuery = (params: EventFilterParams) => {
  return useQuery<PaginatedEventsResult, Error>({
    queryKey: ['events-discovery', params],
    queryFn: () => fetchEventsListApi(params),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
};
