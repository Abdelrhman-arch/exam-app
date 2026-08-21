import { api, unwrap } from '@/shared/api/client'
import type { PaginatedPayload } from '@/shared/types/api'
import type { Exam } from '@/shared/types/models'

export const examsApi = {
  list: (params: { page?: number; limit?: number; search?: string; diplomaId?: string }) =>
    api.get('/api/exams', { params }).then((res) => unwrap<PaginatedPayload<Exam>>(res.data)),

  get: (id: string) => api.get(`/api/exams/${id}`).then((res) => unwrap<{ exam: Exam } | Exam>(res.data)),
}

export function asExam(value: { exam: Exam } | Exam) {
  return 'exam' in value ? value.exam : value
}
