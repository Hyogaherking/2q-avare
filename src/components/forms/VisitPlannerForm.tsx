import { useId, useRef, useState, type FormEvent } from 'react'
import { submitVisitRequest } from '@/lib/api'
import { track } from '@/lib/analytics'
import { formatBrPhone, isValidBrPhone, onlyDigits, todayIsoDate } from '@/lib/utils'
import { useSiteUI } from '@/lib/site-ui'
import { GradientButton } from '@/components/ui/GradientButton'
import { Field, inputClass, textareaClass } from './Field'
import { Checkbox } from './Checkbox'
import { FormStatus } from './FormStatus'
import type { SubmitStatus, VisitRequestPayload } from '@/types'

interface Errors {
  name?: string
  whatsapp?: string
  peopleCount?: string
  consent?: string
}

const SUCCESS = 'Recebemos sua mensagem. Será uma alegria receber você e sua família!'

export function VisitPlannerForm(): JSX.Element {
  const uid = useId()
  const { openPrivacyModal } = useSiteUI()
  const submittingRef = useRef(false)

  const [name, setName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [visitDate, setVisitDate] = useState('')
  const [peopleCount, setPeopleCount] = useState('1')
  const [children, setChildren] = useState(false)
  const [notes, setNotes] = useState('')
  const [consent, setConsent] = useState(false)
  const [honeypot, setHoneypot] = useState('')

  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const validate = (): Errors => {
    const next: Errors = {}
    if (name.trim().length < 2) next.name = 'Conte-nos como podemos chamar você.'
    if (whatsapp.trim() && !isValidBrPhone(whatsapp)) {
      next.whatsapp = 'Confira o número: use DDD + número.'
    }
    const count = Number(peopleCount)
    if (!Number.isInteger(count) || count < 1 || count > 50) {
      next.peopleCount = 'Informe um número entre 1 e 50.'
    }
    if (!consent) next.consent = 'Precisamos do seu consentimento para entrar em contato.'
    return next
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault()
    if (submittingRef.current || status === 'submitting') return

    // Campo oculto: se preenchido, provavelmente é um robô.
    if (honeypot.trim().length > 0) return

    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    submittingRef.current = true
    setStatus('submitting')

    const payload: VisitRequestPayload = {
      name: name.trim(),
      whatsapp: whatsapp.trim() ? onlyDigits(whatsapp) : undefined,
      visitDate: visitDate || undefined,
      peopleCount: Number(peopleCount),
      bringingChildren: children,
      notes: notes.trim() || undefined,
      consent: true,
    }

    const result = await submitVisitRequest(payload)
    submittingRef.current = false

    if (result.ok) {
      setStatus('success')
      track('form_visita_enviado')
      setName('')
      setWhatsapp('')
      setVisitDate('')
      setPeopleCount('1')
      setChildren(false)
      setNotes('')
      setConsent(false)
    } else {
      setStatus('error')
      setErrorMessage(result.message)
    }
  }

  const disabled = status === 'submitting'

  return (
    <form onSubmit={(event) => void handleSubmit(event)} noValidate className="flex flex-col gap-5">
      <p className="text-sm leading-relaxed text-muted">
        Preencha apenas o que se sentir confortável em compartilhar. Nossa equipe poderá entrar em
        contato para ajudar em sua primeira visita.
      </p>

      <FormStatus status={status} successMessage={SUCCESS} errorMessage={errorMessage} />

      {status !== 'success' && (
        <>
          <Field id={`${uid}-name`} label="Nome" error={errors.name}>
            <input
              id={`${uid}-name`}
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              disabled={disabled}
              onChange={(event) => setName(event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${uid}-name-error` : undefined}
              placeholder="Como podemos chamar você?"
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

          <div className="grid gap-5 sm:grid-cols-2">
            <Field id={`${uid}-date`} label="Data que pretende visitar" optional>
              <input
                id={`${uid}-date`}
                name="visitDate"
                type="date"
                min={todayIsoDate()}
                value={visitDate}
                disabled={disabled}
                onChange={(event) => setVisitDate(event.target.value)}
                className={inputClass}
              />
            </Field>

            <Field id={`${uid}-people`} label="Quantas pessoas" error={errors.peopleCount}>
              <input
                id={`${uid}-people`}
                name="peopleCount"
                type="number"
                inputMode="numeric"
                min={1}
                max={50}
                value={peopleCount}
                disabled={disabled}
                onChange={(event) => setPeopleCount(event.target.value)}
                aria-invalid={Boolean(errors.peopleCount)}
                aria-describedby={errors.peopleCount ? `${uid}-people-error` : undefined}
                className={inputClass}
              />
            </Field>
          </div>

          <fieldset className="flex flex-col gap-3" disabled={disabled}>
            <legend className="text-sm font-medium text-text">Levará crianças?</legend>
            <div className="flex gap-2">
              {[
                { value: true, label: 'Sim' },
                { value: false, label: 'Não' },
              ].map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setChildren(option.value)}
                  aria-pressed={children === option.value}
                  className={`min-h-[44px] flex-1 rounded-xl border px-4 text-sm transition-colors ${
                    children === option.value
                      ? 'border-white/25 bg-white/[0.09] text-text'
                      : 'border-stroke bg-surface-light/40 text-muted hover:text-text'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          <Field
            id={`${uid}-notes`}
            label="Existe algo que podemos fazer para receber você melhor?"
            optional
          >
            <textarea
              id={`${uid}-notes`}
              name="notes"
              value={notes}
              disabled={disabled}
              maxLength={800}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Fique à vontade para escrever, ou deixe em branco."
              className={textareaClass}
            />
          </Field>

          {/* Campo honeypot: invisível para pessoas, atrativo para robôs. */}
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

          <div>
            <Checkbox
              id={`${uid}-consent`}
              checked={consent}
              onChange={setConsent}
              invalid={Boolean(errors.consent)}
              describedBy={errors.consent ? `${uid}-consent-error` : undefined}
            >
              Autorizo o contato da equipe da igreja e li a{' '}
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
              <p id={`${uid}-consent-error`} role="alert" className="mt-1.5 text-xs text-quad-red">
                {errors.consent}
              </p>
            )}
          </div>

          <GradientButton type="submit" size="lg" disabled={disabled} fullWidth>
            {disabled ? 'Enviando…' : 'Quero visitar'}
          </GradientButton>

          <p className="text-xs leading-relaxed text-muted">
            Seus dados são usados apenas para receber você bem. Não compartilhamos suas informações
            com terceiros.
          </p>
        </>
      )}
    </form>
  )
}
