import { useMemo, useState } from 'react'
import { CalendarDays, Clock, MapPin, Share2, Users } from 'lucide-react'
import { getUpcomingEvents } from '@/data/events'
import { services, scheduleLine } from '@/data/services'
import { addressLine, church } from '@/data/church'
import { env } from '@/lib/env'
import { track } from '@/lib/analytics'
import { shareOrCopy } from '@/lib/share'
import { WEEKDAY_NAMES } from '@/lib/schedule'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder'
import { Reveal } from '@/components/ui/Reveal'
import { GradientLinkButton } from '@/components/ui/GradientButton'
import type { ChurchEvent } from '@/types'

const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  timeZone: church.timezone,
  day: '2-digit',
  month: 'long',
  year: 'numeric',
})

const timeFormatter = new Intl.DateTimeFormat('pt-BR', {
  timeZone: church.timezone,
  hour: '2-digit',
  minute: '2-digit',
})

function EventCard({ event }: { event: ChurchEvent }): JSX.Element {
  const [feedback, setFeedback] = useState<string | null>(null)
  const start = new Date(event.startsAt)

  const handleShare = async (): Promise<void> => {
    track('click_compartilhar', { evento: event.id })
    const result = await shareOrCopy({
      title: event.title,
      text: `${event.title} — ${dateFormatter.format(start)}, às ${timeFormatter.format(start)}\n${event.location}`,
      url: env.siteUrl,
    })
    if (result !== 'shared') {
      setFeedback(result === 'copied' ? 'Convite copiado.' : 'Não foi possível compartilhar.')
      window.setTimeout(() => setFeedback(null), 4000)
    }
  }

  return (
    <article className="group card flex h-full flex-col transition-colors duration-500 hover:border-white/18">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-stroke">
        {event.image ? (
          <img
            src={event.image}
            alt={event.imageAlt ?? ''}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
          />
        ) : (
          <MediaPlaceholder label={event.title} className="h-full" compact />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="display text-2xl">{event.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{event.description}</p>

        <dl className="mt-5 flex flex-col gap-2 text-sm text-text/80">
          <div className="flex items-center gap-2.5">
            <CalendarDays aria-hidden="true" className="h-4 w-4 text-quad-yellow" />
            <dt className="sr-only">Data</dt>
            <dd>{dateFormatter.format(start)}</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock aria-hidden="true" className="h-4 w-4 text-quad-red" />
            <dt className="sr-only">Horário</dt>
            <dd>{timeFormatter.format(start)}</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin aria-hidden="true" className="h-4 w-4 text-quad-blue" />
            <dt className="sr-only">Local</dt>
            <dd>{event.location}</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <Users aria-hidden="true" className="h-4 w-4 text-quad-purple" />
            <dt className="sr-only">Público</dt>
            <dd>{event.audience}</dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {event.detailsUrl && (
            <GradientLinkButton
              href={event.detailsUrl}
              size="sm"
              variant="secondary"
              onClick={() => track('click_evento', { evento: event.id })}
            >
              Ver detalhes
            </GradientLinkButton>
          )}
          <button
            type="button"
            onClick={() => void handleShare()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 text-sm text-text transition-colors hover:bg-white/[0.09]"
          >
            <Share2 aria-hidden="true" className="h-4 w-4" />
            Compartilhar
          </button>
        </div>
        <p aria-live="polite" className="mt-2 min-h-[1.1rem] text-xs text-muted">
          {feedback}
        </p>
      </div>
    </article>
  )
}

export function EventsSection(): JSX.Element {
  const upcoming = useMemo(() => getUpcomingEvents(), [])

  return (
    <section id="eventos" className="section" aria-labelledby="events-title">
      <div className="shell">
        <SectionHeader
          eyebrow="Agenda"
          title={
            <span id="events-title">
              Próximos <span className="serif-accent">encontros</span>.
            </span>
          }
          description={
            upcoming.length === 0
              ? 'No momento nossa agenda tem os cultos regulares. Quando houver um evento especial, ele aparecerá aqui.'
              : undefined
          }
        />

        {upcoming.length > 0 ? (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((event, index) => (
              <Reveal key={event.id} delay={index * 0.07} className="h-full">
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        ) : (
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {services.map((service, index) => (
              <li key={service.id} className="h-full">
                <Reveal delay={index * 0.08} className="card flex h-full flex-col p-6">
                  <p className="eyebrow">
                    {WEEKDAY_NAMES[service.weekday].charAt(0).toUpperCase() +
                      WEEKDAY_NAMES[service.weekday].slice(1)}
                  </p>
                  <h3 className="display mt-3 text-2xl">{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
                  <dl className="mt-5 flex flex-col gap-2 text-sm text-text/80">
                    <div className="flex items-center gap-2.5">
                      <Clock aria-hidden="true" className="h-4 w-4 text-quad-yellow" />
                      <dt className="sr-only">Horário</dt>
                      <dd>{service.timeLabel}</dd>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MapPin aria-hidden="true" className="h-4 w-4 text-quad-blue" />
                      <dt className="sr-only">Local</dt>
                      <dd>{addressLine}</dd>
                    </div>
                  </dl>
                </Reveal>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-8 text-sm text-muted">Cultos regulares: {scheduleLine}.</p>
      </div>
    </section>
  )
}
