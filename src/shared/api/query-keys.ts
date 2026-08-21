export const queryKeys = {
  profile: ['profile'] as const,
  diplomas: (params: object) => ['diplomas', params] as const,
  diploma: (id: string) => ['diploma', id] as const,
  exams: (params: object) => ['exams', params] as const,
  exam: (id: string) => ['exam', id] as const,
  questions: (examId: string) => ['questions', examId] as const,
  submissions: (params: object) => ['submissions', params] as const,
  submission: (id: string) => ['submission', id] as const,
}
