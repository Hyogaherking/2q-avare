import { motion } from 'framer-motion'
import { missionPillars } from '@/data/beliefs'
import type { QuadColor } from '@/types'

const DOT: Record<QuadColor, string> = {
  red: 'bg-quad-red',
  yellow: 'bg-quad-yellow',
  blue: 'bg-quad-blue',
  purple: 'bg-quad-purple',
}

export function MissionSection(): JSX.Element {
  return (
    <section id="nossa-missao" className="section overflow-hidden" aria-labelledby="mission-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(70% 50% at 50% 0%, rgba(118,80,163,0.14) 0%, transparent 70%)',
        }}
      />

      <div className="shell relative">
        <motion.h2
          id="mission-title"
          initial={{ opacity: 0, y: 34, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="display mx-auto max-w-4xl text-center text-[2.1rem] leading-[1.12] sm:text-[3rem] lg:text-[3.8rem]"
        >
          Existimos para glorificar a Deus,
          <br className="hidden sm:block" /> anunciar <span className="serif-accent">Jesus</span> e
          cuidar de pessoas.
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-12 h-px w-full max-w-2xl origin-left bg-quad-gradient"
        />

        <ul className="mt-14 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {missionPillars.map((pillar, index) => (
            <motion.li
              key={pillar.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.15 + index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center sm:items-start sm:text-left"
            >
              <span className="flex items-center gap-2.5">
                <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${DOT[pillar.color]}`} />
                <span className="font-mono text-xs text-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </span>
              <h3 className="display mt-4 text-2xl sm:text-3xl">{pillar.title}</h3>
              <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-muted">
                {pillar.description}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
