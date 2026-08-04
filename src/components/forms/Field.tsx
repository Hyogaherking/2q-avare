import type { ReactNode } from 'react'
import { AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props {
  id: string
  label: string
  hint?: string
  error?: string
  optional?: boolean
  children: ReactNode
  className?: string
}

export function Field({ id, label, hint, error, optional, children, className }: Props): JSX.Element {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-sm font-medium text-text">
        {label}
        {optional && <span className="ml-2 text-xs font-normal text-muted">opcional</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-xs leading-relaxed text-muted">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-xs text-quad-red"
        >
          <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" />
          {error}
        </p>
      )}
    </div>
  )
}

export const inputClass =
  'min-h-[48px] w-full rounded-xl border border-stroke bg-surface-light/60 px-4 py-3 text-[0.95rem] text-text placeholder:text-muted/70 transition-colors focus:border-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-quad-blue'

export const textareaClass =
  'min-h-[140px] w-full resize-y rounded-xl border border-stroke bg-surface-light/60 px-4 py-3 text-[0.95rem] leading-relaxed text-text placeholder:text-muted/70 transition-colors focus:border-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-quad-blue'
