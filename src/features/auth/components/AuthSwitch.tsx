import { Link } from 'react-router-dom'

export function AuthSwitch({
  question,
  action,
  to,
}: {
  question: string
  action: string
  to: string
}) {
  return (
    <p className="mt-6 text-center text-sm text-muted">
      {question}{' '}
      <Link to={to} className="font-medium text-primary">
        {action}
      </Link>
    </p>
  )
}
