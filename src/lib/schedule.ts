import type { NextServiceInfo, NextServiceStatus, Service } from '@/types'

export const CHURCH_TIMEZONE = 'America/Sao_Paulo'

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6,
}

export const WEEKDAY_NAMES = [
  'domingo', 'segunda-feira', 'terça-feira', 'quarta-feira',
  'quinta-feira', 'sexta-feira', 'sábado',
] as const

interface ZonedParts {
  year: number
  month: number
  day: number
  hour: number
  minute: number
  second: number
  weekday: number
}

const partsFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: CHURCH_TIMEZONE,
  hour12: false,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  weekday: 'short',
})

/** Converte um instante para as partes civis no fuso da igreja. */
export function getZonedParts(date: Date): ZonedParts {
  const parts = partsFormatter.formatToParts(date)
  const get = (type: Intl.DateTimeFormatPartTypes): string =>
    parts.find((p) => p.type === type)?.value ?? '0'

  const hour = Number(get('hour'))

  return {
    year: Number(get('year')),
    month: Number(get('month')),
    day: Number(get('day')),
    hour: hour === 24 ? 0 : hour,
    minute: Number(get('minute')),
    second: Number(get('second')),
    weekday: WEEKDAY_INDEX[get('weekday')] ?? 0,
  }
}

function zoneOffsetMs(date: Date): number {
  const p = getZonedParts(date)
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second)
  return asUtc - date.getTime()
}

/** Constrói o instante UTC correspondente a uma data/hora civil no fuso da igreja. */
export function zonedToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
): Date {
  const guess = Date.UTC(year, month - 1, day, hour, minute)
  const offset = zoneOffsetMs(new Date(guess))
  return new Date(guess - offset)
}

function addCivilDays(
  base: Pick<ZonedParts, 'year' | 'month' | 'day'>,
  days: number,
): { year: number; month: number; day: number } {
  const shifted = new Date(Date.UTC(base.year, base.month - 1, base.day + days))
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
  }
}

function buildMessage(
  service: Service,
  status: NextServiceStatus,
  daysUntil: number,
): string {
  switch (status) {
    case 'live':
      return `Nosso culto está acontecendo agora. Você ainda pode vir.`
    case 'today':
      return `Nosso próximo encontro é hoje, às ${service.timeLabel}.`
    case 'tomorrow':
      return `Nosso próximo encontro é amanhã, às ${service.timeLabel}.`
    default:
      return daysUntil === 1
        ? `Falta 1 dia para o próximo culto: ${WEEKDAY_NAMES[service.weekday]}, às ${service.timeLabel}.`
        : `Faltam ${daysUntil} dias para o próximo culto: ${WEEKDAY_NAMES[service.weekday]}, às ${service.timeLabel}.`
  }
}

function buildShortLabel(service: Service, status: NextServiceStatus): string {
  if (status === 'live') return 'Acontecendo agora'
  if (status === 'today') return `Hoje, ${service.timeLabel}`
  if (status === 'tomorrow') return `Amanhã, ${service.timeLabel}`
  const name = WEEKDAY_NAMES[service.weekday]
  return `${name.charAt(0).toUpperCase()}${name.slice(1)}, ${service.timeLabel}`
}

/**
 * Descobre qual é o próximo culto considerando o dia e a hora atuais
 * no fuso `America/Sao_Paulo`.
 */
export function getNextService(
  services: readonly Service[],
  now: Date = new Date(),
): NextServiceInfo | null {
  if (services.length === 0) return null

  const nowParts = getZonedParts(now)
  const nowMinutes = nowParts.hour * 60 + nowParts.minute

  let best: NextServiceInfo | null = null

  for (const service of services) {
    const startMinutes = service.hour * 60 + service.minute
    const endMinutes = startMinutes + service.durationMinutes

    for (let offset = 0; offset <= 7; offset += 1) {
      const weekday = (nowParts.weekday + offset) % 7
      if (weekday !== service.weekday) continue
      // Hoje, mas o culto já terminou: procura na próxima semana.
      if (offset === 0 && nowMinutes >= endMinutes) continue

      const civil = addCivilDays(nowParts, offset)
      const startsAt = zonedToUtc(civil.year, civil.month, civil.day, service.hour, service.minute)
      const endsAt = new Date(startsAt.getTime() + service.durationMinutes * 60_000)

      const isLive = offset === 0 && nowMinutes >= startMinutes && nowMinutes < endMinutes
      const status: NextServiceStatus = isLive
        ? 'live'
        : offset === 0
          ? 'today'
          : offset === 1
            ? 'tomorrow'
            : 'upcoming'

      const candidate: NextServiceInfo = {
        service,
        startsAt,
        endsAt,
        status,
        daysUntil: offset,
        message: buildMessage(service, status, offset),
        shortLabel: buildShortLabel(service, status),
      }

      if (!best || candidate.startsAt.getTime() < best.startsAt.getTime()) {
        best = candidate
      }
      break
    }
  }

  return best
}

/** Próxima ocorrência de um culto específico (usado no botão de calendário). */
export function getNextOccurrence(service: Service, now: Date = new Date()): Date {
  const info = getNextService([service], now)
  return info ? info.startsAt : now
}
