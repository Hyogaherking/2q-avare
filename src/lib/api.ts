import { supabase } from './supabase'
import type { PrayerRequestPayload, SubmitResult, VisitRequestPayload } from '@/types'

async function insert(
  table: 'prayer_requests' | 'visit_requests',
  row: Record<string, unknown>,
): Promise<SubmitResult> {
  // Sem Supabase configurado usamos o modo simulado, útil em desenvolvimento.
  if (!supabase) {
    if (import.meta.env.DEV) {
      await new Promise((resolve) => setTimeout(resolve, 900))
      return { ok: true, message: 'Envio simulado (Supabase não configurado — veja docs/PAINEL-ADMINISTRATIVO.md).' }
    }
    return {
      ok: false,
      message: 'O envio ainda não está configurado. Por favor, fale conosco pelo WhatsApp.',
    }
  }

  const { error } = await supabase.from(table).insert(row)

  if (error) {
    return {
      ok: false,
      message: 'Não conseguimos enviar sua mensagem agora. Tente novamente em instantes.',
    }
  }

  return { ok: true, message: 'Mensagem enviada.' }
}

export function submitVisitRequest(payload: VisitRequestPayload): Promise<SubmitResult> {
  return insert('visit_requests', {
    name: payload.name,
    whatsapp: payload.whatsapp ?? null,
    visit_date: payload.visitDate ?? null,
    people_count: payload.peopleCount,
    bringing_children: payload.bringingChildren,
    notes: payload.notes ?? null,
    consent: payload.consent,
  })
}

export function submitPrayerRequest(payload: PrayerRequestPayload): Promise<SubmitResult> {
  return insert('prayer_requests', {
    name: payload.name ?? null,
    whatsapp: payload.whatsapp ?? null,
    request: payload.request,
    confidential: payload.confidential,
    consent: payload.consent,
  })
}
