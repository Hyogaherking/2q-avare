import type { ChurchEvent } from '@/types'

/**
 * Eventos especiais da igreja.
 *
 * Deixe a lista vazia enquanto não houver eventos confirmados —
 * a seção exibe automaticamente apenas os cultos regulares.
 * Nunca cadastre eventos fictícios.
 *
 * Modelo de cadastro:
 * {
 *   id: 'culto-de-jovens-2026-09',
 *   title: 'Culto de Jovens',
 *   startsAt: '2026-09-12T19:30:00-03:00',
 *   endsAt: '2026-09-12T21:30:00-03:00',
 *   location: 'Rua Zico de Castro, 309 — Jardim Paulistano, Avaré',
 *   description: 'Uma noite de louvor e Palavra para a juventude.',
 *   audience: 'Jovens e adolescentes',
 *   image: '/media/eventos/jovens.webp',
 *   imageAlt: 'Jovens reunidos durante o louvor',
 * }
 */
export const events: readonly ChurchEvent[] = []

/** Eventos futuros, ordenados do mais próximo para o mais distante. */
export function getUpcomingEvents(now: Date = new Date()): ChurchEvent[] {
  return events
    .filter((event) => new Date(event.endsAt ?? event.startsAt).getTime() >= now.getTime())
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime())
}

/** Eventos já realizados, disponíveis para uma área de histórico. */
export function getPastEvents(now: Date = new Date()): ChurchEvent[] {
  return events
    .filter((event) => new Date(event.endsAt ?? event.startsAt).getTime() < now.getTime())
    .sort((a, b) => new Date(b.startsAt).getTime() - new Date(a.startsAt).getTime())
}
