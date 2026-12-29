import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { DispatchSuggestion } from '@/types';

/**
 * Fetch top suggested vehicles for an order (nearest, enough capacity, available driver).
 */
export function useDispatchSuggest(orderId: string | null) {
  return useQuery<DispatchSuggestion[]>({
    queryKey: ['dispatch', 'suggest', orderId],
    queryFn: () => api.get<DispatchSuggestion[]>(`/dispatch/suggest/${orderId}`),
    enabled: !!orderId,
    staleTime: 30_000,
    retry: 1,
  });
}

/**
 * Group nearby pending orders within the given radius (default 3 km).
 */
export function useDispatchCluster(radiusKm: number = 3) {
  return useQuery<{ clusters: Array<{ orderIds: string[]; centroid: { lat: number; lng: number } }> }>({
    queryKey: ['dispatch', 'cluster', radiusKm],
    queryFn: () => api.post('/dispatch/cluster', { radiusKm }),
    staleTime: 60_000, // 1 min
    retry: 1,
  });
}

/**
 * Bulk-assign selected orders to a vehicle and create a new trip.
 */
export function useDispatchAssign() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ orderIds, vehicleId }: { orderIds: string[]; vehicleId: string }) =>
      api.post('/dispatch/bulk-assign', { orderIds, vehicleId }),
    onSuccess: () => {
      // Invalidate liên quan để refresh data
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
      queryClient.invalidateQueries({ queryKey: ['trips'] });
      queryClient.invalidateQueries({ queryKey: ['dispatch'] });
    },
  });
}
