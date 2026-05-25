import apiClient from './client';

export const dashboardApi = {
  summary: () =>
    apiClient.get('/statistics/summary'),

  channels: () =>
    apiClient.get('/statistics/channels'),

  trends: () =>
    apiClient.get('/statistics/trends'),
};
