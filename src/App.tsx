import { useCallback, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { FooterVideo } from '@/components/layout/FooterVideo'
import { LoadingScreen } from '@/components/layout/LoadingScreen'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'
import { MobileActionBar } from '@/components/layout/MobileActionBar'
import { CookieConsent } from '@/components/layout/CookieConsent'
import { PrivacyModal } from '@/components/layout/PrivacyModal'
import { Modal } from '@/components/ui/Modal'
import { VisitPlannerForm } from '@/components/forms/VisitPlannerForm'
import { SeoJsonLd } from '@/components/SeoJsonLd'
import { HomePage } from '@/pages/HomePage'
import { PrivacyPage } from '@/pages/PrivacyPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { SiteUIProvider, useSiteUI } from '@/lib/site-ui'
import { useSessionFlag } from '@/hooks/useSessionFlag'

function VisitModal(): JSX.Element {
  const { visitModalOpen, closeVisitModal } = useSiteUI()
  return (
    <Modal
      open={visitModalOpen}
      onClose={closeVisitModal}
      title="Planejar minha visita"
      size="lg"
    >
      <VisitPlannerForm />
    </Modal>
  )
}

function AppContent(): JSX.Element {
  const [loadingShown, markLoadingShown] = useSessionFlag('2q-loading-shown')
  const [heroReady, setHeroReady] = useState(loadingShown)

  const handleLoadingComplete = useCallback(() => {
    markLoadingShown()
    setHeroReady(true)
  }, [markLoadingShown])

  return (
    <>
      <SeoJsonLd />
      {!loadingShown && <LoadingScreen onComplete={handleLoadingComplete} />}

      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage heroReady={heroReady} />} />
        <Route path="/privacidade" element={<PrivacyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <FooterVideo />

      <WhatsAppButton />
      <MobileActionBar />
      <CookieConsent />
      <VisitModal />
      <PrivacyModal />

      {/* Espaço para a barra de ações fixa no mobile. */}
      <div aria-hidden="true" className="h-[4.75rem] lg:hidden" />
    </>
  )
}

export default function App(): JSX.Element {
  return (
    <SiteUIProvider>
      <AppContent />
    </SiteUIProvider>
  )
}
