import { env } from './env'
import type { PrayerRequestPayload, SubmitResult, VisitRequestPayload } from '@/types'

const TIMEOUT_MS = 12_000

async function post<T extends object>(path: string, payload: T): Promise<SubmitResult> {
  // Sem endpoint configurado usamos o modo simulado, útil em desenvolvimento.
  if (!env.apiUrl) {
    if (import.meta.env.DEV) {
      await new Promise((resolve) => setTimeout(resolve, 900))
      return { ok: true, message: 'Envio simulado (VITE_API_URL não configurada).' }
    }
    return {
      ok: false,
      message: 'O envio ainda não está configurado. Por favor, fale conosco pelo WhatsApp.',
    }
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const response = await fetch(`${env.apiUrl.replace(/\/$/, '')}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    if (!response.ok) {
      return {
        ok: false,
        message:
          response.status === 429
            ? 'Muitas tentativas em pouco tempo. Aguarde alguns instantes e tente novamente.'
            : 'Não conseguimos enviar sua mensagem agora. Tente novamente em instantes.',
      }
    }

    return { ok: true, message: 'Mensagem enviada.' }
  } catch (error) {
    const aborted = error instanceof DOMException && error.name === 'AbortError'
    return {
      ok: false,
      message: aborted
        ? 'O envio demorou mais do que o esperado. Verifique sua conexão e tente novamente.'
        : 'Não conseguimos enviar sua mensagem agora. Tente novamente em instantes.',
    }
  } finally {
    clearTimeout(timer)
  }
}

export function submitVisitRequest(payload: VisitRequestPayload): Promise<SubmitResult> {
  return post('/visita', payload)
}

export function submitPrayerRequest(payload: PrayerRequestPayload): Promise<SubmitResult> {
  return post('/oracao', payload)
}
