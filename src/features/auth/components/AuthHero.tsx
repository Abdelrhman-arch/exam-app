import { Folder, GraduationCap, Layers, ListChecks } from 'lucide-react'

const features = [
  {
    icon: GraduationCap,
    title: 'Tailored Diplomas',
    text: 'Choose from specialized tracks like Frontend, Backend, and Mobile Development.',
  },
  {
    icon: ListChecks,
    title: 'Focused Exams',
    text: 'Access topic-specific tests including HTML, CSS, JavaScript, and more.',
  },
  {
    icon: Layers,
    title: 'Smart Multi-Step Forms',
    text: 'Choose from specialized tracks like Frontend, Backend, and Mobile Development.',
  },
]

export function AuthHero() {
  return (
    <aside className="hidden w-[46%] flex-col justify-center bg-linear-to-b from-white to-hero px-12 py-16 lg:flex">
      <div className="mb-16 flex items-center gap-2 text-primary">
        <Folder size={22} />
        <span className="text-lg font-semibold">Exam App</span>
      </div>
      <h1 className="max-w-sm text-3xl font-semibold leading-snug text-ink">
        Empower your learning journey with our smart exam platform.
      </h1>
      <ul className="mt-10 space-y-6">
        {features.map((item) => (
          <li key={item.title} className="flex gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white text-primary shadow-sm">
              <item.icon size={16} />
            </span>
            <div>
              <p className="font-semibold text-ink">{item.title}</p>
              <p className="mt-1 text-sm leading-5 text-muted">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  )
}
