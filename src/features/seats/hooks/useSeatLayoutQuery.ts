import { useQuery, useMutation } from '@tanstack/react-query';
import { SeatLayoutData, SeatHoldPayload, SeatHoldResponse } from '../types/seats.types';
import { fetchSeatLayoutApi, holdSeatsApi, releaseSeatsApi } from '../services/seatApi';

export const useSeatLayoutQuery = (showId: string) => {
  return useQuery<SeatLayoutData, Error>({
    queryKey: ['seat-layout', showId],
    queryFn: () => fetchSeatLayoutApi(showId),
    staleTime: 1000 * 30, // 30 seconds fresh hold
  });
};

export const useHoldSeatsMutation = () => {
  return useMutation<SeatHoldResponse, Error, SeatHoldPayload>({
    mutationFn: (payload) => holdSeatsApi(payload),
  });
};

export const useReleaseSeatsMutation = () => {
  return useMutation<{ success: boolean }, Error, string>({
    mutationFn: (holdToken) => releaseSeatsApi(holdToken),
  });
};
