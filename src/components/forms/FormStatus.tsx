import { CheckCircle2, XCircle } from 'lucide-react'
import type { SubmitStatus } from '@/types'

interface Props {
  status: SubmitStatus
  successMessage: string
  errorMessage: string
}

export function FormStatus({ status, successMessage, errorMessage }: Props): JSX.Element | null {
  if (status !== 'success' && status !== 'error') return null

  const success = status === 'success'
  const Icon = success ? CheckCircle2 : XCircle

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed ${
        success
          ? 'border-quad-blue/40 bg-quad-blue/10 text-text'
          : 'border-quad-red/40 bg-quad-red/10 text-text'
      }`}
    >
      <Icon aria-hidden="true" className={`mt-0.5 h-4 w-4 shrink-0 ${success ? 'text-quad-blue' : 'text-quad-red'}`} />
      <p>{success ? successMessage : errorMessage}</p>
    </div>
  )
}
