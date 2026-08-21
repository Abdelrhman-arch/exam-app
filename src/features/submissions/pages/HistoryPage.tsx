import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { submissionsApi } from '@/features/submissions/api/submissions-api'
import { queryKeys } from '@/shared/api/query-keys'
import { Spinner } from '@/shared/components/ui/Spinner'
import { ErrorMessage } from '@/shared/components/ErrorMessage'
import { PageHeader } from '@/shared/components/ui/PageHeader'
import { formatDate } from '@/shared/lib/utils'
import { routes } from '@/shared/constants/routes'

export function HistoryPage() {
  const query = useQuery({
    queryKey: queryKeys.submissions({ page: 1 }),
    queryFn: () => submissionsApi.list({ page: 1, search: undefined }),
  })
  const items = query.data?.data ?? []

  if (query.isLoading) return <Spinner />
  if (query.isError) return <ErrorMessage message="Could not load your submissions." />

  return (
    <section>
      <PageHeader title="Quiz history" backTo={routes.diplomas} />
      <div className="space-y-3 p-6">
        {items.length === 0 ? <p className="text-muted">You have not submitted any exams yet.</p> : null}
        {items.map((item) => (
          <Link
            key={item.id}
            to={`/submissions/${item.id}`}
            className="flex items-center justify-between border-b border-line py-4"
          >
            <div>
              <p className="font-semibold">{item.exam?.title ?? item.examTitle ?? 'Exam'}</p>
              <p className="text-sm text-muted">{formatDate(item.submittedAt)}</p>
            </div>
            <p className="text-xl font-semibold text-primary">{Math.round(item.score ?? 0)}%</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
