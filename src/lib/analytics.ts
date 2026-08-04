/**
 * Camada fina de analytics.
 *
 * Regras rígidas:
 * - Só dispara depois do consentimento de cookies.
 * - Nunca envia nome, telefone, e-mail ou o conteúdo de um pedido de oração.
 * - Só aceita propriedades escalares previamente conhecidas.
 */

export type AnalyticsEvent =
  | 'cta_conhecer_jesus'
  | 'cta_planejar_visita'
  | 'form_visita_enviado'
  | 'form_oracao_enviado'
  | 'click_whatsapp'
  | 'click_como_chegar'
  | 'click_evento'
  | 'click_rede_social'
  | 'click_compartilhar'
  | 'click_calendario'

type SafeProps = Record<string, string | number | boolean>

interface PlausibleWindow extends Window {
  plausible?: (event: string, options?: { props: SafeProps }) => void
}

const CONSENT_KEY = '2q-cookie-consent'

export function hasAnalyticsConsent(): boolean {
  try {
    return localStorage.getItem(CONSENT_KEY) === 'accepted'
  } catch {
    return false
  }
}

export function setAnalyticsConsent(accepted: boolean): void {
  try {
    localStorage.setItem(CONSENT_KEY, accepted ? 'accepted' : 'declined')
  } catch {
    // Armazenamento indisponível: seguimos sem analytics.
  }
}

export function getStoredConsent(): 'accepted' | 'declined' | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY)
    return value === 'accepted' || value === 'declined' ? value : null
  } catch {
    return null
  }
}

export function track(event: AnalyticsEvent, props?: SafeProps): void {
  if (!hasAnalyticsConsent()) return
  const w = window as PlausibleWindow
  if (typeof w.plausible === 'function') {
    w.plausible(event, props ? { props } : undefined)
  }
}
