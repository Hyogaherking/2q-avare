import { CalendarPlus, MapPin, Share2 } from 'lucide-react'
import { useState } from 'react'
import { addressFull, mapsDirectionsUrl, shareInvite, church } from '@/data/church'
import { buildGoogleCalendarUrl, downloadIcs, type CalendarEventInput } from '@/lib/calendar'
import { getNextOccurrence } from '@/lib/schedule'
import { shareOrCopy } from '@/lib/share'
import { track } from '@/lib/analytics'
import { env } from '@/lib/env'
import { cn } from '@/lib/utils'
import { AnimatedBorder } from '@/components/ui/AnimatedBorder'
import type { NextServiceInfo, Service } from '@/types'

interface Props {
  service: Service
  next: NextServiceInfo | null
}

const RRULE: Record<number, string> = {
  0: 'FREQ=WEEKLY;BYDAY=SU',
  3: 'FREQ=WEEKLY;BYDAY=WE',
}

export function NextServiceCard({ service, next }: Props): JSX.Element {
  const [shareFeedback, setShareFeedback] = useState<string | null>(null)
  const isNext = next?.service.id === service.id
  const startsAt = isNext && next ? next.startsAt : getNextOccurrence(service)
  const endsAt = new Date(startsAt.getTime() + service.durationMinutes * 60_000)

  const calendarEvent: CalendarEventInput = {
    title: `${service.name} — ${church.shortName}`,
    description: `${service.description}\n\n${church.name}`,
    location: addressFull,
    startsAt,
    endsAt,
    recurrence: RRULE[service.weekday],
  }

  const handleShare = async (): Promise<void> => {
    track('click_compartilhar', { culto: service.id })
    const result = await shareOrCopy({
      title: church.name,
      text: shareInvite,
      url: env.siteUrl,
    })
    if (result === 'copied') setShareFeedback('Convite copiado para a área de transferência.')
    else if (result === 'failed') setShareFeedback('Não foi possível compartilhar agora.')
    else setShareFeedback(null)
    if (result !== 'shared') window.setTimeout(() => setShareFeedback(null), 4000)
  }

  const handleCalendar = (): void => {
    track('click_calendario', { culto: service.id })
    window.open(buildGoogleCalendarUrl(calendarEvent), '_blank', 'noopener,noreferrer')
  }

  return (
    <AnimatedBorder rounded="rounded-3xl" always={isNext} className="h-full">
      <article
        className={cn(
          'flex h-full flex-col rounded-3xl border bg-surface/60 p-6 backdrop-blur-sm transition-colors duration-500 sm:p-8',
          isNext ? 'border-white/15 bg-surface/80' : 'border-stroke',
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            {isNext && (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-[0.62rem] uppercase tracking-[0.18em] text-text/85">
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-1.5 w-1.5 rounded-full',
                    next?.status === 'live' ? 'bg-quad-red' : 'bg-quad-yellow',
                  )}
                />
                {next?.status === 'live' ? 'Acontecendo agora' : 'Próximo culto'}
              </span>
            )}
            <h3 className="display mt-4 text-2xl sm:text-3xl">{service.name}</h3>
          </div>
          <p className="display shrink-0 text-3xl text-text/70 sm:text-4xl">{service.timeLabel}</p>
        </div>

        <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{service.description}</p>

        {isNext && next && <p className="mt-4 text-sm text-text/80">{next.message}</p>}

        <div className="mt-auto flex flex-wrap gap-2 pt-8">
          <button
            type="button"
            onClick={handleCalendar}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 text-sm text-text transition-colors hover:bg-white/[0.09]"
          >
            <CalendarPlus aria-hidden="true" className="h-4 w-4" />
            Adicionar ao calendário
          </button>
          <button
            type="button"
            onClick={() => downloadIcs(calendarEvent, `${service.id}-2q-avare.ics`)}
            className="inline-flex min-h-[44px] items-center rounded-full border border-white/12 bg-white/[0.04] px-4 text-sm text-text transition-colors hover:bg-white/[0.09]"
          >
            .ics
          </button>
          <a
            href={mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('click_como_chegar', { origem: 'card_culto' })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 text-sm text-text transition-colors hover:bg-white/[0.09]"
          >
            <MapPin aria-hidden="true" className="h-4 w-4" />
            Como chegar
          </a>
          <button
            type="button"
            onClick={() => void handleShare()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 text-sm text-text transition-colors hover:bg-white/[0.09]"
          >
            <Share2 aria-hidden="true" className="h-4 w-4" />
            Compartilhar convite
          </button>
        </div>

        <p aria-live="polite" className="mt-3 min-h-[1.25rem] text-xs text-muted">
          {shareFeedback}
        </p>
      </article>
    </AnimatedBorder>
  )
}
