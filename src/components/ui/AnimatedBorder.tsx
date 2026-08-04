import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  children: ReactNode
  className?: string
  rounded?: string
  /** Mostra o contorno em gradiente sempre, e não apenas no hover. */
  always?: boolean
}

/** Contorno em gradiente Quadrangular usando mask, sem repintar o fundo. */
export function AnimatedBorder({
  children,
  className,
  rounded = 'rounded-2xl',
  always = false,
}: Props): JSX.Element {
  return (
    <div className={cn('group relative', rounded, className)}>
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 z-20 transition-opacity duration-500',
          rounded,
          always ? 'opacity-70' : 'opacity-0 group-hover:opacity-90 group-focus-within:opacity-90',
        )}
        style={{
          padding: '1px',
          background:
            'linear-gradient(90deg, #df3f4f 0%, #eabf36 33%, #328dc1 66%, #7650a3 100%)',
          WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      {children}
    </div>
  )
}
