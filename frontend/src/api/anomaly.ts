import apiClient from './client';

export const anomalyApi = {
  list: (params?: Record<string, string>) =>
    apiClient.get('/anomalies', { params }),

  summary: () =>
    apiClient.get('/anomalies/summary'),

  updateStatus: (id: string, status: string, note?: string) =>
    apiClient.patch(`/anomalies/${id}/status`, { status, note }),

  batchStatus: (ids: string[], status: string) =>
    apiClient.post('/anomalies/batch-status', { ids, status }),
};
