import { useQuery } from '@tanstack/react-query'
import { diplomasApi } from '@/features/diplomas/api/diplomas-api'
import { queryKeys } from '@/shared/api/query-keys'

export function useDiplomas(params: { page: number; search: string }) {
  return useQuery({
    queryKey: queryKeys.diplomas(params),
    queryFn: () => diplomasApi.list({ page: params.page, limit: 12, search: params.search || undefined }),
  })
}
