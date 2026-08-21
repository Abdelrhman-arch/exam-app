import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { User } from '@/shared/types/models'
import { TOKEN_KEY, USER_KEY } from '@/shared/constants/routes'
import { authApi } from '@/features/auth/api/auth-api'
import { ApiError } from '@/shared/api/client'

type AuthContextValue = {
  user: User | null
  token: string | null
  isReady: boolean
  setSession: (user: User, token: string) => void
  logout: () => void
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

function readStoredUser(): User | null {
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as User
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readStoredUser)
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY))
  const [isReady, setIsReady] = useState(false)

  const setSession = useCallback((nextUser: User, nextToken: string) => {
    setUser(nextUser)
    setToken(nextToken)
    localStorage.setItem(TOKEN_KEY, nextToken)
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  }, [])

  const refreshProfile = useCallback(async () => {
    const result = await authApi.profile()
    const nextUser = 'user' in result ? result.user : result
    setUser(nextUser)
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
  }, [])

  useEffect(() => {
    let cancelled = false
    async function hydrate() {
      if (!token) {
        setIsReady(true)
        return
      }
      try {
        await refreshProfile()
      } catch (error) {
        if (error instanceof ApiError && (error.code === 401 || error.code === 403)) {
          logout()
        }
      } finally {
        if (!cancelled) setIsReady(true)
      }
    }
    void hydrate()
    return () => {
      cancelled = true
    }
  }, [logout, refreshProfile, token])

  const value = useMemo(
    () => ({ user, token, isReady, setSession, logout, refreshProfile }),
    [isReady, logout, refreshProfile, setSession, token, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
