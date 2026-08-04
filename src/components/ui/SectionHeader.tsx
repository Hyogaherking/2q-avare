import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
  titleClassName?: string
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  titleClassName,
}: Props): JSX.Element {
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start',
        className,
      )}
    >
      {eyebrow && (
        <div className={cn('flex items-center gap-3', align === 'center' && 'justify-center')}>
          <span aria-hidden="true" className="h-px w-8 bg-quad-gradient" />
          <p className="eyebrow">{eyebrow}</p>
        </div>
      )}
      <h2
        className={cn(
          'display text-[2rem] leading-[1.08] sm:text-[2.75rem] lg:text-[3.4rem]',
          align === 'center' ? 'max-w-3xl' : 'max-w-2xl',
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description && (
        <div
          className={cn(
            'text-balance-muted',
            align === 'center' ? 'max-w-2xl' : 'max-w-xl',
          )}
        >
          {description}
        </div>
      )}
    </motion.header>
  )
}
