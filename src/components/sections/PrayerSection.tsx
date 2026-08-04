import { motion } from 'framer-motion'
import { Lock, ShieldCheck } from 'lucide-react'
import { PrayerRequestForm } from '@/components/forms/PrayerRequestForm'

export function PrayerSection(): JSX.Element {
  return (
    <section id="oracao" className="section overflow-hidden" aria-labelledby="prayer-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(65% 55% at 50% 20%, rgba(50,141,193,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="shell relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-quad-gradient" />
            <p className="eyebrow">Pedido de oração</p>
          </div>
          <h2 id="prayer-title" className="display mt-4 text-[2rem] leading-[1.08] sm:text-[2.9rem]">
            Podemos <span className="serif-accent">orar</span> por você?
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Você não precisa enfrentar tudo sozinho. Compartilhe seu pedido de oração com nossa
            equipe.
          </p>

          <ul className="mt-8 flex flex-col gap-3 text-sm text-muted">
            <li className="flex items-center gap-3">
              <Lock aria-hidden="true" className="h-4 w-4 shrink-0 text-quad-blue" />
              Nenhum pedido é publicado no site ou nas redes sociais.
            </li>
            <li className="flex items-center gap-3">
              <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-quad-purple" />
              Acesso restrito à equipe responsável pela oração.
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="card p-6 sm:p-8"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-quad-gradient opacity-70" />
          <PrayerRequestForm />
        </motion.div>
      </div>
    </section>
  )
}
