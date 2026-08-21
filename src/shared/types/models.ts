export type UserRole = 'ADMIN' | 'SUPER_ADMIN' | 'USER'

export type User = {
  id: string
  username: string
  email?: string | null
  phone?: string | null
  firstName: string
  lastName: string
  profilePhoto?: string | null
  emailVerified: boolean
  phoneVerified?: boolean
  role: UserRole
  createdAt: string
  updatedAt?: string
}

export type Diploma = {
  id: string
  title: string
  description?: string | null
  image?: string | null
  immutable?: boolean
  createdAt: string
  updatedAt: string
}

export type Exam = {
  id: string
  title: string
  description?: string | null
  image?: string | null
  duration: number
  questionsCount: number
  diplomaId: string
  diploma?: { id: string; title: string } | null
  immutable?: boolean
  createdAt: string
  updatedAt: string
}

export type Answer = {
  id: string
  text: string
  isCorrect?: boolean
}

export type Question = {
  id: string
  text: string
  examId: string
  immutable?: boolean
  answers: Answer[]
  exam?: { id: string; title: string } | null
}

export type ExamSubmission = {
  id: string
  userId: string
  examId: string
  examTitle?: string | null
  exam?: { id: string; title: string; duration: number } | null
  score?: number | null
  totalQuestions: number
  correctAnswers: number
  wrongAnswers: number
  startedAt: string
  submittedAt: string
  createdAt?: string
  updatedAt?: string
}

export type SubmissionAnalytics = {
  questionId: string
  questionText: string
  selectedAnswer: { id?: string; text?: string } | null
  isCorrect: boolean
  correctAnswer: { id?: string; text?: string } | null
}
