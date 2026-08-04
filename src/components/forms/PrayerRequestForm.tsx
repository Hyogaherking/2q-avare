import { useId, useRef, useState, type FormEvent } from 'react'
import { submitPrayerRequest } from '@/lib/api'
import { track } from '@/lib/analytics'
import { formatBrPhone, isValidBrPhone, onlyDigits } from '@/lib/utils'
import { useSiteUI } from '@/lib/site-ui'
import { GradientButton } from '@/components/ui/GradientButton'
import { Field, inputClass, textareaClass } from './Field'
import { Checkbox } from './Checkbox'
import { FormStatus } from './FormStatus'
import type { PrayerRequestPayload, SubmitStatus } from '@/types'

interface Errors {
  request?: string
  whatsapp?: string
  consent?: string
}

const SUCCESS = 'Seu pedido foi recebido. Nossa equipe estará em oração por você.'

export function PrayerRequestForm(): JSX.Element {
  const uid = useId()
  const { openPrivacyModal } = useSiteUI()
  const submittingRef = useRef(false)

  const [name, setName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [request, setRequest] = useState('')
  const [confidential, setConfidential] = useState(true)
  const [consent, setConsent] = useState(false)
  const [honeypot, setHoneypot] = useState('')

  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const validate = (): Errors => {
    const next: Errors = {}
    if (request.trim().length < 5) next.request = 'Escreva um pouco sobre o seu pedido.'
    if (whatsapp.trim() && !isValidBrPhone(whatsapp)) {
      next.whatsapp = 'Confira o número: use DDD + número.'
    }
    if (!consent) next.consent = 'Precisamos do seu consentimento para receber o pedido.'
    return next
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault()
    if (submittingRef.current || status === 'submitting') return
    if (honeypot.trim().length > 0) return

    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    submittingRef.current = true
    setStatus('submitting')

    const payload: PrayerRequestPayload = {
      name: name.trim() || undefined,
      whatsapp: whatsapp.trim() ? onlyDigits(whatsapp) : undefined,
      request: request.trim(),
      confidential,
      consent: true,
    }

    const result = await submitPrayerRequest(payload)
    submittingRef.current = false

    if (result.ok) {
      setStatus('success')
      // Nunca enviamos o conteúdo do pedido para analytics.
      track('form_oracao_enviado')
      setName('')
      setWhatsapp('')
      setRequest('')
      setConsent(false)
    } else {
      setStatus('error')
      setErrorMessage(result.message)
    }
  }

  const disabled = status === 'submitting'

  return (
    <form onSubmit={(event) => void handleSubmit(event)} noValidate className="flex flex-col gap-5">
      <FormStatus status={status} successMessage={SUCCESS} errorMessage={errorMessage} />

      {status !== 'success' && (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id={`${uid}-name`} label="Nome" optional>
              <input
                id={`${uid}-name`}
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                disabled={disabled}
                onChange={(event) => setName(event.target.value)}
                placeholder="Você pode preferir não se identificar"
                className={inputClass}
              />
            </Field>

            <Field id={`${uid}-whatsapp`} label="WhatsApp" optional error={errors.whatsapp}>
              <input
                id={`${uid}-whatsapp`}
                name="whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={whatsapp}
                disabled={disabled}
                onChange={(event) => setWhatsapp(formatBrPhone(event.target.value))}
                aria-invalid={Boolean(errors.whatsapp)}
                aria-describedby={errors.whatsapp ? `${uid}-whatsapp-error` : undefined}
                placeholder="(14) 99999-9999"
                className={inputClass}
              />
            </Field>
          </div>

          <Field id={`${uid}-request`} label="Seu pedido de oração" error={errors.request}>
            <textarea
              id={`${uid}-request`}
              name="request"
              value={request}
              disabled={disabled}
              maxLength={1500}
              onChange={(event) => setRequest(event.target.value)}
              aria-invalid={Boolean(errors.request)}
              aria-describedby={errors.request ? `${uid}-request-error` : undefined}
              placeholder="Escreva com liberdade. Vamos orar por você."
              className={textareaClass}
            />
          </Field>

          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor={`${uid}-website`}>Não preencha este campo</label>
            <input
              id={`${uid}-website`}
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-stroke bg-surface-light/30 p-4">
            <Checkbox id={`${uid}-confidential`} checked={confidential} onChange={setConfidential}>
              Quero que meu pedido seja tratado de forma confidencial.
            </Checkbox>
            <Checkbox
              id={`${uid}-consent`}
              checked={consent}
              onChange={setConsent}
              invalid={Boolean(errors.consent)}
              describedBy={errors.consent ? `${uid}-consent-error` : undefined}
            >
              Autorizo o envio deste pedido à equipe de oração e li a{' '}
              <button
                type="button"
                onClick={openPrivacyModal}
                className="text-text underline underline-offset-4"
              >
                política de privacidade
              </button>
              .
            </Checkbox>
            {errors.consent && (
              <p id={`${uid}-consent-error`} role="alert" className="text-xs text-quad-red">
                {errors.consent}
              </p>
            )}
          </div>

          <GradientButton type="submit" size="lg" disabled={disabled} fullWidth>
            {disabled ? 'Enviando…' : 'Enviar pedido de oração'}
          </GradientButton>

          <p className="text-xs leading-relaxed text-muted">
            Nenhum pedido é publicado no site ou nas redes sociais. O conteúdo do seu pedido nunca é
            enviado a ferramentas de análise.
          </p>
        </>
      )}
    </form>
  )
}
