import { Facebook, Instagram, MessageCircle, Youtube, type LucideIcon } from 'lucide-react'
import { addressLine, church, socialLinks, whatsappLink, whatsappMessages } from '@/data/church'
import { scheduleLine } from '@/data/services'
import { env } from '@/lib/env'
import { track } from '@/lib/analytics'
import { useSiteUI } from '@/lib/site-ui'
import { asset } from '@/lib/utils'
import { GradientButton, GradientLinkButton } from '@/components/ui/GradientButton'
import { VideoBackground } from '@/components/ui/VideoBackground'
import { Marquee } from '@/components/ui/Marquee'
import { Logo } from '@/components/ui/Logo'

const MARQUEE = ['JESUS SALVA', 'JESUS CURA', 'JESUS BATIZA', 'JESUS VOLTARÁ'] as const

const SOCIAL_ICONS: Record<string, LucideIcon> = {
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  whatsapp: MessageCircle,
}

export function FooterVideo(): JSX.Element {
  const { openVisitModal, openPrivacyModal } = useSiteUI()
  const whatsapp = whatsappLink(whatsappMessages.team)
  const year = new Date().getFullYear()

  return (
    <footer className="grain relative overflow-hidden border-t border-stroke">
      <VideoBackground
        src={asset('/media/footer-culto.mp4')}
        poster={asset('/media/footer-poster.jpg')}
        placeholderLabel="Vídeo da igreja reunida em adoração"
        placeholderHint="/public/media/footer-culto.mp4"
        overlayOpacity={0.78}
        className="opacity-70"
      />

      <div className="relative z-10">
        <div className="border-b border-white/[0.07] py-10">
          <Marquee items={MARQUEE} />
        </div>

        <div className="shell py-20 sm:py-24">
          <h2 className="display max-w-3xl text-[2rem] leading-[1.1] sm:text-[2.9rem] lg:text-[3.4rem]">
            Talvez seu novo começo esteja a uma{' '}
            <span className="serif-accent">visita</span> de distância.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Venha conhecer nossa igreja, ouvir uma mensagem de esperança e descobrir mais sobre
            Jesus.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <GradientButton
              size="lg"
              onClick={() => {
                track('cta_planejar_visita', { origem: 'footer' })
                openVisitModal()
              }}
            >
              Planejar minha visita
            </GradientButton>
            {whatsapp ? (
              <GradientLinkButton
                href={whatsapp}
                size="lg"
                variant="secondary"
                onClick={() => track('click_whatsapp', { origem: 'footer' })}
              >
                Falar com nossa equipe
              </GradientLinkButton>
            ) : (
              <GradientLinkButton href="#localizacao" external={false} size="lg" variant="secondary">
                Como chegar
              </GradientLinkButton>
            )}
          </div>
        </div>

        <div className="shell border-t border-white/[0.07] py-10">
          <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
            <div className="max-w-sm">
              <span className="flex items-center gap-2.5">
                <Logo />
                <span className="text-sm font-medium tracking-tight">{church.shortName}</span>
              </span>
              <p className="mt-4 text-sm leading-relaxed text-muted">{church.name}</p>
              <p className="mt-2 text-sm text-muted">{addressLine}</p>
              <p className="mt-1 text-sm text-muted">CEP {church.address.postalCode}</p>
              <p className="mt-3 text-sm text-text/80">{scheduleLine}</p>
            </div>

            <div className="flex flex-col gap-6 sm:flex-row sm:gap-14">
              <nav aria-label="Redes sociais">
                <p className="eyebrow">Onde nos encontrar</p>
                {socialLinks.length > 0 ? (
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {socialLinks.map((social) => {
                      const Icon = SOCIAL_ICONS[social.id] ?? MessageCircle
                      return (
                        <li key={social.id}>
                          <a
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                              track(
                                social.id === 'whatsapp' ? 'click_whatsapp' : 'click_rede_social',
                                { rede: social.id },
                              )
                            }
                            className="inline-flex min-h-[36px] items-center gap-2.5 text-sm text-muted transition-colors hover:text-text"
                          >
                            <Icon aria-hidden="true" className="h-4 w-4" />
                            {social.label}
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <p className="mt-4 max-w-[22ch] text-sm text-muted">
                    Links das redes sociais ainda não configurados no arquivo <code>.env</code>.
                  </p>
                )}
              </nav>

              <div>
                <p className="eyebrow">Informações</p>
                <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                  <li>
                    <button
                      type="button"
                      onClick={openPrivacyModal}
                      className="min-h-[36px] text-muted transition-colors hover:text-text"
                    >
                      Política de privacidade
                    </button>
                  </li>
                  {env.liveStreamUrl && (
                    <li>
                      <a
                        href={env.liveStreamUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[36px] text-muted transition-colors hover:text-text"
                      >
                        Assistir à transmissão
                      </a>
                    </li>
                  )}
                  <li>
                    <a
                      href={church.denominationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[36px] text-muted transition-colors hover:text-text"
                    >
                      Igreja do Evangelho Quadrangular
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.07] pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {church.name}. Todos os direitos reservados.
            </p>
            <p>Feito com cuidado para servir à nossa cidade.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
