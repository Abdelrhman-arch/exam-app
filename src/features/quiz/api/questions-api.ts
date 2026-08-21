import { api, unwrap } from '@/shared/api/client'
import type { Question } from '@/shared/types/models'

export const questionsApi = {
  byExam: (examId: string) =>
    api
      .get(`/api/questions/exam/${examId}`)
      .then((res) => unwrap<{ questions: Question[] }>(res.data)),
}
