import { Folder, GraduationCap, LogOut, UserRound } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { routes } from '@/shared/constants/routes'
import { cn, resolveMediaUrl } from '@/shared/lib/utils'

const links = [
  { to: routes.diplomas, label: 'Diplomas', icon: GraduationCap, end: true },
  { to: routes.profile, label: 'Account Settings', icon: UserRound },
]

export function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const photo = resolveMediaUrl(user?.profilePhoto)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  function signOut() {
    logout()
    navigate(routes.login)
  }

  return (
    <div className="flex min-h-svh bg-white">
      <div className="flex min-h-svh w-full overflow-hidden bg-white">
        <aside className="flex w-[250px] shrink-0 flex-col bg-sidebar px-6 py-7">
          <div>
            <p className="text-[28px] font-extrabold tracking-tight">ELEVATE</p>
            <div className="mt-1 flex items-center gap-2 text-sm font-medium text-primary">
              <Folder size={16} />
              Exam App
            </div>
          </div>
          <nav className="mt-10 space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium',
                    isActive ? 'bg-white text-primary shadow-sm' : 'text-muted hover:bg-white/60',
                  )
                }
              >
                <link.icon size={18} />
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="relative mt-auto" ref={menuRef}>
            {menuOpen ? (
              <div className="absolute bottom-16 left-0 w-56 overflow-hidden rounded-md border border-line bg-white shadow-lg">
                <button
                  type="button"
                  className="flex w-full items-center gap-3 px-4 py-3 text-sm hover:bg-canvas"
                  onClick={() => {
                    setMenuOpen(false)
                    navigate(routes.profile)
                  }}
                >
                  <UserRound size={16} /> Account
                </button>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 border-t border-line px-4 py-3 text-sm hover:bg-canvas"
                  onClick={() => {
                    setMenuOpen(false)
                    navigate(routes.diplomas)
                  }}
                >
                  <GraduationCap size={16} /> Dashboard
                </button>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 border-t border-line px-4 py-3 text-sm text-danger hover:bg-danger-soft"
                  onClick={signOut}
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            ) : null}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="flex w-full items-center gap-3 rounded-md py-2 text-left"
            >
              <div className="flex h-10 w-10 overflow-hidden rounded-md bg-primary/10 text-primary">
                {photo ? (
                  <img src={photo} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span className="m-auto text-sm font-semibold">{user?.firstName?.[0]}</span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{user?.firstName}</p>
                <p className="truncate text-xs text-muted">{user?.email}</p>
              </div>
            </button>
          </div>
        </aside>
        <main className="min-w-0 flex-1 bg-white">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
