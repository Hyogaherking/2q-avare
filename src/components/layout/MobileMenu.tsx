import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useRef } from 'react'
import { X } from 'lucide-react'
import { navLinks } from '@/data/navigation'
import { church, addressLine } from '@/data/church'
import { scheduleLine } from '@/data/services'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { useScrollLock } from '@/hooks/useScrollLock'
import { GradientButton } from '@/components/ui/GradientButton'
import { Logo } from '@/components/ui/Logo'

interface Props {
  open: boolean
  onClose: () => void
  onNavigate: (target: string) => void
  onPlanVisit: () => void
}

export function MobileMenu({ open, onClose, onNavigate, onPlanVisit }: Props): JSX.Element {
  const panelRef = useRef<HTMLDivElement>(null)
  const handleEscape = useCallback(() => onClose(), [onClose])

  useScrollLock(open)
  useFocusTrap(panelRef, open, handleEscape)

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[150] lg:hidden"
        >
          <div className="absolute inset-0 bg-bg/95 backdrop-blur-xl" />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            tabIndex={-1}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-full flex-col px-5 pb-8 pt-5 safe-bottom"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2.5">
                <Logo />
                <span className="text-sm font-medium tracking-tight">{church.shortName}</span>
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-stroke text-muted transition-colors hover:text-text"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Navegação principal" className="mt-10 flex-1">
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + index * 0.05, duration: 0.4 }}
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate(link.target)}
                      className="flex min-h-[56px] w-full items-center border-b border-stroke/70 text-left display text-[1.75rem] text-text/90 transition-colors hover:text-text"
                    >
                      {link.label}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="mt-8 flex flex-col gap-4">
              <GradientButton size="lg" fullWidth onClick={onPlanVisit}>
                Planejar minha visita
              </GradientButton>
              <div className="text-sm leading-relaxed text-muted">
                <p>{scheduleLine}</p>
                <p className="mt-1">{addressLine}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
