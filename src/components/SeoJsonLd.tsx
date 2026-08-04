import { useEffect } from 'react'
import { church, addressFull, socialLinks } from '@/data/church'
import { services } from '@/data/services'
import { getUpcomingEvents } from '@/data/events'
import { env } from '@/lib/env'

const DAY_URI: Record<number, string> = {
  0: 'https://schema.org/Sunday',
  1: 'https://schema.org/Monday',
  2: 'https://schema.org/Tuesday',
  3: 'https://schema.org/Wednesday',
  4: 'https://schema.org/Thursday',
  5: 'https://schema.org/Friday',
  6: 'https://schema.org/Saturday',
}

const pad = (value: number): string => String(value).padStart(2, '0')

/** Injeta os dados estruturados Schema.org da igreja e dos eventos. */
export function SeoJsonLd(): null {
  useEffect(() => {
    const openingHours = services.map((service) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: DAY_URI[service.weekday],
      opens: `${pad(service.hour)}:${pad(service.minute)}`,
      closes: `${pad(Math.floor((service.hour * 60 + service.minute + service.durationMinutes) / 60) % 24)}:${pad(
        (service.minute + service.durationMinutes) % 60,
      )}`,
      name: service.name,
    }))

    const graph: Record<string, unknown>[] = [
      {
        '@type': ['Church', 'PlaceOfWorship', 'Organization'],
        '@id': `${env.siteUrl}/#igreja`,
        name: church.name,
        alternateName: church.shortName,
        url: env.siteUrl,
        description:
          'Igreja evangélica em Avaré — SP. Cultos às quartas-feiras, às 20h, e aos domingos, às 19h, no Jardim Paulistano.',
        parentOrganization: {
          '@type': 'Organization',
          name: church.denomination,
          url: church.denominationUrl,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: church.address.street,
          addressLocality: church.address.city,
          addressRegion: church.address.state,
          postalCode: church.address.postalCode,
          addressCountry: church.address.country,
        },
        areaServed: { '@type': 'City', name: church.address.city },
        openingHoursSpecification: openingHours,
        ...(socialLinks.length > 0
          ? { sameAs: socialLinks.filter((s) => s.id !== 'whatsapp').map((s) => s.url) }
          : {}),
        ...(env.phone ? { telephone: env.phone } : {}),
        ...(env.email ? { email: env.email } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${env.siteUrl}/#site`,
        url: env.siteUrl,
        name: church.name,
        inLanguage: 'pt-BR',
        publisher: { '@id': `${env.siteUrl}/#igreja` },
      },
      ...getUpcomingEvents().map((event) => ({
        '@type': 'Event',
        name: event.title,
        startDate: event.startsAt,
        ...(event.endsAt ? { endDate: event.endsAt } : {}),
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        description: event.description,
        location: {
          '@type': 'Place',
          name: church.name,
          address: addressFull,
        },
        organizer: { '@id': `${env.siteUrl}/#igreja` },
        isAccessibleForFree: true,
      })),
    ]

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
    document.head.appendChild(script)

    return () => {
      document.head.removeChild(script)
    }
  }, [])

  return null
}
