import { api, unwrap } from '@/shared/api/client'
import type { PaginatedPayload } from '@/shared/types/api'
import type { ExamSubmission, SubmissionAnalytics } from '@/shared/types/models'

export type SubmitResult = {
  submission: ExamSubmission
  analytics: SubmissionAnalytics[]
}

export const submissionsApi = {
  submit: (body: {
    examId: string
    answers: Array<{ questionId: string; answerId: string }>
    startedAt?: string
  }) => api.post('/api/submissions', body).then((res) => unwrap<SubmitResult>(res.data)),

  list: (params: { page?: number; search?: string }) =>
    api
      .get('/api/submissions', { params })
      .then((res) => unwrap<PaginatedPayload<ExamSubmission>>(res.data)),

  get: (id: string) => api.get(`/api/submissions/${id}`).then((res) => unwrap<SubmitResult>(res.data)),
}
