import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthLayout } from '@/app/layouts/AuthLayout'
import { AppLayout } from '@/app/layouts/AppLayout'
import { GuestRoute, ProtectedRoute } from '@/shared/components/RouteGuards'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { RegisterPage } from '@/features/auth/pages/RegisterPage'
import { ForgotPasswordPage } from '@/features/auth/pages/ForgotPasswordPage'
import { ResetPasswordPage } from '@/features/auth/pages/ResetPasswordPage'
import { DiplomasPage } from '@/features/diplomas/pages/DiplomasPage'
import { ExamsPage } from '@/features/exams/pages/ExamsPage'
import { QuizPage } from '@/features/questions/pages/QuizPage'
import { ResultsPage } from '@/features/submissions/pages/ResultsPage'
import { HistoryPage } from '@/features/submissions/pages/HistoryPage'
import { ProfilePage } from '@/features/profile/pages/ProfilePage'

export function AppRouter() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<DiplomasPage />} />
          <Route path="/diplomas/:diplomaId/exams" element={<ExamsPage />} />
          <Route path="/exams/:examId/quiz" element={<QuizPage />} />
          <Route path="/submissions/:submissionId" element={<ResultsPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
