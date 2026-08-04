import { CalendarRange, Users } from 'lucide-react'
import { ministries } from '@/data/ministries'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder'
import { Reveal } from '@/components/ui/Reveal'
import { GradientLinkButton } from '@/components/ui/GradientButton'

/** Renderizada apenas quando existem ministérios cadastrados pela igreja. */
export function MinistriesSection(): JSX.Element | null {
  if (ministries.length === 0) return null

  return (
    <section id="ministerios" className="section" aria-labelledby="ministries-title">
      <div className="shell">
        <SectionHeader
          eyebrow="Servir juntos"
          title={
            <span id="ministries-title">
              Lugares para <span className="serif-accent">crescer</span> e servir.
            </span>
          }
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ministries.map((ministry, index) => (
            <li key={ministry.id} className="h-full">
              <Reveal
                delay={index * 0.07}
                className="group card flex h-full flex-col transition-colors duration-500 hover:border-white/18"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-stroke">
                  {ministry.image ? (
                    <img
                      src={ministry.image}
                      alt={ministry.imageAlt ?? ''}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                    />
                  ) : (
                    <MediaPlaceholder label={ministry.name} className="h-full" compact />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-text">{ministry.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{ministry.description}</p>
                  <dl className="mt-5 flex flex-col gap-2 text-sm text-text/80">
                    <div className="flex items-center gap-2.5">
                      <Users aria-hidden="true" className="h-4 w-4 text-quad-purple" />
                      <dt className="sr-only">Público</dt>
                      <dd>{ministry.audience}</dd>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <CalendarRange aria-hidden="true" className="h-4 w-4 text-quad-blue" />
                      <dt className="sr-only">Frequência</dt>
                      <dd>{ministry.schedule}</dd>
                    </div>
                  </dl>
                  {ministry.contactUrl && (
                    <div className="mt-6">
                      <GradientLinkButton href={ministry.contactUrl} size="sm" variant="secondary">
                        Falar com a equipe
                      </GradientLinkButton>
                    </div>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
