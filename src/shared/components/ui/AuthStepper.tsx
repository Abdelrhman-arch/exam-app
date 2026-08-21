import { cn } from '@/shared/lib/utils'

export function AuthStepper({ current, total = 4 }: { current: number; total?: number }) {
  return (
    <div className="mb-8 flex items-center justify-center gap-0">
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className="flex items-center">
          <span
            className={cn(
              'inline-block h-2.5 w-2.5 rotate-45',
              i <= current ? 'bg-primary' : 'bg-line',
            )}
          />
          {i < total - 1 ? (
            <span className={cn('mx-1 h-px w-16', i < current ? 'bg-primary' : 'bg-line')} />
          ) : null}
        </div>
      ))}
    </div>
  )
}
