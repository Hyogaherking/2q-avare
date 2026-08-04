import { motion } from 'framer-motion'
import { ArrowUpRight, Cross, Flame, HeartPulse, Sunrise, type LucideIcon } from 'lucide-react'
import { beliefs } from '@/data/beliefs'
import { church } from '@/data/church'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { GradientLinkButton } from '@/components/ui/GradientButton'
import type { Belief, QuadColor } from '@/types'

const ICONS: Record<Belief['icon'], LucideIcon> = {
  cross: Cross,
  flame: Flame,
  'heart-pulse': HeartPulse,
  sunrise: Sunrise,
}

const ACCENT: Record<QuadColor, { text: string; bar: string; glow: string }> = {
  red: { text: 'text-quad-red', bar: 'bg-quad-red', glow: 'rgba(223,63,79,0.16)' },
  yellow: { text: 'text-quad-yellow', bar: 'bg-quad-yellow', glow: 'rgba(234,191,54,0.16)' },
  blue: { text: 'text-quad-blue', bar: 'bg-quad-blue', glow: 'rgba(50,141,193,0.16)' },
  purple: { text: 'text-quad-purple', bar: 'bg-quad-purple', glow: 'rgba(118,80,163,0.18)' },
}

export function BeliefsSection(): JSX.Element {
  return (
    <section id="no-que-cremos" className="section" aria-labelledby="beliefs-title">
      <div className="shell">
        <SectionHeader
          eyebrow="No que cremos"
          title={
            <span id="beliefs-title">
              Uma fé firmada na <span className="serif-accent">Palavra</span>.
            </span>
          }
          description="Nossa fé é fundamentada na Bíblia e centralizada na pessoa de Jesus Cristo."
          align="center"
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {beliefs.map((belief, index) => {
            const Icon = ICONS[belief.icon]
            const accent = ACCENT[belief.color]
            return (
              <motion.li
                key={belief.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group card flex flex-col p-6 transition-colors duration-500 hover:border-white/18"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `radial-gradient(90% 70% at 50% 0%, ${accent.glow}, transparent 70%)` }}
                />
                <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-[2px] ${accent.bar} opacity-80`} />
                <Icon aria-hidden="true" className={`relative h-6 w-6 ${accent.text}`} />
                <h3 className="relative mt-6 text-lg font-semibold leading-snug text-text">
                  {belief.title}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-muted">
                  {belief.description}
                </p>
              </motion.li>
            )
          })}
        </ul>

        <div className="mt-12 flex justify-center">
          <GradientLinkButton
            href={church.denominationUrl}
            variant="secondary"
            size="lg"
            icon={<ArrowUpRight aria-hidden="true" className="h-4 w-4" />}
            ariaLabel="Conheça a Igreja Quadrangular no portal oficial (abre em nova aba)"
          >
            Conheça a Igreja Quadrangular
          </GradientLinkButton>
        </div>
      </div>
    </section>
  )
}
