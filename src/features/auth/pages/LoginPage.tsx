import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { loginSchema } from '@/features/auth/schemas'
import { authApi } from '@/features/auth/api/auth-api'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { PasswordField } from '@/features/auth/components/PasswordField'
import { AuthSwitch } from '@/features/auth/components/AuthSwitch'
import { Button } from '@/shared/components/ui/Button'
import { Input } from '@/shared/components/ui/Input'
import { ErrorMessage } from '@/shared/components/ErrorMessage'
import { routes } from '@/shared/constants/routes'
import { ApiError } from '@/shared/api/client'
import type { z } from 'zod'

type FormValues = z.infer<typeof loginSchema>

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { setSession } = useAuth()
  const [serverError, setServerError] = useState('')
  const form = useForm<FormValues>({ resolver: zodResolver(loginSchema) })

  async function onSubmit(values: FormValues) {
    setServerError('')
    try {
      const result = await authApi.login(values.username, values.password)
      setSession(result.user, result.token)
      const from = (location.state as { from?: string } | null)?.from
      navigate(from ?? routes.diplomas, { replace: true })
    } catch (error) {
      setServerError(error instanceof ApiError ? error.message : 'Something went wrong')
    }
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <h2 className="text-3xl font-semibold">Login</h2>
      <form className="mt-8 space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
        <Input
          label="Username"
          placeholder="user123"
          error={form.formState.errors.username?.message}
          {...form.register('username')}
        />
        <PasswordField
          label="Password"
          error={form.formState.errors.password?.message}
          {...form.register('password')}
        />
        <div className="flex justify-end">
          <Link to={routes.forgotPassword} className="text-sm text-primary">
            Forgot your password?
          </Link>
        </div>
        <ErrorMessage message={serverError} />
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Signing in...' : 'Login'}
        </Button>
      </form>
      <AuthSwitch question="Don't have an account?" action="Create yours" to={routes.register} />
    </div>
  )
}
