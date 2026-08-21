export const TOKEN_KEY = 'exam-app-token'
export const USER_KEY = 'exam-app-user'

export const routes = {
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  diplomas: '/',
  exams: '/diplomas/:diplomaId/exams',
  quiz: '/exams/:examId/quiz',
  results: '/submissions/:submissionId',
  history: '/history',
  profile: '/profile',
} as const
