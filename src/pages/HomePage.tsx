import { lazy, Suspense } from 'react'
import { HeroSection } from '@/components/sections/HeroSection'
import { WelcomeStatement } from '@/components/sections/WelcomeStatement'
import { JesusSection } from '@/components/sections/JesusSection'
import { FirstVisitSection } from '@/components/sections/FirstVisitSection'
import { ServicesSection } from '@/components/sections/ServicesSection'

// Seções abaixo da dobra entram por importação dinâmica.
const AboutChurchSection = lazy(() =>
  import('@/components/sections/AboutChurchSection').then((m) => ({ default: m.AboutChurchSection })),
)
const BeliefsSection = lazy(() =>
  import('@/components/sections/BeliefsSection').then((m) => ({ default: m.BeliefsSection })),
)
const MissionSection = lazy(() =>
  import('@/components/sections/MissionSection').then((m) => ({ default: m.MissionSection })),
)
const TestimoniesSection = lazy(() =>
  import('@/components/sections/TestimoniesSection').then((m) => ({ default: m.TestimoniesSection })),
)
const GallerySection = lazy(() =>
  import('@/components/sections/GallerySection').then((m) => ({ default: m.GallerySection })),
)
const EventsSection = lazy(() =>
  import('@/components/sections/EventsSection').then((m) => ({ default: m.EventsSection })),
)
const MinistriesSection = lazy(() =>
  import('@/components/sections/MinistriesSection').then((m) => ({ default: m.MinistriesSection })),
)
const VisitPlannerSection = lazy(() =>
  import('@/components/sections/VisitPlannerSection').then((m) => ({ default: m.VisitPlannerSection })),
)
const PrayerSection = lazy(() =>
  import('@/components/sections/PrayerSection').then((m) => ({ default: m.PrayerSection })),
)
const LocationSection = lazy(() =>
  import('@/components/sections/LocationSection').then((m) => ({ default: m.LocationSection })),
)

function SectionSkeleton(): JSX.Element {
  return (
    <div aria-hidden="true" className="shell py-20">
      <div className="h-3 w-28 rounded-full bg-white/[0.06]" />
      <div className="mt-6 h-10 w-3/4 max-w-xl rounded-lg bg-white/[0.05]" />
      <div className="mt-4 h-4 w-2/3 max-w-md rounded bg-white/[0.04]" />
    </div>
  )
}

interface Props {
  heroReady: boolean
}

export function HomePage({ heroReady }: Props): JSX.Element {
  return (
    <main id="conteudo">
      <HeroSection ready={heroReady} />
      <WelcomeStatement />
      <JesusSection />
      <FirstVisitSection />
      <ServicesSection />

      <Suspense fallback={<SectionSkeleton />}>
        <AboutChurchSection />
        <BeliefsSection />
        <MissionSection />
        <GallerySection />
        <TestimoniesSection />
        <EventsSection />
        <MinistriesSection />
        <VisitPlannerSection />
        <PrayerSection />
        <LocationSection />
      </Suspense>
    </main>
  )
}
