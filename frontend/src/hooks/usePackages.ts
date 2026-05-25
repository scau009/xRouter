import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { packageApi } from '../api/package';
import type { PackageListParams } from '../types/package';

export function usePackageList(params: PackageListParams) {
  return useQuery({
    queryKey: ['packages', params],
    queryFn: () => packageApi.list(params),
  });
}

export function usePackageDetail(id: string) {
  return useQuery({
    queryKey: ['package', id],
    queryFn: () => packageApi.detail(id),
    enabled: !!id,
  });
}

export function useImportPackages() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Parameters<typeof packageApi.import_>[0]) =>
      packageApi.import_(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['packages'] });
    },
  });
}
