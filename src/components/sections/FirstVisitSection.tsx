import { motion } from 'framer-motion'
import {
  DoorOpen,
  HandHeart,
  Music,
  Shirt,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { firstVisitFaq } from '@/data/faq'
import { track } from '@/lib/analytics'
import { useSiteUI } from '@/lib/site-ui'
import { GradientButton } from '@/components/ui/GradientButton'
import { SectionHeader } from '@/components/ui/SectionHeader'
import type { FaqItem } from '@/types'

const ICONS: Record<FaqItem['icon'], LucideIcon> = {
  music: Music,
  shirt: Shirt,
  users: Users,
  'hand-heart': HandHeart,
  wallet: Wallet,
  'door-open': DoorOpen,
}

export function FirstVisitSection(): JSX.Element {
  const { openVisitModal } = useSiteUI()

  return (
    <section id="primeira-visita" className="section" aria-labelledby="first-visit-title">
      <div className="shell">
        <SectionHeader
          eyebrow="Pode vir como você está"
          title={
            <span id="first-visit-title">
              Sua primeira visita pode ser mais{' '}
              <span className="serif-accent">tranquila</span> do que você imagina.
            </span>
          }
          align="center"
          className="mx-auto"
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {firstVisitFaq.map((item, index) => {
            const Icon = ICONS[item.icon]
            return (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group card p-6 transition-colors duration-500 hover:border-white/20 hover:bg-surface"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-quad-gradient opacity-0 transition-opacity duration-500 group-hover:opacity-90"
                />
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                  <Icon aria-hidden="true" className="h-5 w-5 text-text/80" />
                </span>
                <h3 className="mt-5 text-base font-semibold leading-snug text-text">
                  {item.question}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.answer}</p>
              </motion.li>
            )
          })}
        </ul>

        <div className="mt-12 flex justify-center">
          <GradientButton
            size="lg"
            onClick={() => {
              track('cta_planejar_visita', { origem: 'primeira_visita' })
              openVisitModal()
            }}
          >
            Planejar minha primeira visita
          </GradientButton>
        </div>
      </div>
    </section>
  )
}
