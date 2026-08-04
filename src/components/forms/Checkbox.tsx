import { Check } from 'lucide-react'
import type { ReactNode } from 'react'

interface Props {
  id: string
  checked: boolean
  onChange: (checked: boolean) => void
  children: ReactNode
  describedBy?: string
  invalid?: boolean
}

export function Checkbox({ id, checked, onChange, children, describedBy, invalid }: Props): JSX.Element {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-3 py-1 text-sm leading-relaxed text-muted"
    >
      <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          onChange={(event) => onChange(event.target.checked)}
          className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-stroke bg-surface-light/60 transition-colors checked:border-transparent checked:bg-quad-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quad-blue focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        />
        <Check
          aria-hidden="true"
          className="pointer-events-none absolute h-3.5 w-3.5 text-white opacity-0 transition-opacity peer-checked:opacity-100"
        />
      </span>
      <span>{children}</span>
    </label>
  )
}
