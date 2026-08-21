import { zodResolver } from '@hookform/resolvers/zod'
import { ChevronRight } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { emailSchema, otpSchema, registerDetailsSchema, registerPasswordSchema } from '@/features/auth/schemas'
import { authApi } from '@/features/auth/api/auth-api'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { PasswordField } from '@/features/auth/components/PasswordField'
import { AuthSwitch } from '@/features/auth/components/AuthSwitch'
import { Button } from '@/shared/components/ui/Button'
import { Input } from '@/shared/components/ui/Input'
import { OtpInput } from '@/shared/components/ui/OtpInput'
import { AuthStepper } from '@/shared/components/ui/AuthStepper'
import { ErrorMessage } from '@/shared/components/ErrorMessage'
import { routes } from '@/shared/constants/routes'
import { ApiError } from '@/shared/api/client'
import type { z } from 'zod'

type Step = 'email' | 'otp' | 'details' | 'password'

export function RegisterPage() {
  const navigate = useNavigate()
  const { setSession } = useAuth()
  const [step, setStep] = useState<Step>('email')
  const [email, setEmail] = useState('')
  const [details, setDetails] = useState<z.infer<typeof registerDetailsSchema> | null>(null)
  const [serverError, setServerError] = useState('')
  const [otp, setOtp] = useState('')
  const [seconds, setSeconds] = useState(60)

  const emailForm = useForm<z.infer<typeof emailSchema>>({ resolver: zodResolver(emailSchema) })
  const otpForm = useForm<z.infer<typeof otpSchema>>({ resolver: zodResolver(otpSchema) })
  const detailsForm = useForm<z.infer<typeof registerDetailsSchema>>({ resolver: zodResolver(registerDetailsSchema) })
  const passwordForm = useForm<z.infer<typeof registerPasswordSchema>>({
    resolver: zodResolver(registerPasswordSchema),
  })

  useEffect(() => {
    if (step !== 'otp' || seconds <= 0) return
    const id = window.setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => window.clearTimeout(id)
  }, [seconds, step])

  async function sendCode(values: z.infer<typeof emailSchema>) {
    setServerError('')
    try {
      await authApi.sendEmailVerification(values.email)
      setEmail(values.email)
      setStep('otp')
      setSeconds(60)
    } catch (error) {
      setServerError(error instanceof ApiError ? error.message : 'Something went wrong')
    }
  }

  async function confirmCode() {
    setServerError('')
    const parsed = otpSchema.safeParse({ code: otp })
    if (!parsed.success) {
      otpForm.setError('code', { message: parsed.error.issues[0]?.message })
      return
    }
    try {
      await authApi.confirmEmailVerification(email, otp)
      setStep('details')
    } catch (error) {
      setServerError(error instanceof ApiError ? error.message : 'Something went wrong')
    }
  }

  function saveDetails(values: z.infer<typeof registerDetailsSchema>) {
    setDetails(values)
    setStep('password')
  }

  async function createAccount(values: z.infer<typeof registerPasswordSchema>) {
    if (!details) return
    setServerError('')
    try {
      const result = await authApi.register({ ...details, ...values, email })
      setSession(result.user, result.token)
      navigate(routes.diplomas, { replace: true })
    } catch (error) {
      setServerError(error instanceof ApiError ? error.message : 'Something went wrong')
    }
  }

  const stepIndex = { email: 0, otp: 1, details: 2, password: 3 }[step]

  return (
    <div className="mx-auto w-full max-w-md">
      {step !== 'email' ? <AuthStepper current={stepIndex} /> : null}
      <h2 className="text-3xl font-semibold">Create Account</h2>
      {step === 'otp' ? (
        <>
          <p className="mt-2 font-medium text-primary">Verify OTP</p>
          <p className="mt-1 text-sm text-muted">
            Please enter the 6-digits code we have sent to:
            <br />
            {email}.{' '}
            <button type="button" className="font-medium text-primary" onClick={() => setStep('email')}>
              Edit
            </button>
          </p>
        </>
      ) : null}
      {step === 'details' ? <p className="mt-2 font-medium text-primary">Tell us more about you</p> : null}
      {step === 'password' ? <p className="mt-2 font-medium text-primary">Create a strong password</p> : null}

      {step === 'email' ? (
        <form className="mt-8 space-y-4" onSubmit={emailForm.handleSubmit(sendCode)}>
          <ErrorMessage message={serverError} />
          <Input label="Email" placeholder="user@example.com" error={emailForm.formState.errors.email?.message} {...emailForm.register('email')} />
          <Button type="submit" disabled={emailForm.formState.isSubmitting}>
            Next <ChevronRight size={16} className="ml-1" />
          </Button>
        </form>
      ) : null}

      {step === 'otp' ? (
        <form
          className="mt-8 space-y-5"
          onSubmit={(e) => {
            e.preventDefault()
            void confirmCode()
          }}
        >
          <ErrorMessage message={serverError} />
          <OtpInput value={otp} onChange={setOtp} error={Boolean(otpForm.formState.errors.code)} />
          <p className="text-center text-sm text-muted">
            You can request another code in: {String(seconds).padStart(2, '0')}s
          </p>
          <Button type="submit">Verify Code</Button>
        </form>
      ) : null}

      {step === 'details' ? (
        <form className="mt-8 space-y-4" onSubmit={detailsForm.handleSubmit(saveDetails)}>
          <ErrorMessage message={serverError} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="First name*" error={detailsForm.formState.errors.firstName?.message} {...detailsForm.register('firstName')} />
            <Input label="Last name*" error={detailsForm.formState.errors.lastName?.message} {...detailsForm.register('lastName')} />
          </div>
          <Input label="Username*" error={detailsForm.formState.errors.username?.message} {...detailsForm.register('username')} />
          <Input label="Phone" placeholder="(+20) 1012345678" error={detailsForm.formState.errors.phone?.message} {...detailsForm.register('phone')} />
          <Button type="submit">
            Next <ChevronRight size={16} className="ml-1" />
          </Button>
        </form>
      ) : null}

      {step === 'password' ? (
        <form className="mt-8 space-y-4" onSubmit={passwordForm.handleSubmit(createAccount)}>
          <ErrorMessage message={serverError} />
          <PasswordField label="Password*" error={passwordForm.formState.errors.password?.message} {...passwordForm.register('password')} />
          <PasswordField
            label="Confirm Password*"
            error={passwordForm.formState.errors.confirmPassword?.message}
            {...passwordForm.register('confirmPassword')}
          />
          <Button type="submit" disabled={passwordForm.formState.isSubmitting}>
            {passwordForm.formState.isSubmitting ? 'Creating...' : 'Create Account'}
          </Button>
        </form>
      ) : null}

      {step === 'email' || step === 'otp' ? (
        <AuthSwitch question="Already have an account?" action="Login" to={routes.login} />
      ) : (
        <p className="mt-6 text-center text-sm">
          <Link to={routes.login} className="font-medium text-primary">
            Login
          </Link>
        </p>
      )}
    </div>
  )
}
