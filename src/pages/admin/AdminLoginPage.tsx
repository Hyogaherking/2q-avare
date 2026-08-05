import { useId, useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { useAdminAuth } from '@/lib/adminAuth'
import { isSupabaseConfigured } from '@/lib/supabase'
import { useNoIndex } from '@/hooks/useNoIndex'
import { GradientButton } from '@/components/ui/GradientButton'
import { Field, inputClass } from '@/components/forms/Field'

export function AdminLoginPage(): JSX.Element {
  const uid = useId()
  useNoIndex()
  const { session, loading, signIn } = useAdminAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!loading && session) return <Navigate to="/admin/painel" replace />

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault()
    setSubmitting(true)
    setError(null)
    const result = await signIn(email.trim(), password)
    setSubmitting(false)
    if (result) setError(result)
  }

  return (
    <main id="conteudo" className="shell flex min-h-[100svh] flex-col items-center justify-center py-24">
      <div className="w-full max-w-sm rounded-3xl border border-stroke bg-surface/60 p-8 backdrop-blur-sm">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.04]">
          <Lock aria-hidden="true" className="h-4.5 w-4.5 text-text/80" />
        </span>
        <h1 className="display mt-5 text-2xl">Painel administrativo</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Acesso restrito à equipe da igreja. Entre com o e-mail e a senha cadastrados pelo
          administrador do painel.
        </p>

        {!isSupabaseConfigured && (
          <p className="mt-5 rounded-xl border border-quad-yellow/30 bg-quad-yellow/10 p-3 text-xs leading-relaxed text-text/85">
            O Supabase ainda não foi configurado neste ambiente. Veja{' '}
            <code>docs/PAINEL-ADMINISTRATIVO.md</code> para o passo a passo.
          </p>
        )}

        <form onSubmit={(event) => void handleSubmit(event)} className="mt-6 flex flex-col gap-4">
          <Field id={`${uid}-email`} label="E-mail">
            <input
              id={`${uid}-email`}
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={submitting}
              className={inputClass}
            />
          </Field>

          <Field id={`${uid}-password`} label="Senha">
            <input
              id={`${uid}-password`}
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              disabled={submitting}
              className={inputClass}
            />
          </Field>

          {error && (
            <p role="alert" className="text-xs text-quad-red">
              {error}
            </p>
          )}

          <GradientButton type="submit" size="lg" fullWidth disabled={submitting}>
            {submitting ? 'Entrando…' : 'Entrar'}
          </GradientButton>
        </form>
      </div>
    </main>
  )
}
