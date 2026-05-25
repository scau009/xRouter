import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { anomalyApi } from '../api/anomaly';

export function useAnomalies(params?: Record<string, string>) {
  return useQuery({
    queryKey: ['anomalies', params],
    queryFn: () => anomalyApi.list(params),
  });
}

export function useAnomalySummary() {
  return useQuery({
    queryKey: ['anomalies', 'summary'],
    queryFn: () => anomalyApi.summary(),
  });
}

export function useUpdateAnomalyStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status, note }: { id: string; status: string; note?: string }) =>
      anomalyApi.updateStatus(id, status, note),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['anomalies'] });
    },
  });
}
