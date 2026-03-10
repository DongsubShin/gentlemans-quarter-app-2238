import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { bookingService } from '../services/api/booking.service';

export const useServices = () => {
  return useQuery({
    queryKey: ['services'],
    queryFn: () => bookingService.getServices().then(res => res.data),
  });
};

export const useLiveQueue = () => {
  return useQuery({
    queryKey: ['queue', 'live'],
    queryFn: () => bookingService.getLiveQueue().then(res => res.data),
    refetchInterval: 30000, // Refresh every 30 seconds
  });
};

export const useJoinQueue = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: bookingService.joinQueue,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['queue', 'live'] });
    },
  });
};