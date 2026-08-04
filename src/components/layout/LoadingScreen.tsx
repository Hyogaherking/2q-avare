import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { church } from '@/data/church'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const WORDS = ['Jesus', 'Graça', 'Esperança', 'Vida'] as const
const DURATION_MS = 2700
const WORD_MS = 700
const EXIT_DELAY_MS = 300

interface Props {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: Props): JSX.Element | null {
  const prefersReduced = usePrefersReducedMotion()
  const [progress, setProgress] = useState(0)
  const [wordIndex, setWordIndex] = useState(0)
  const [visible, setVisible] = useState(true)
  const frameRef = useRef<number>()
  const completedRef = useRef(false)

  useEffect(() => {
    // Movimento reduzido: nada de espera artificial.
    if (prefersReduced) {
      setVisible(false)
      onComplete()
      return
    }

    const start = performance.now()

    const tick = (now: number): void => {
      const elapsed = now - start
      const ratio = Math.min(elapsed / DURATION_MS, 1)
      // Desaceleração suave no final.
      const eased = 1 - Math.pow(1 - ratio, 2.2)
      setProgress(Math.round(eased * 100))
      setWordIndex(Math.min(Math.floor(elapsed / WORD_MS), WORDS.length - 1))

      if (ratio < 1) {
        frameRef.current = requestAnimationFrame(tick)
      } else if (!completedRef.current) {
        completedRef.current = true
        window.setTimeout(() => setVisible(false), EXIT_DELAY_MS)
      }
    }

    frameRef.current = requestAnimationFrame(tick)
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [prefersReduced, onComplete])

  if (prefersReduced) return null

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grain fixed inset-0 z-[9999] flex flex-col justify-between bg-bg px-5 py-6 sm:px-10 sm:py-9"
          role="status"
          aria-live="polite"
          aria-label="Carregando o site"
        >
          <div className="glow-soft pointer-events-none absolute inset-0" aria-hidden="true" />

          <p className="relative z-10 text-[0.68rem] uppercase tracking-[0.22em] text-muted sm:text-xs">
            {church.shortName}
          </p>

          <div className="relative z-10 flex flex-1 items-center justify-center">
            <div className="relative h-[4.5rem] w-full overflow-hidden sm:h-24">
              <AnimatePresence mode="wait">
                <motion.p
                  key={WORDS[wordIndex]}
                  initial={{ opacity: 0, y: 34, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -34, filter: 'blur(6px)' }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="display absolute inset-0 flex items-center justify-center text-[3rem] sm:text-[4.5rem]"
                >
                  {WORDS[wordIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-5">
            <p className="display self-end text-3xl tabular-nums text-text/80 sm:text-4xl">
              {String(progress).padStart(3, '0')}
            </p>
            <div className="h-px w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-quad-gradient transition-[width] duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
