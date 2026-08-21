import { TriangleAlert } from 'lucide-react'

export function ErrorMessage({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p className="flex items-center justify-center gap-2 rounded-md border border-danger/30 bg-danger-soft px-4 py-3 text-center text-sm text-danger">
      <TriangleAlert size={16} />
      {message}
    </p>
  )
}
