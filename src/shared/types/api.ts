export type ApiErrorBody = {
  status?: boolean
  code?: number
  message?: string
  errors?: Array<{
    path: string
    message?: string
    messages?: string[]
  }>
}

export type PaginationMetadata = {
  page: number
  limit: number
  total: number
  totalPages: number
}

export type PaginatedPayload<T> = {
  data: T[]
  metadata: PaginationMetadata
}

export type SuccessEnvelope<T> = {
  status: boolean
  code: number
  message?: string
  payload?: T
}
