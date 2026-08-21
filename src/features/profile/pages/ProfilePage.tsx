import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { KeyRound, UserRound } from 'lucide-react'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { profileApi } from '@/features/profile/api/profile-api'
import { authApi } from '@/features/auth/api/auth-api'
import { Button } from '@/shared/components/ui/Button'
import { Input } from '@/shared/components/ui/Input'
import { ErrorMessage } from '@/shared/components/ErrorMessage'
import { PasswordField } from '@/features/auth/components/PasswordField'
import { PageHeader } from '@/shared/components/ui/PageHeader'
import { Modal } from '@/shared/components/ui/Modal'
import { ConfirmDialog } from '@/shared/components/ui/ConfirmDialog'
import { Toast } from '@/shared/components/ui/Toast'
import { OtpInput } from '@/shared/components/ui/OtpInput'
import { ApiError } from '@/shared/api/client'
import { routes } from '@/shared/constants/routes'
import { cn } from '@/shared/lib/utils'
import { emailSchema } from '@/features/auth/schemas'

const profileSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  username: z.string().min(3),
  phone: z.string().optional(),
})

const passwordSchema = z
  .object({
    currentPassword: z.string().min(6),
    newPassword: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

type Tab = 'profile' | 'password'

export function ProfilePage() {
  const { user, refreshProfile, logout } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>('profile')
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [emailOpen, setEmailOpen] = useState(false)
  const [emailStep, setEmailStep] = useState<'form' | 'otp'>('form')
  const [newEmail, setNewEmail] = useState('')
  const [otp, setOtp] = useState('')

  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => setToast(''), 3500)
    return () => window.clearTimeout(id)
  }, [toast])

  const profileForm = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    values: {
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      username: user?.username ?? '',
      phone: user?.phone ?? '',
    },
  })

  const passwordForm = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema),
  })
  const emailForm = useForm<z.infer<typeof emailSchema>>({ resolver: zodResolver(emailSchema) })

  async function saveProfile(values: z.infer<typeof profileSchema>) {
    setError('')
    try {
      await profileApi.update({ firstName: values.firstName, lastName: values.lastName, phone: values.phone })
      await refreshProfile()
      setToast('Your changes have been saved.')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong')
    }
  }

  async function savePassword(values: z.infer<typeof passwordSchema>) {
    setError('')
    try {
      await profileApi.changePassword(values)
      setToast('Your password has been updated.')
      passwordForm.reset()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong')
    }
  }

  async function sendEmailCode(values: z.infer<typeof emailSchema>) {
    setError('')
    try {
      await authApi.sendEmailVerification(values.email)
      setNewEmail(values.email)
      setEmailStep('otp')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong')
    }
  }

  async function verifyEmail() {
    setError('')
    try {
      await authApi.confirmEmailVerification(newEmail, otp)
      await profileApi.update({ email: newEmail })
      await refreshProfile()
      setEmailOpen(false)
      setToast('Your email has been updated.')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong')
    }
  }

  async function removeAccount() {
    try {
      await profileApi.deleteAccount()
      logout()
      navigate(routes.login)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong')
    }
  }

  return (
    <section className="relative min-h-full">
      <div className="px-6 pt-4 text-sm text-muted">
        Account {tab === 'password' ? '/ Change Password' : ''}
      </div>
      <div className="px-6 pt-3">
        <PageHeader title="Account Settings" icon={<UserRound size={22} />} backTo={routes.diplomas} />
      </div>
      <div className="grid min-h-[560px] grid-cols-[220px_1fr]">
        <aside className="border-r border-line px-4 py-6">
          <button
            type="button"
            onClick={() => {
              setTab('profile')
              setError('')
            }}
            className={cn(
              'mb-1 flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm',
              tab === 'profile' ? 'bg-canvas font-medium' : 'text-muted',
            )}
          >
            <UserRound size={16} /> Profile
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('password')
              setError('')
            }}
            className={cn(
              'flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm',
              tab === 'password' ? 'bg-canvas font-medium' : 'text-muted',
            )}
          >
            <KeyRound size={16} /> Change Password
          </button>
          <Link
            to={routes.login}
            onClick={() => logout()}
            className="mt-8 flex items-center justify-center gap-2 rounded-md bg-danger-soft px-3 py-2 text-sm text-danger"
          >
            Logout
          </Link>
        </aside>

        <div className="px-8 py-6">
          {tab === 'profile' ? (
            <form className="max-w-xl space-y-4" onSubmit={profileForm.handleSubmit(saveProfile)}>
              <div className="grid grid-cols-2 gap-3">
                <Input label="First name" error={profileForm.formState.errors.firstName?.message} {...profileForm.register('firstName')} />
                <Input label="Last name" error={profileForm.formState.errors.lastName?.message} {...profileForm.register('lastName')} />
              </div>
              <Input label="Username" error={profileForm.formState.errors.username?.message} {...profileForm.register('username')} />
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-sm font-medium">Email</span>
                  <button type="button" className="text-sm text-primary" onClick={() => setEmailOpen(true)}>
                    Change
                  </button>
                </div>
                <input
                  readOnly
                  value={user?.email ?? ''}
                  className="h-11 w-full rounded-md border border-line bg-canvas px-3 text-sm text-muted"
                />
              </div>
              <Input label="Phone" error={profileForm.formState.errors.phone?.message} {...profileForm.register('phone')} />
              <ErrorMessage message={error} />
              <div className="grid grid-cols-2 gap-3 pt-4">
                <Button type="button" variant="danger" className="bg-danger-soft text-danger hover:opacity-90" onClick={() => setDeleteOpen(true)}>
                  Delete My Account
                </Button>
                <Button type="submit" disabled={profileForm.formState.isSubmitting}>
                  Save Changes
                </Button>
              </div>
            </form>
          ) : (
            <form className="max-w-xl space-y-4" onSubmit={passwordForm.handleSubmit(savePassword)}>
              <PasswordField
                label="Current Password"
                error={passwordForm.formState.errors.currentPassword?.message}
                {...passwordForm.register('currentPassword')}
              />
              <PasswordField
                label="New Password"
                error={passwordForm.formState.errors.newPassword?.message}
                {...passwordForm.register('newPassword')}
              />
              <PasswordField
                label="Confirm New Password"
                error={passwordForm.formState.errors.confirmPassword?.message}
                {...passwordForm.register('confirmPassword')}
              />
              <ErrorMessage message={error} />
              <Button type="submit" disabled={passwordForm.formState.isSubmitting}>
                Update Password
              </Button>
            </form>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={deleteOpen}
        title="Are you sure you want to delete your account?"
        confirmLabel="Yes, delete"
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => void removeAccount()}
      />

      <Modal
        open={emailOpen}
        title="Change Email"
        onClose={() => {
          setEmailOpen(false)
          setEmailStep('form')
          setOtp('')
        }}
      >
        {emailStep === 'form' ? (
          <form className="mt-4 space-y-4" onSubmit={emailForm.handleSubmit(sendEmailCode)}>
            <p className="font-medium text-primary">Enter your new email</p>
            <Input label="Email" {...emailForm.register('email')} error={emailForm.formState.errors.email?.message} />
            <Button type="submit">Next</Button>
          </form>
        ) : (
          <form
            className="mt-4 space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              void verifyEmail()
            }}
          >
            <p className="font-medium text-primary">Verify OTP</p>
            <p className="text-sm text-muted">Please enter the 6-digits code we have sent to: {newEmail}.</p>
            <OtpInput value={otp} onChange={setOtp} />
            <Button type="submit">Verify Code</Button>
          </form>
        )}
      </Modal>
      <Toast message={toast} />
    </section>
  )
}
