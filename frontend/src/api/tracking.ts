import apiClient from './client';

export const trackingApi = {
  refresh: (packageId: string) =>
    apiClient.post(`/packages/${packageId}/refresh`),

  timeline: (packageId: string) =>
    apiClient.get(`/packages/${packageId}/tracking`),
};
