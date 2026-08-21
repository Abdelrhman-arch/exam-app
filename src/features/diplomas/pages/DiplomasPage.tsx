import { Folder } from 'lucide-react'
import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { DiplomaCard } from '@/features/diplomas/components/DiplomaCard'
import { useDiplomas } from '@/features/diplomas/hooks/use-diplomas'
import { Spinner } from '@/shared/components/ui/Spinner'
import { ErrorMessage } from '@/shared/components/ErrorMessage'
import { PageHeader } from '@/shared/components/ui/PageHeader'
import { useDebouncedValue } from '@/shared/hooks/use-debounce'

export function DiplomasPage() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const debounced = useDebouncedValue(search, 350)
  const query = useDiplomas({ page, search: debounced })
  const diplomas = query.data?.data ?? []
  const meta = query.data?.metadata
  const pages = useMemo(() => Array.from({ length: meta?.totalPages ?? 0 }, (_, i) => i + 1), [meta?.totalPages])

  return (
    <section>
      <PageHeader title="Diplomas" icon={<Folder size={22} />} />
      <div className="p-6">
        <label className="relative mb-5 block max-w-sm">
          <Search className="absolute top-3 left-3 text-muted" size={18} />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            placeholder="Search diplomas"
            className="h-11 w-full rounded-md border border-line bg-white pr-4 pl-10 text-sm outline-none focus:border-primary"
          />
        </label>
        {query.isLoading ? <Spinner /> : null}
        {query.isError ? <ErrorMessage message="Could not load diplomas." /> : null}
        {!query.isLoading && diplomas.length === 0 ? (
          <p className="text-muted">No diplomas found.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {diplomas.map((diploma) => (
              <DiplomaCard key={diploma.id} diploma={diploma} />
            ))}
          </div>
        )}
        {pages.length > 1 ? (
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {pages.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPage(p)}
                className={`h-9 min-w-9 rounded-md px-3 text-sm ${p === page ? 'bg-primary text-white' : 'bg-canvas text-ink'}`}
              >
                {p}
              </button>
            ))}
          </div>
        ) : null}
        <p className="mt-8 text-center text-sm text-muted">SCROLL to view more</p>
      </div>
    </section>
  )
}
