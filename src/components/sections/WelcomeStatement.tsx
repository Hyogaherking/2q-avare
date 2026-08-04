import { motion } from 'framer-motion'

export function WelcomeStatement(): JSX.Element {
  return (
    <section
      id="acolhimento"
      aria-label="Mensagem de acolhimento"
      className="relative border-y border-stroke/70 py-16 sm:py-20"
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-quad-gradient opacity-40" />
      <div className="shell">
        <motion.p
          initial={{ opacity: 0, y: 22, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-90px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center text-[1.4rem] leading-[1.4] text-text/90 sm:text-[1.9rem] lg:text-[2.2rem]"
        >
          Você não precisa ter tudo resolvido para se aproximar de Deus.
          <br className="hidden sm:block" /> Você só precisa dar o{' '}
          <span className="serif-accent">primeiro passo</span>.
        </motion.p>
      </div>
    </section>
  )
}
