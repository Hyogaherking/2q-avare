import { useState } from 'react'
import { MapPin, MessageCircle, Navigation } from 'lucide-react'
import {
  addressLines,
  mapsDirectionsUrl,
  mapsEmbedUrl,
  mapsSearchUrl,
  whatsappLink,
  whatsappMessages,
} from '@/data/church'
import { scheduleLine } from '@/data/services'
import { track } from '@/lib/analytics'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { GradientLinkButton } from '@/components/ui/GradientButton'
import { Reveal } from '@/components/ui/Reveal'

export function LocationSection(): JSX.Element {
  const [mapLoaded, setMapLoaded] = useState(false)
  const whatsapp = whatsappLink(whatsappMessages.team)

  return (
    <section id="localizacao" className="section" aria-labelledby="location-title">
      <div className="shell">
        <SectionHeader
          eyebrow="Onde estamos"
          title={
            <span id="location-title">
              Estamos <span className="serif-accent">esperando</span> por você.
            </span>
          }
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="h-full">
            <div className="card flex h-full flex-col p-6 sm:p-8">
              <address className="not-italic">
                {addressLines.map((line, index) => (
                  <p
                    key={line}
                    className={index === 0 ? 'text-base font-medium text-text' : 'mt-1 text-sm text-muted'}
                  >
                    {line}
                  </p>
                ))}
              </address>

              <div className="mt-7 border-t border-stroke pt-6">
                <p className="eyebrow">Horários</p>
                <p className="mt-1.5 text-sm text-text/90">{scheduleLine}</p>
              </div>

              <div className="mt-auto flex flex-col gap-2.5 pt-8 sm:flex-row sm:flex-wrap">
                <GradientLinkButton
                  href={mapsSearchUrl}
                  size="sm"
                  variant="secondary"
                  icon={<MapPin aria-hidden="true" className="h-4 w-4" />}
                  iconPosition="left"
                  onClick={() => track('click_como_chegar', { origem: 'localizacao' })}
                >
                  Abrir no Google Maps
                </GradientLinkButton>
                <GradientLinkButton
                  href={mapsDirectionsUrl}
                  size="sm"
                  variant="secondary"
                  icon={<Navigation aria-hidden="true" className="h-4 w-4" />}
                  iconPosition="left"
                  onClick={() => track('click_como_chegar', { origem: 'localizacao_rota' })}
                >
                  Traçar rota
                </GradientLinkButton>
                {whatsapp && (
                  <GradientLinkButton
                    href={whatsapp}
                    size="sm"
                    variant="secondary"
                    icon={<MessageCircle aria-hidden="true" className="h-4 w-4" />}
                    iconPosition="left"
                    onClick={() => track('click_whatsapp', { origem: 'localizacao' })}
                  >
                    Falar pelo WhatsApp
                  </GradientLinkButton>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-stroke bg-surface lg:aspect-auto lg:h-full lg:min-h-[380px]">
              {mapLoaded ? (
                <iframe
                  title="Mapa com a localização da 2ª Igreja do Evangelho Quadrangular de Avaré"
                  src={mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0 grayscale-[0.35] contrast-[1.05]"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setMapLoaded(true)}
                  className="group absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center"
                  aria-label="Carregar o mapa interativo"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 opacity-60"
                    style={{
                      background:
                        'radial-gradient(90% 70% at 30% 20%, rgba(50,141,193,.24) 0%, transparent 60%), radial-gradient(90% 70% at 75% 85%, rgba(118,80,163,.24) 0%, transparent 60%)',
                    }}
                  />
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-black/40 backdrop-blur-sm transition-colors group-hover:bg-black/60">
                    <MapPin aria-hidden="true" className="h-6 w-6 text-text" />
                  </span>
                  <span className="relative max-w-xs text-sm text-text/85">
                    Toque para carregar o mapa. Assim o site abre mais rápido para todo mundo.
                  </span>
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
