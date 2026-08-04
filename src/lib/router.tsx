import { BrowserRouter, HashRouter } from 'react-router-dom'
import type { ReactNode } from 'react'

/**
 * Em produção (servidor web) usamos BrowserRouter, com URLs limpas.
 * Ao abrir o arquivo diretamente do disco (protocolo `file:`), como acontece
 * na versão de pré-visualização em arquivo único, caímos no HashRouter —
 * caso contrário nenhuma rota seria encontrada.
 */
const FUTURE_FLAGS = {
  v7_startTransition: true,
  v7_relativeSplatPath: true,
} as const

export function AppRouter({ children }: { children: ReactNode }): JSX.Element {
  const isFileProtocol = typeof window !== 'undefined' && window.location.protocol === 'file:'
  const Router = isFileProtocol ? HashRouter : BrowserRouter
  return <Router future={FUTURE_FLAGS}>{children}</Router>
}
