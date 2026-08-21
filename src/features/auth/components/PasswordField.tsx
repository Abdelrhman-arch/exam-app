import { Eye, EyeOff } from 'lucide-react'
import { forwardRef, useState, type InputHTMLAttributes } from 'react'
import { Input } from '@/shared/components/ui/Input'

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

export const PasswordField = forwardRef<HTMLInputElement, Props>(function PasswordField(
  { label, error, ...props },
  ref,
) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="relative">
      <Input ref={ref} label={label} error={error} type={visible ? 'text' : 'password'} {...props} />
      <button
        type="button"
        className="absolute top-9 right-3 text-muted"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Hide password' : 'Show password'}
      >
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  )
})
