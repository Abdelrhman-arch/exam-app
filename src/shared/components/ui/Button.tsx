import { cn } from '@/shared/lib/utils'
import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'ghost' | 'outline' | 'danger' | 'muted'

const styles: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-light disabled:opacity-50',
  ghost: 'bg-transparent text-muted hover:text-ink',
  outline: 'border border-line bg-white text-ink hover:border-primary hover:text-primary',
  danger: 'bg-danger text-white hover:opacity-90',
  muted: 'bg-[#eceff3] text-[#9aa3af] hover:bg-[#e5e7eb]',
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
}

export function Button({ className, variant = 'primary', type = 'button', ...props }: Props) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex h-11 w-full items-center justify-center rounded-md px-5 text-sm font-medium transition',
        styles[variant],
        className,
      )}
      {...props}
    />
  )
}
