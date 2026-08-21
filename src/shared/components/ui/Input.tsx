import { cn } from '@/shared/lib/utils'
import { forwardRef, type InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, Props>(function Input(
  { className, label, error, id, ...props },
  ref,
) {
  return (
    <label className="block space-y-1.5">
      {label ? <span className="text-sm font-medium text-ink">{label}</span> : null}
      <input
        id={id}
        ref={ref}
        className={cn(
          'h-11 w-full rounded-md border bg-white px-3 text-sm outline-none transition placeholder:text-muted/70',
          error ? 'border-danger' : 'border-line focus:border-primary',
          className,
        )}
        {...props}
      />
      {error ? <span className="text-xs text-danger">{error}</span> : null}
    </label>
  )
})
