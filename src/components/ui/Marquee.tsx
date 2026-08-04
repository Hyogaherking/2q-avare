import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

interface Props {
  items: readonly string[]
  className?: string
  /** Segundos para percorrer um ciclo completo. Valores maiores = mais lento. */
  duration?: number
}

export function Marquee({ items, className, duration = 42 }: Props): JSX.Element {
  const trackRef = useRef<HTMLDivElement>(null)
  const prefersReduced = usePrefersReducedMotion()

  useEffect(() => {
    const track = trackRef.current
    if (!track || prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        track,
        { xPercent: 0 },
        { xPercent: -50, duration, ease: 'none', repeat: -1 },
      )
    }, track)

    return () => ctx.revert()
  }, [duration, prefersReduced])

  const sequence = [...items, ...items]

  return (
    <div className={cn('mask-fade-x overflow-hidden', className)} aria-hidden="true">
      <div ref={trackRef} className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform">
        {sequence.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-8">
            <span className="display text-[1.6rem] text-text/85 sm:text-[2.2rem] lg:text-[2.6rem]">
              {item}
            </span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-quad-gradient" />
          </span>
        ))}
      </div>
    </div>
  )
}
