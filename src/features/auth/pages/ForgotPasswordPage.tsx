import { zodResolver } from '@hookform/resolvers/zod'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { emailSchema } from '@/features/auth/schemas'
import { authApi } from '@/features/auth/api/auth-api'
import { AuthSwitch } from '@/features/auth/components/AuthSwitch'
import { Button } from '@/shared/components/ui/Button'
import { Input } from '@/shared/components/ui/Input'
import { ErrorMessage } from '@/shared/components/ErrorMessage'
import { routes } from '@/shared/constants/routes'
import { ApiError } from '@/shared/api/client'
import type { z } from 'zod'

export function ForgotPasswordPage() {
  const [serverError, setServerError] = useState('')
  const [email, setEmail] = useState('')
  const form = useForm<z.infer<typeof emailSchema>>({ resolver: zodResolver(emailSchema) })

  async function onSubmit(values: z.infer<typeof emailSchema>) {
    setServerError('')
    try {
      const redirectUrl = `${window.location.origin}${routes.resetPassword}`
      await authApi.forgotPassword(values.email, redirectUrl)
      setEmail(values.email)
    } catch (error) {
      setServerError(error instanceof ApiError ? error.message : 'Something went wrong')
    }
  }

  if (email) {
    return (
      <div className="mx-auto w-full max-w-md">
        <Link to={routes.forgotPassword} onClick={() => setEmail('')} className="mb-8 inline-flex h-9 w-9 items-center justify-center rounded-md border border-line">
          <ChevronLeft size={18} />
        </Link>
        <h2 className="text-3xl font-semibold">Password Reset Sent</h2>
        <p className="mt-4 text-sm leading-6 text-muted">
          We have sent a password reset link to:
          <br />
          <span className="font-medium text-ink">{email}</span>
        </p>
        <p className="mt-4 text-sm leading-6 text-muted">
          Please check your inbox and follow the instructions to reset your password.
        </p>
        <p className="mt-4 text-sm leading-6 text-muted">
          If you don’t see the email within a few minutes, check your spam or junk folder.
        </p>
        <AuthSwitch question="Don't have an account?" action="Create yours" to={routes.register} />
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <h2 className="text-3xl font-semibold">Forgot Password</h2>
      <p className="mt-2 text-sm text-muted">Don’t worry, we will help you recover your account.</p>
      <form className="mt-8 space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
        <ErrorMessage message={serverError} />
        <Input label="Email" placeholder="user@example.com" error={form.formState.errors.email?.message} {...form.register('email')} />
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Sending...' : (
            <>
              Next <ChevronRight size={16} className="ml-1" />
            </>
          )}
        </Button>
      </form>
      <AuthSwitch question="Don't have an account?" action="Create yours" to={routes.register} />
    </div>
  )
}
