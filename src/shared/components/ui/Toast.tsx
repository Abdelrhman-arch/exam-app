import { CircleCheck } from 'lucide-react'

export function Toast({ message }: { message?: string }) {
  if (!message) return null
  return (
    <div className="fixed right-8 bottom-8 z-50 flex items-center gap-2 rounded-sm bg-[#111827] px-4 py-3 text-sm text-white shadow-lg">
      <CircleCheck size={16} className="text-success" />
      {message}
    </div>
  )
}
