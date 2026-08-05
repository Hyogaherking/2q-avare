import { BrowserRouter, HashRouter } from 'react-router-dom'
import type { ReactNode } from 'react'

/**
 * Em produção (servidor web com fallback de SPA configurado) usamos
 * BrowserRouter, com URLs limpas. Caímos no HashRouter em dois casos em que
 * não há como configurar esse fallback: ao abrir o arquivo diretamente do
 * disco (protocolo `file:`, versão de pré-visualização em arquivo único) e
 * no GitHub Pages (hospedagem estática sem rewrite de rotas) — caso
 * contrário, atualizar a página em `/privacidade` ou `/admin` daria 404.
 */
const FUTURE_FLAGS = {
  v7_startTransition: true,
  v7_relativeSplatPath: true,
} as const

export function AppRouter({ children }: { children: ReactNode }): JSX.Element {
  const isFileProtocol = typeof window !== 'undefined' && window.location.protocol === 'file:'
  const isGithubPages =
    typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io')
  const Router = isFileProtocol || isGithubPages ? HashRouter : BrowserRouter
  return <Router future={FUTURE_FLAGS}>{children}</Router>
}
