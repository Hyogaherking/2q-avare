import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { getStoredConsent, setAnalyticsConsent } from '@/lib/analytics'
import { useSiteUI } from '@/lib/site-ui'

/** Banner simples, sem dark patterns: as duas opções têm o mesmo peso visual. */
export function CookieConsent(): JSX.Element {
  const [visible, setVisible] = useState(false)
  const { openPrivacyModal } = useSiteUI()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (getStoredConsent() === null) setVisible(true)
    }, 1800)
    return () => window.clearTimeout(timer)
  }, [])

  const decide = (accepted: boolean): void => {
    setAnalyticsConsent(accepted)
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          role="region"
          aria-label="Aviso de cookies"
          className="fixed inset-x-3 bottom-[5.5rem] z-[140] rounded-2xl border border-stroke bg-surface/95 p-4 backdrop-blur-xl sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-sm lg:bottom-6"
        >
          <p className="text-sm leading-relaxed text-text/90">
            Usamos cookies apenas para entender como o site é utilizado. Você pode recusar sem
            perder nenhuma funcionalidade.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => decide(true)}
              className="min-h-[44px] flex-1 rounded-full border border-white/15 bg-white/[0.06] px-4 text-sm text-text transition-colors hover:bg-white/[0.12]"
            >
              Aceitar
            </button>
            <button
              type="button"
              onClick={() => decide(false)}
              className="min-h-[44px] flex-1 rounded-full border border-white/15 bg-white/[0.06] px-4 text-sm text-text transition-colors hover:bg-white/[0.12]"
            >
              Recusar
            </button>
          </div>
          <button
            type="button"
            onClick={openPrivacyModal}
            className="mt-3 text-xs text-muted underline underline-offset-4 transition-colors hover:text-text"
          >
            Ler a política de privacidade
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
