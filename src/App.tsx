import { lazy, Suspense, useCallback, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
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
import { RequireAdminAuth } from '@/pages/admin/RequireAdminAuth'
import { SiteUIProvider, useSiteUI } from '@/lib/site-ui'
import { AdminAuthProvider } from '@/lib/adminAuth'
import { useSessionFlag } from '@/hooks/useSessionFlag'

// O painel administrativo é uma área separada (sem navbar/rodapé públicos)
// e só entra no bundle de quem de fato acessa /admin.
const AdminLoginPage = lazy(() =>
  import('@/pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })),
)
const AdminDashboardPage = lazy(() =>
  import('@/pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })),
)

function AdminApp(): JSX.Element {
  return (
    <AdminAuthProvider>
      <Suspense
        fallback={
          <main className="flex min-h-[100svh] items-center justify-center">
            <p className="text-sm text-muted">Carregando…</p>
          </main>
        }
      >
        <Routes>
          <Route path="/admin" element={<AdminLoginPage />} />
          <Route
            path="/admin/painel"
            element={
              <RequireAdminAuth>
                <AdminDashboardPage />
              </RequireAdminAuth>
            }
          />
        </Routes>
      </Suspense>
    </AdminAuthProvider>
  )
}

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
  const location = useLocation()
  const [loadingShown, markLoadingShown] = useSessionFlag('2q-loading-shown')
  const [heroReady, setHeroReady] = useState(loadingShown)

  const handleLoadingComplete = useCallback(() => {
    markLoadingShown()
    setHeroReady(true)
  }, [markLoadingShown])

  // Painel administrativo: área restrita, sem o layout público (navbar,
  // rodapé, botão de WhatsApp, barra mobile, modais de visita/oração).
  if (location.pathname.startsWith('/admin')) {
    return <AdminApp />
  }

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
