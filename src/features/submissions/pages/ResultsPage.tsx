import { RotateCcw, Search } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { submissionsApi, type SubmitResult } from '@/features/submissions/api/submissions-api'
import { queryKeys } from '@/shared/api/query-keys'
import { Spinner } from '@/shared/components/ui/Spinner'
import { ErrorMessage } from '@/shared/components/ErrorMessage'
import { PageHeader } from '@/shared/components/ui/PageHeader'
import { Button } from '@/shared/components/ui/Button'
import { cn } from '@/shared/lib/utils'
import { routes } from '@/shared/constants/routes'

export function ResultsPage() {
  const { submissionId = '' } = useParams()
  const location = useLocation()
  const cached = location.state as SubmitResult | null
  const query = useQuery({
    queryKey: queryKeys.submission(submissionId),
    queryFn: () => submissionsApi.get(submissionId),
    enabled: Boolean(submissionId) && !cached,
    initialData: cached ?? undefined,
  })

  if (query.isLoading) return <Spinner />
  if (query.isError || !query.data) return <ErrorMessage message="Could not load results." />

  const { submission, analytics = [] } = query.data
  const correct = submission.correctAnswers
  const wrong = submission.wrongAnswers
  const total = Math.max(submission.totalQuestions, 1)
  const correctPct = (correct / total) * 100

  return (
    <section>
      <div className="px-6 pt-4 text-sm text-muted">
        Diplomas / {submission.exam?.title ?? submission.examTitle ?? 'Exam'}
      </div>
      <div className="px-6 pt-3">
        <PageHeader title={`${submission.exam?.title ?? 'Exam'} Questions`} backTo={routes.diplomas} />
      </div>
      <div className="px-8 py-6">
        <h2 className="mb-6 text-2xl font-semibold text-primary">Results:</h2>
        <div className="grid gap-8 md:grid-cols-[220px_1fr]">
          <div>
            <div className="relative mx-auto h-40 w-40">
              <svg viewBox="0 0 36 36" className="-rotate-90">
                <circle cx="18" cy="18" r="14" fill="none" stroke="#e7000b" strokeWidth="6" pathLength="100" />
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="#00a63e"
                  strokeWidth="6"
                  pathLength="100"
                  strokeDasharray={`${correctPct} 100`}
                />
              </svg>
            </div>
            <div className="mt-4 space-y-1 text-sm">
              <p className="flex items-center gap-2 text-success">
                <span className="h-2.5 w-2.5 rounded-sm bg-success" /> Correct: {correct}
              </p>
              <p className="flex items-center gap-2 text-danger">
                <span className="h-2.5 w-2.5 rounded-sm bg-danger" /> Incorrect: {wrong}
              </p>
            </div>
          </div>
          <div className="space-y-3">
            {analytics.map((item) => (
              <article key={item.questionId}>
                <p className="font-medium text-primary">{item.questionText}</p>
                <p
                  className={cn(
                    'mt-1 rounded-md px-3 py-2 text-sm',
                    item.isCorrect ? 'bg-success/10 text-success' : 'bg-danger-soft text-danger',
                  )}
                >
                  {item.selectedAnswer?.text ?? 'Not answered'}
                </p>
                {!item.isCorrect && item.correctAnswer?.text ? (
                  <p className="mt-1 rounded-md bg-success/10 px-3 py-2 text-sm text-success">{item.correctAnswer.text}</p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4">
          <Link to={submission.examId ? `/exams/${submission.examId}/quiz` : routes.diplomas}>
            <Button variant="muted">
              <RotateCcw size={16} className="mr-2" /> Restart
            </Button>
          </Link>
          <Link to={routes.diplomas}>
            <Button>
              <Search size={16} className="mr-2" /> Explore
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
