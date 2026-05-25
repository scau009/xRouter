import apiClient from './client';
import type { PackageListParams, ImportPayload } from '../types/package';

export const packageApi = {
  list: (params: PackageListParams) =>
    apiClient.get('/packages', { params }),

  detail: (id: string) =>
    apiClient.get(`/packages/${id}`),

  import_: (payload: ImportPayload) =>
    apiClient.post('/packages/import', payload),

  delete: (id: string) =>
    apiClient.delete(`/packages/${id}`),

  batchDelete: (ids: string[]) =>
    apiClient.post('/packages/batch-delete', { ids }),
};
