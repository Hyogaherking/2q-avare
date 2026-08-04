import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

interface SiteUIValue {
  visitModalOpen: boolean
  prayerModalOpen: boolean
  privacyModalOpen: boolean
  openVisitModal: () => void
  closeVisitModal: () => void
  openPrayerModal: () => void
  closePrayerModal: () => void
  openPrivacyModal: () => void
  closePrivacyModal: () => void
}

const SiteUIContext = createContext<SiteUIValue | null>(null)

export function SiteUIProvider({ children }: { children: ReactNode }): JSX.Element {
  const [visitModalOpen, setVisitModalOpen] = useState(false)
  const [prayerModalOpen, setPrayerModalOpen] = useState(false)
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false)

  const openVisitModal = useCallback(() => setVisitModalOpen(true), [])
  const closeVisitModal = useCallback(() => setVisitModalOpen(false), [])
  const openPrayerModal = useCallback(() => setPrayerModalOpen(true), [])
  const closePrayerModal = useCallback(() => setPrayerModalOpen(false), [])
  const openPrivacyModal = useCallback(() => setPrivacyModalOpen(true), [])
  const closePrivacyModal = useCallback(() => setPrivacyModalOpen(false), [])

  const value = useMemo<SiteUIValue>(
    () => ({
      visitModalOpen,
      prayerModalOpen,
      privacyModalOpen,
      openVisitModal,
      closeVisitModal,
      openPrayerModal,
      closePrayerModal,
      openPrivacyModal,
      closePrivacyModal,
    }),
    [
      visitModalOpen,
      prayerModalOpen,
      privacyModalOpen,
      openVisitModal,
      closeVisitModal,
      openPrayerModal,
      closePrayerModal,
      openPrivacyModal,
      closePrivacyModal,
    ],
  )

  return <SiteUIContext.Provider value={value}>{children}</SiteUIContext.Provider>
}

export function useSiteUI(): SiteUIValue {
  const context = useContext(SiteUIContext)
  if (!context) throw new Error('useSiteUI precisa estar dentro de <SiteUIProvider>.')
  return context
}
