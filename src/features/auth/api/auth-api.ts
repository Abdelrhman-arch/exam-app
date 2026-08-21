import { api, unwrap } from '@/shared/api/client'
import type { User } from '@/shared/types/models'
import type { AuthPayload, MessagePayload } from '@/features/auth/types'

function asAuth(data: unknown): AuthPayload {
  const unwrapped = unwrap<AuthPayload | { user?: User; token?: string }>(data)
  if (unwrapped.user && unwrapped.token) {
    return { user: unwrapped.user, token: unwrapped.token }
  }
  throw new Error('Unexpected authentication response')
}

export const authApi = {
  sendEmailVerification: (email: string) =>
    api.post('/api/auth/send-email-verification', { email }).then((res) => unwrap<MessagePayload>(res.data)),

  confirmEmailVerification: (email: string, code: string) =>
    api
      .post('/api/auth/confirm-email-verification', { email, code })
      .then((res) => unwrap<MessagePayload>(res.data)),

  register: (body: {
    username: string
    email: string
    password: string
    confirmPassword: string
    firstName: string
    lastName: string
    phone?: string
  }) => api.post('/api/auth/register', body).then((res) => asAuth(res.data)),

  login: (username: string, password: string) =>
    api.post('/api/auth/login', { username, password }).then((res) => asAuth(res.data)),

  forgotPassword: (email: string, redirectUrl?: string) =>
    api
      .post('/api/auth/forgot-password', { email, redirectUrl })
      .then((res) => unwrap<MessagePayload>(res.data)),

  resetPassword: (token: string, newPassword: string, confirmPassword: string) =>
    api
      .post('/api/auth/reset-password', { token, newPassword, confirmPassword })
      .then((res) => unwrap<MessagePayload>(res.data)),

  profile: () => api.get('/api/users/profile').then((res) => unwrap<{ user: User } | User>(res.data)),
}
