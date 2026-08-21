import { useQuery } from '@tanstack/react-query'
import { FileText } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { examsApi } from '@/features/exams/api/exams-api'
import { ExamCard } from '@/features/exams/components/ExamCard'
import { diplomasApi } from '@/features/diplomas/api/diplomas-api'
import { queryKeys } from '@/shared/api/query-keys'
import { Spinner } from '@/shared/components/ui/Spinner'
import { ErrorMessage } from '@/shared/components/ErrorMessage'
import { PageHeader } from '@/shared/components/ui/PageHeader'
import { routes } from '@/shared/constants/routes'
import type { Diploma } from '@/shared/types/models'

export function ExamsPage() {
  const { diplomaId = '' } = useParams()
  const diplomaQuery = useQuery({
    queryKey: queryKeys.diploma(diplomaId),
    queryFn: () => diplomasApi.get(diplomaId),
    enabled: Boolean(diplomaId),
  })
  const examsQuery = useQuery({
    queryKey: queryKeys.exams({ diplomaId, page: 1 }),
    queryFn: () => examsApi.list({ diplomaId, page: 1, limit: 50 }),
    enabled: Boolean(diplomaId),
  })

  const diploma = diplomaQuery.data
    ? 'diploma' in diplomaQuery.data
      ? diplomaQuery.data.diploma
      : (diplomaQuery.data as Diploma)
    : null
  const exams = examsQuery.data?.data ?? []

  if (examsQuery.isLoading || diplomaQuery.isLoading) return <Spinner />
  if (examsQuery.isError) return <ErrorMessage message="Could not load exams." />

  return (
    <section>
      <div className="px-6 pt-4 text-sm text-muted">
        Diplomas / {diploma?.title ?? 'Exams'}
      </div>
      <div className="px-6 pt-3">
        <PageHeader title={`${diploma?.title ?? ''} Exams`} icon={<FileText size={22} />} backTo={routes.diplomas} />
      </div>
      <div className="px-6">
        {exams.length === 0 ? <p className="py-8 text-muted">No exams in this diploma yet.</p> : null}
        {exams.map((exam) => (
          <ExamCard key={exam.id} exam={exam} />
        ))}
        {exams.length > 0 ? <p className="py-6 text-center text-sm text-muted">End of list</p> : null}
      </div>
    </section>
  )
}
