import { X } from 'lucide-react'
import type { ReactNode } from 'react'

type Props = {
  open: boolean
  title?: string
  onClose: () => void
  children: ReactNode
  wide?: boolean
}

export function Modal({ open, title, onClose, children, wide }: Props) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
      <div className={`relative w-full bg-white p-8 shadow-xl ${wide ? 'max-w-lg' : 'max-w-md'}`}>
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-muted hover:text-ink"
          aria-label="Close"
        >
          <X size={18} />
        </button>
        {title ? <h2 className="text-2xl font-semibold">{title}</h2> : null}
        {children}
      </div>
    </div>
  )
}
