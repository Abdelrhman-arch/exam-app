import { useMutation, useQuery } from '@tanstack/react-query'
import { ChevronLeft, ChevronRight, Timer } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { questionsApi } from '@/features/questions/api/questions-api'
import { asExam, examsApi } from '@/features/exams/api/exams-api'
import { submissionsApi } from '@/features/submissions/api/submissions-api'
import { queryKeys } from '@/shared/api/query-keys'
import { Spinner } from '@/shared/components/ui/Spinner'
import { ErrorMessage } from '@/shared/components/ErrorMessage'
import { Button } from '@/shared/components/ui/Button'
import { PageHeader } from '@/shared/components/ui/PageHeader'
import { cn } from '@/shared/lib/utils'
import { ApiError } from '@/shared/api/client'

export function QuizPage() {
  const { examId = '' } = useParams()
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [startedAt] = useState(() => new Date().toISOString())
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null)
  const [error, setError] = useState('')
  const submittedRef = useRef(false)

  const examQuery = useQuery({
    queryKey: queryKeys.exam(examId),
    queryFn: () => examsApi.get(examId),
    enabled: Boolean(examId),
  })
  const questionsQuery = useQuery({
    queryKey: queryKeys.questions(examId),
    queryFn: () => questionsApi.byExam(examId),
    enabled: Boolean(examId),
  })

  const exam = examQuery.data ? asExam(examQuery.data) : null
  const questions = questionsQuery.data?.questions ?? []
  const current = questions[index]
  const totalSeconds = (exam?.duration ?? 0) * 60

  useEffect(() => {
    if (!exam) return
    setSecondsLeft(exam.duration * 60)
  }, [exam])

  const submitMutation = useMutation({
    mutationFn: () =>
      submissionsApi.submit({
        examId,
        startedAt,
        answers: Object.entries(answers).map(([questionId, answerId]) => ({ questionId, answerId })),
      }),
    onSuccess: (result) => {
      submittedRef.current = true
      navigate(`/submissions/${result.submission.id}`, { replace: true, state: result })
    },
    onError: (err) => {
      setError(err instanceof ApiError ? err.message : 'Something went wrong')
    },
  })

  useEffect(() => {
    if (secondsLeft === null) return
    if (secondsLeft <= 0) {
      if (!submittedRef.current) {
        submittedRef.current = true
        submitMutation.mutate()
      }
      return
    }
    const id = window.setTimeout(() => setSecondsLeft((value) => (value === null ? value : value - 1)), 1000)
    return () => window.clearTimeout(id)
  }, [secondsLeft])

  const clock = useMemo(() => {
    if (secondsLeft === null) return '--:--'
    const m = Math.floor(secondsLeft / 60)
    const s = secondsLeft % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }, [secondsLeft])

  const progress = totalSeconds ? ((secondsLeft ?? 0) / totalSeconds) * 100 : 0

  if (examQuery.isLoading || questionsQuery.isLoading) return <Spinner label="Preparing exam..." />
  if (examQuery.isError || questionsQuery.isError) return <ErrorMessage message="Could not load this exam." />
  if (!current) return <ErrorMessage message="This exam has no questions yet." />

  return (
    <section>
      <div className="px-6 pt-4 text-sm text-muted">
        Diplomas / {exam?.diploma?.title ?? 'Exam'} / {exam?.title}
      </div>
      <div className="px-6 pt-3">
        <PageHeader
          title={`${exam?.title ?? 'Exam'} Questions`}
          icon={<Timer size={22} />}
          backTo={exam?.diplomaId ? `/diplomas/${exam.diplomaId}/exams` : '/'}
        />
      </div>
      <div className="px-8 py-6">
        <div className="mb-6 flex items-center justify-between gap-6">
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted">
              {exam?.diploma?.title} - {exam?.title}
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-canvas">
              <div className="h-full bg-primary" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
            </div>
          </div>
          <div className="relative h-16 w-16 shrink-0">
            <svg viewBox="0 0 36 36" className="-rotate-90">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="#e5e7eb" strokeWidth="3" pathLength="100" />
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                stroke="#155dfc"
                strokeWidth="3"
                pathLength="100"
                strokeDasharray={`${progress} 100`}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold">{clock}</span>
          </div>
        </div>
        <p className="mb-4 text-right text-sm text-muted">
          Question {index + 1} of {questions.length}
        </p>
        <h2 className="text-xl font-semibold text-primary">{current.text}</h2>
        <div className="mt-5 space-y-3">
          {current.answers.map((answer) => {
            const selected = answers[current.id] === answer.id
            return (
              <label
                key={answer.id}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-md px-4 py-3 text-sm',
                  selected ? 'bg-primary/10' : 'bg-canvas',
                )}
              >
                <input
                  type="radio"
                  name={current.id}
                  checked={selected}
                  onChange={() => setAnswers((prev) => ({ ...prev, [current.id]: answer.id }))}
                  className="accent-primary"
                />
                {answer.text}
              </label>
            )
          })}
        </div>
        <ErrorMessage message={error} />
        <div className="mt-8 grid grid-cols-2 gap-4">
          <Button variant="muted" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>
            <ChevronLeft size={16} className="mr-1" /> Previous
          </Button>
          {index < questions.length - 1 ? (
            <Button onClick={() => setIndex((i) => i + 1)}>
              Next <ChevronRight size={16} className="ml-1" />
            </Button>
          ) : (
            <Button disabled={submitMutation.isPending} onClick={() => submitMutation.mutate()}>
              {submitMutation.isPending ? 'Submitting...' : 'Submit'}
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
