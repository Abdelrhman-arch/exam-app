import { useRef, type KeyboardEvent, type ClipboardEvent } from 'react'
import { cn } from '@/shared/lib/utils'

type Props = {
  value: string
  onChange: (value: string) => void
  length?: number
  error?: boolean
}

export function OtpInput({ value, onChange, length = 6, error }: Props) {
  const digits = value.padEnd(length, ' ').slice(0, length).split('')
  const refs = useRef<Array<HTMLInputElement | null>>([])

  function setAt(index: number, char: string) {
    const next = digits.map((d, i) => (i === index ? char : d === ' ' ? '' : d))
    onChange(next.join('').replaceAll(' ', '').slice(0, length))
  }

  function handleChange(index: number, raw: string) {
    const char = raw.replace(/\D/g, '').slice(-1)
    if (!char) {
      setAt(index, '')
      return
    }
    setAt(index, char)
    refs.current[index + 1]?.focus()
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Backspace' && !digits[index].trim()) {
      refs.current[index - 1]?.focus()
    }
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault()
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
    onChange(pasted)
    refs.current[Math.min(pasted.length, length - 1)]?.focus()
  }

  return (
    <div className="flex justify-center gap-2">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            refs.current[index] = el
          }}
          inputMode="numeric"
          maxLength={1}
          value={digit.trim()}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          className={cn(
            'h-12 w-12 rounded-md border text-center text-lg font-semibold outline-none',
            error ? 'border-danger text-danger' : 'border-line focus:border-primary',
          )}
        />
      ))}
    </div>
  )
}
