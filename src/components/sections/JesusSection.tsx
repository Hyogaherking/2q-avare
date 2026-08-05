import { motion } from 'framer-motion'
import { Check, HandHeart, MessageCircle } from 'lucide-react'
import { gospelSteps } from '@/data/beliefs'
import { whatsappLink, whatsappMessages } from '@/data/church'
import { track } from '@/lib/analytics'
import { asset, scrollToSection } from '@/lib/utils'
import { GradientButton, GradientLinkButton } from '@/components/ui/GradientButton'
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { AnimatedBorder } from '@/components/ui/AnimatedBorder'

const jesusImage = asset('/media/jesus.jpg')

export function JesusSection(): JSX.Element {
  const whatsapp = whatsappLink(whatsappMessages.jesus)

  return (
    <section id="conheca-jesus" className="section" aria-labelledby="jesus-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] glow-soft"
      />

      <div className="shell relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeader
            eyebrow="Uma nova história"
            title={
              <span id="jesus-title">
                Jesus ainda <span className="serif-accent">transforma</span> vidas.
              </span>
            }
          />

          <div className="mt-7 flex max-w-xl flex-col gap-5 text-base leading-relaxed text-muted sm:text-lg">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.7, delay: 0.05 }}
            >
              Talvez você esteja procurando paz, direção, cura, esperança ou simplesmente um lugar
              para recomeçar.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.7, delay: 0.12 }}
            >
              A mensagem do evangelho é que Deus ama você. Jesus Cristo veio para nos reconciliar
              com Deus, oferecer perdão e nos dar uma nova vida.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.7, delay: 0.19 }}
            >
              Você não precisa caminhar sozinho. Estamos aqui para ouvir, orar e apresentar a você o
              amor de Jesus.
            </motion.p>
          </div>

          <ol className="mt-10 flex flex-col gap-3">
            {gospelSteps.map((step, index) => (
              <motion.li
                key={step.id}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-4 rounded-xl border border-stroke/70 bg-surface/40 px-4 py-3.5"
              >
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04]"
                >
                  <Check className="h-3.5 w-3.5 text-quad-yellow" />
                </span>
                <span className="text-[0.95rem] text-text/90">
                  <span className="mr-2 font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {step.title}
                </span>
              </motion.li>
            ))}
          </ol>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {whatsapp ? (
              <GradientLinkButton
                href={whatsapp}
                size="lg"
                icon={<MessageCircle aria-hidden="true" className="h-4 w-4" />}
                iconPosition="left"
                onClick={() => track('click_whatsapp', { origem: 'secao_jesus' })}
              >
                Quero conversar com alguém
              </GradientLinkButton>
            ) : (
              <GradientButton
                size="lg"
                icon={<MessageCircle aria-hidden="true" className="h-4 w-4" />}
                iconPosition="left"
                onClick={() => scrollToSection('localizacao')}
              >
                Quero conversar com alguém
              </GradientButton>
            )}
            <GradientButton
              size="lg"
              variant="secondary"
              icon={<HandHeart aria-hidden="true" className="h-4 w-4" />}
              iconPosition="left"
              onClick={() => scrollToSection('oracao')}
            >
              Preciso de oração
            </GradientButton>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <AnimatedBorder rounded="rounded-3xl" always>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-stroke bg-surface">
              {jesusImage ? (
                <img
                  src={jesusImage}
                  alt="Momento de oração e entrega durante um culto"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <MediaPlaceholder
                  label="Momento de oração e entrega durante um culto"
                  hint="/public/media/jesus.webp"
                  className="h-full"
                  position="top"
                  compact
                />
              )}
              <figcaption className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7">
                <blockquote className="display text-lg leading-snug text-text sm:text-2xl">
                  “Vinde a mim, todos os que estais cansados e sobrecarregados, e eu vos aliviarei.”
                </blockquote>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">Mateus 11.28</p>
              </figcaption>
            </div>
          </AnimatedBorder>
        </motion.div>
      </div>
    </section>
  )
}
