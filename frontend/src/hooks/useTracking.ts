import { useQuery, useMutation } from '@tanstack/react-query';
import { trackingApi } from '../api/tracking';

export function useTrackingTimeline(packageId: string) {
  return useQuery({
    queryKey: ['tracking', packageId],
    queryFn: () => trackingApi.timeline(packageId),
    enabled: !!packageId,
  });
}

export function useRefreshTracking() {
  return useMutation({
    mutationFn: (packageId: string) => trackingApi.refresh(packageId),
  });
}
