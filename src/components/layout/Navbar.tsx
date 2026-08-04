import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { church } from '@/data/church'
import { navLinks } from '@/data/navigation'
import { scrollToSection, cn } from '@/lib/utils'
import { track } from '@/lib/analytics'
import { useSiteUI } from '@/lib/site-ui'
import { GradientButton } from '@/components/ui/GradientButton'
import { Logo } from '@/components/ui/Logo'
import { MobileMenu } from './MobileMenu'

export function Navbar(): JSX.Element {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')
  const { openVisitModal } = useSiteUI()

  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.target))
      .filter((el): el is HTMLElement => el !== null)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0.1, 0.35] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleNavigate = (target: string): void => {
    setMenuOpen(false)
    window.setTimeout(() => scrollToSection(target), 60)
  }

  const handlePlanVisit = (): void => {
    setMenuOpen(false)
    track('cta_planejar_visita', { origem: 'navbar' })
    openVisitModal()
  }

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-[120] flex justify-center px-4 sm:top-5">
        <nav
          aria-label="Navegação principal"
          className={cn(
            'pointer-events-auto flex w-full max-w-[62rem] items-center gap-3 rounded-full border border-white/10 bg-bg/70 px-3 py-2 backdrop-blur-xl transition-shadow duration-500 sm:px-4',
            scrolled ? 'shadow-[0_16px_50px_-24px_rgba(0,0,0,0.9)]' : 'shadow-none',
          )}
        >
          <button
            type="button"
            onClick={() => handleNavigate('inicio')}
            className="flex min-h-[44px] items-center gap-2.5 rounded-full pl-1 pr-2 text-left"
            aria-label={`${church.shortName} — ir para o início`}
          >
            <Logo />
            <span className="hidden text-[0.8rem] font-medium leading-tight tracking-tight sm:block">
              {church.shortName}
            </span>
          </button>

          <ul className="mx-auto hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleNavigate(link.target)}
                  aria-current={activeSection === link.target ? 'true' : undefined}
                  className={cn(
                    'relative rounded-full px-3.5 py-2 text-[0.82rem] transition-colors duration-300',
                    activeSection === link.target
                      ? 'text-text'
                      : 'text-muted hover:text-text',
                  )}
                >
                  {link.label}
                  {activeSection === link.target && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-quad-gradient"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <GradientButton size="sm" onClick={handlePlanVisit} className="hidden sm:inline-flex">
              Planejar minha visita
            </GradientButton>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={menuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-text transition-colors hover:bg-white/[0.07] lg:hidden"
            >
              <Menu aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleNavigate}
        onPlanVisit={handlePlanVisit}
      />
    </>
  )
}
