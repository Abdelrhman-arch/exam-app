import { api, unwrap } from '@/shared/api/client'
import type { User } from '@/shared/types/models'

export const profileApi = {
  update: (body: { firstName?: string; lastName?: string; phone?: string; profilePhoto?: string; email?: string }) =>
    api.patch('/api/users/profile', body).then((res) => unwrap<{ user: User }>(res.data)),

  changePassword: (body: { currentPassword: string; newPassword: string; confirmPassword: string }) =>
    api.post('/api/users/change-password', body).then((res) => unwrap<{ message?: string }>(res.data)),

  deleteAccount: () => api.delete('/api/users/account').then((res) => unwrap<{ message?: string }>(res.data)),
}
