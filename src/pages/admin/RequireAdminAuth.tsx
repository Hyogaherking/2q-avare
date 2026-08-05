import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAdminAuth } from '@/lib/adminAuth'

export function RequireAdminAuth({ children }: { children: ReactNode }): JSX.Element | null {
  const { session, loading } = useAdminAuth()

  if (loading) {
    return (
      <main id="conteudo" className="flex min-h-[100svh] items-center justify-center">
        <p className="text-sm text-muted">Carregando…</p>
      </main>
    )
  }

  if (!session) return <Navigate to="/admin" replace />

  return <>{children}</>
}
