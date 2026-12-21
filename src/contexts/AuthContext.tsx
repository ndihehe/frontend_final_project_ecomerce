'use client'

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { USE_MOCK, apiRequest, setCsrfToken } from '@/services/api-client'
import type { LoginPayload, SessionInfo } from '@/types/api'

interface AuthContextValue {
  session: SessionInfo
  loading: boolean
  refreshSession: () => Promise<void>
  login: (payload: LoginPayload) => Promise<void>
  register: (payload: LoginPayload) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<SessionInfo>({ authenticated: false })
  const [loading, setLoading] = useState(true)

  const refreshSession = useCallback(async () => {
    if (USE_MOCK) {
      setSession({ authenticated: false, csrfToken: 'mock-csrf-token' })
      setCsrfToken('mock-csrf-token')
      setLoading(false)
      return
    }
    try {
      const data = await apiRequest<SessionInfo>('/auth/session')
      if (data.csrfToken) setCsrfToken(data.csrfToken)
      setSession(data)
    } catch {
      setSession({ authenticated: false })
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refreshSession()
  }, [refreshSession])

  const login = useCallback(async (payload: LoginPayload) => {
    if (!USE_MOCK) {
      await apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(payload) })
      await refreshSession()
      return
    }
    setSession({
      authenticated: true,
      csrfToken: 'mock-csrf-token',
      user: { id: 'mock-u1', email: payload.email, fullName: 'Khách hàng mẫu', role: 'CUSTOMER' },
    })
  }, [refreshSession])

  const register = useCallback(async (payload: LoginPayload) => {
    if (!USE_MOCK) {
      await apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(payload) })
      await refreshSession()
      return
    }
    await login(payload)
  }, [login, refreshSession])

  const logout = useCallback(async () => {
    if (!USE_MOCK) {
      await apiRequest('/auth/logout', { method: 'POST' })
    }
    setCsrfToken(null)
    setSession({ authenticated: false })
  }, [])

  return (
    <AuthContext.Provider value={{ session, loading, refreshSession, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth phải được dùng bên trong AuthProvider')
  return ctx
}
