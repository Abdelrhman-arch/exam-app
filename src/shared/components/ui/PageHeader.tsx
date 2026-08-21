import { ChevronLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'

type Props = {
  title: string
  icon?: ReactNode
  backTo?: string
}

export function PageHeader({ title, icon, backTo }: Props) {
  const navigate = useNavigate()

  return (
    <div className="mb-0 flex items-stretch bg-primary text-white">
      {backTo ? (
        <button
          type="button"
          onClick={() => navigate(backTo)}
          className="flex w-12 items-center justify-center border-r border-white/20"
          aria-label="Back"
        >
          <ChevronLeft size={22} />
        </button>
      ) : null}
      <div className="flex flex-1 items-center gap-3 px-5 py-4 text-xl font-semibold">
        {icon}
        {title}
      </div>
    </div>
  )
}
