import { motion } from 'framer-motion'
import { VisitPlannerForm } from '@/components/forms/VisitPlannerForm'
import { scheduleLine } from '@/data/services'
import { addressLine } from '@/data/church'
import { useNextService } from '@/hooks/useNextService'

export function VisitPlannerSection(): JSX.Element {
  const next = useNextService()

  return (
    <section id="planejar-visita" className="section" aria-labelledby="visit-title">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-quad-gradient" />
            <p className="eyebrow">Planejar minha visita</p>
          </div>
          <h2 id="visit-title" className="display mt-4 text-[2rem] leading-[1.08] sm:text-[2.9rem]">
            Avise que você vem e nós <span className="serif-accent">esperamos</span> por você.
          </h2>

          <dl className="mt-8 flex flex-col gap-5 border-t border-stroke pt-8 text-sm">
            <div>
              <dt className="eyebrow">Horários</dt>
              <dd className="mt-1.5 text-text/90">{scheduleLine}</dd>
            </div>
            <div>
              <dt className="eyebrow">Endereço</dt>
              <dd className="mt-1.5 text-text/90">{addressLine}</dd>
            </div>
            {next && (
              <div>
                <dt className="eyebrow">Próximo culto</dt>
                <dd className="mt-1.5 text-text/90">{next.shortLabel}</dd>
              </div>
            )}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="card p-6 sm:p-8"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-quad-gradient opacity-70" />
          <VisitPlannerForm />
        </motion.div>
      </div>
    </section>
  )
}
