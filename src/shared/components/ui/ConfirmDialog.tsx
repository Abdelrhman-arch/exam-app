import { TriangleAlert, X } from 'lucide-react'
import { Button } from '@/shared/components/ui/Button'

type Props = {
  open: boolean
  title: string
  description?: string
  confirmLabel: string
  onClose: () => void
  onConfirm: () => void
  loading?: boolean
}

export function ConfirmDialog({
  open,
  title,
  description = 'This action is permanent and cannot be undone.',
  confirmLabel,
  onClose,
  onConfirm,
  loading,
}: Props) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
      <div className="relative w-full max-w-md bg-white px-8 py-10 text-center shadow-xl">
        <button type="button" onClick={onClose} className="absolute top-4 right-4 text-muted" aria-label="Close">
          <X size={18} />
        </button>
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-danger text-danger">
          <TriangleAlert size={28} />
        </div>
        <p className="text-lg font-medium text-danger">{title}</p>
        <p className="mt-2 text-sm text-muted">{description}</p>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" disabled={loading} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
