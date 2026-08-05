import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDown, CalendarClock, MapPin } from 'lucide-react'
import { church, addressLine } from '@/data/church'
import { scheduleLine } from '@/data/services'
import { env } from '@/lib/env'
import { track } from '@/lib/analytics'
import { asset, scrollToSection } from '@/lib/utils'
import { useSiteUI } from '@/lib/site-ui'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useNextService } from '@/hooks/useNextService'
import { GradientButton } from '@/components/ui/GradientButton'
import { VideoBackground } from '@/components/ui/VideoBackground'

interface Props {
  /** O hero só anima depois que a tela de carregamento sai. */
  ready: boolean
}

export function HeroSection({ ready }: Props): JSX.Element {
  const rootRef = useRef<HTMLElement>(null)
  const prefersReduced = usePrefersReducedMotion()
  const { openVisitModal } = useSiteUI()
  const nextService = useNextService()

  useEffect(() => {
    if (!ready) return
    const root = rootRef.current
    if (!root) return

    if (prefersReduced) {
      gsap.set(root.querySelectorAll('[data-hero]'), { opacity: 1, y: 0, filter: 'blur(0px)' })
      return
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

      timeline
        .fromTo(
          '[data-hero="eyebrow"]',
          { opacity: 0, y: 20, filter: 'blur(10px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9 },
        )
        .fromTo(
          '[data-hero="title"]',
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1.2 },
          '-=0.55',
        )
        .fromTo(
          '[data-hero="description"]',
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.9 },
          '-=0.8',
        )
        .fromTo(
          '[data-hero="action"]',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 },
          '-=0.6',
        )
        .fromTo(
          '[data-hero="meta"]',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 },
          '-=0.45',
        )
        .fromTo(
          '[data-hero="scroll"]',
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          '-=0.3',
        )
    }, root)

    return () => ctx.revert()
  }, [ready, prefersReduced])

  return (
    <section
      ref={rootRef}
      id="inicio"
      aria-label="Boas-vindas"
      className="grain vignette relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-28 pt-32 sm:pb-32 lg:pb-24"
    >
      <VideoBackground
        src={asset('/media/hero-culto.mp4')}
        hlsSrc={env.heroHlsUrl || undefined}
        poster={asset('/media/hero-poster.jpg')}
        placeholderLabel="Vídeo de um culto na 2ª Quadrangular de Avaré"
        placeholderHint="/public/media/hero-culto.mp4"
        overlayOpacity={0.52}
      />

      <div className="shell relative z-10">
        <p data-hero="eyebrow" className="eyebrow opacity-0">
          {church.name.toUpperCase()}
        </p>

        <h1
          data-hero="title"
          className="display mt-5 max-w-[16ch] text-[2.85rem] leading-[1.02] opacity-0 sm:text-[4.2rem] lg:text-[5.4rem]"
        >
          Há um lugar
          <br />
          <span className="serif-accent">para você</span> aqui.
        </h1>

        <p
          data-hero="description"
          className="mt-6 max-w-2xl text-base leading-relaxed text-text/80 opacity-0 sm:text-lg"
        >
          Não importa de onde você vem ou como está a sua história. Jesus continua transformando
          vidas, restaurando famílias e oferecendo um novo começo.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div data-hero="action" className="opacity-0">
            <GradientButton
              size="lg"
              fullWidth
              onClick={() => {
                track('cta_conhecer_jesus', { origem: 'hero' })
                scrollToSection('conheca-jesus')
              }}
            >
              Quero conhecer Jesus
            </GradientButton>
          </div>
          <div data-hero="action" className="opacity-0">
            <GradientButton
              size="lg"
              variant="secondary"
              fullWidth
              onClick={() => {
                track('cta_planejar_visita', { origem: 'hero' })
                openVisitModal()
              }}
            >
              Planejar minha visita
            </GradientButton>
          </div>
        </div>

        <dl className="mt-10 flex flex-col gap-3 text-sm text-text/75 sm:flex-row sm:items-center sm:gap-8">
          <div data-hero="meta" className="flex items-center gap-2.5 opacity-0">
            <CalendarClock aria-hidden="true" className="h-4 w-4 text-quad-yellow" />
            <dt className="sr-only">Horários dos cultos</dt>
            <dd>{scheduleLine}</dd>
          </div>
          <div data-hero="meta" className="flex items-center gap-2.5 opacity-0">
            <MapPin aria-hidden="true" className="h-4 w-4 text-quad-blue" />
            <dt className="sr-only">Endereço</dt>
            <dd>{addressLine}</dd>
          </div>
        </dl>

        {nextService && (
          <p data-hero="meta" className="mt-5 text-sm text-muted opacity-0">
            {nextService.message}
          </p>
        )}
      </div>

      <div
        data-hero="scroll"
        className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center opacity-0 lg:bottom-7"
      >
        <button
          type="button"
          onClick={() => scrollToSection('acolhimento')}
          className="pointer-events-auto flex flex-col items-center gap-3 text-[0.62rem] uppercase tracking-[0.24em] text-muted transition-colors hover:text-text"
        >
          <span>Conheça nossa igreja</span>
          <span aria-hidden="true" className="relative h-10 w-px overflow-hidden bg-white/15">
            <span className="absolute inset-0 animate-scroll-line bg-quad-gradient" />
          </span>
          <ArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  )
}
