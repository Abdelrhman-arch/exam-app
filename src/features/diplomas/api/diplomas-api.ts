import { api, unwrap } from '@/shared/api/client'
import type { PaginatedPayload } from '@/shared/types/api'
import type { Diploma } from '@/shared/types/models'

export const diplomasApi = {
  list: (params: { page?: number; limit?: number; search?: string }) =>
    api.get('/api/diplomas', { params }).then((res) => unwrap<PaginatedPayload<Diploma>>(res.data)),

  get: (id: string) =>
    api.get(`/api/diplomas/${id}`).then((res) => unwrap<{ diploma: Diploma } | Diploma>(res.data)),
}
