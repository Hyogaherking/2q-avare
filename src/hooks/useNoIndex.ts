import { useEffect } from 'react'

/** Impede a indexação de páginas restritas, como o painel administrativo. */
export function useNoIndex(): void {
  useEffect(() => {
    const meta = document.querySelector('meta[name="robots"]')
    const previous = meta?.getAttribute('content') ?? null
    meta?.setAttribute('content', 'noindex, nofollow')
    return () => {
      if (previous !== null) meta?.setAttribute('content', previous)
    }
  }, [])
}
