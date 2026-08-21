import axios, { AxiosError } from 'axios'
import type { ApiErrorBody, SuccessEnvelope } from '@/shared/types/api'
import { TOKEN_KEY } from '@/shared/constants/routes'

export class ApiError extends Error {
  code?: number
  fieldErrors: Record<string, string>

  constructor(message: string, code?: number, fieldErrors: Record<string, string> = {}) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.fieldErrors = fieldErrors
  }
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type']
  }
  return config
})

function fieldErrorsFrom(body?: ApiErrorBody) {
  const map: Record<string, string> = {}
  for (const item of body?.errors ?? []) {
    map[item.path] = item.message ?? item.messages?.[0] ?? 'Invalid value'
  }
  return map
}

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorBody>) => {
    const body = error.response?.data
    throw new ApiError(
      body?.message ?? error.message ?? 'Request failed',
      body?.code ?? error.response?.status,
      fieldErrorsFrom(body),
    )
  },
)

export function unwrap<T>(data: unknown): T {
  if (data && typeof data === 'object' && 'payload' in data) {
    const envelope = data as SuccessEnvelope<T>
    if (envelope.payload !== undefined) return envelope.payload
  }
  return data as T
}
