import type { User } from '@/shared/types/models'

export type AuthPayload = {
  user: User
  token: string
}

export type MessagePayload = {
  message?: string
  code?: string
  resetToken?: string
}
