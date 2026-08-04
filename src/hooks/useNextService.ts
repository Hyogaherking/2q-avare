import { useEffect, useState } from 'react'
import { services } from '@/data/services'
import { getNextService } from '@/lib/schedule'
import type { NextServiceInfo } from '@/types'

/** Recalcula o próximo culto periodicamente, sem depender de recarregar a página. */
export function useNextService(refreshMs = 60_000): NextServiceInfo | null {
  const [info, setInfo] = useState<NextServiceInfo | null>(() => getNextService(services))

  useEffect(() => {
    const id = window.setInterval(() => setInfo(getNextService(services)), refreshMs)
    return () => window.clearInterval(id)
  }, [refreshMs])

  return info
}
