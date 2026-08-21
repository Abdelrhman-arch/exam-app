import { Link } from 'react-router-dom'
import type { Diploma } from '@/shared/types/models'
import { resolveMediaUrl } from '@/shared/lib/utils'

export function DiplomaCard({ diploma }: { diploma: Diploma }) {
  const image = resolveMediaUrl(diploma.image)

  return (
    <Link to={`/diplomas/${diploma.id}/exams`} className="group relative block aspect-[4/3] overflow-hidden">
      {image ? (
        <img src={image} alt="" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
      ) : (
        <div className="h-full w-full bg-linear-to-br from-primary to-navy" />
      )}
      <div className="absolute inset-0 bg-linear-to-t from-[#123a9a]/90 via-[#155dfc]/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        <h3 className="text-lg font-semibold">{diploma.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-white/85">
          {diploma.description ?? 'Become a professional in this diploma.'}
        </p>
      </div>
    </Link>
  )
}
