import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import { resetPasswordSchema } from '@/features/auth/schemas'
import { authApi } from '@/features/auth/api/auth-api'
import { PasswordField } from '@/features/auth/components/PasswordField'
import { AuthSwitch } from '@/features/auth/components/AuthSwitch'
import { Button } from '@/shared/components/ui/Button'
import { ErrorMessage } from '@/shared/components/ErrorMessage'
import { routes } from '@/shared/constants/routes'
import { ApiError } from '@/shared/api/client'
import type { z } from 'zod'

export function ResetPasswordPage() {
  const [params] = useSearchParams()
  const token = params.get('token') ?? ''
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')
  const form = useForm<z.infer<typeof resetPasswordSchema>>({ resolver: zodResolver(resetPasswordSchema) })

  async function onSubmit(values: z.infer<typeof resetPasswordSchema>) {
    setServerError('')
    if (!token) {
      setServerError('Reset token is missing. Use the link from your email.')
      return
    }
    try {
      await authApi.resetPassword(token, values.newPassword, values.confirmPassword)
      navigate(routes.login, { replace: true })
    } catch (error) {
      setServerError(error instanceof ApiError ? error.message : 'Something went wrong')
    }
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <h2 className="text-3xl font-semibold">Create a New Password</h2>
      <p className="mt-2 text-sm text-muted">Create a new strong password for your account.</p>
      <form className="mt-8 space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
        <PasswordField label="New Password" error={form.formState.errors.newPassword?.message} {...form.register('newPassword')} />
        <PasswordField
          label="Confirm New Password"
          error={form.formState.errors.confirmPassword?.message}
          {...form.register('confirmPassword')}
        />
        <ErrorMessage message={serverError} />
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Saving...' : 'Reset Password'}
        </Button>
      </form>
      <AuthSwitch question="Don't have an account?" action="Create yours" to={routes.register} />
    </div>
  )
}
