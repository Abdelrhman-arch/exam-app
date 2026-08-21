import { Clock, FileQuestion } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Exam } from '@/shared/types/models'
import { formatDuration, resolveMediaUrl } from '@/shared/lib/utils'

export function ExamCard({ exam }: { exam: Exam }) {
  const image = resolveMediaUrl(exam.image)

  return (
    <article className="flex items-start gap-4 border-b border-line py-5">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-canvas">
        {image ? <img src={image} alt="" className="h-full w-full object-cover" /> : <FileQuestion className="text-primary" />}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold">{exam.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted">
          {exam.description ?? 'Practice this exam and track your score.'}{' '}
          <Link to={`/exams/${exam.id}/quiz`} className="font-medium text-primary">
            See More
          </Link>
        </p>
      </div>
      <div className="hidden shrink-0 text-right text-sm text-muted sm:block">
        <p className="flex items-center justify-end gap-1">
          <FileQuestion size={14} /> {exam.questionsCount} Questions
        </p>
        <p className="mt-1 flex items-center justify-end gap-1">
          <Clock size={14} /> {formatDuration(exam.duration)}
        </p>
        <Link to={`/exams/${exam.id}/quiz`} className="mt-2 inline-block text-sm font-semibold text-primary">
          START NOW
        </Link>
      </div>
    </article>
  )
}
