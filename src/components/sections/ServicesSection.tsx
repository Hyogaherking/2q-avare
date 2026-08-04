import { services } from '@/data/services'
import { useNextService } from '@/hooks/useNextService'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Reveal } from '@/components/ui/Reveal'
import { NextServiceCard } from './NextServiceCard'

export function ServicesSection(): JSX.Element {
  const next = useNextService()

  return (
    <section id="cultos" className="section" aria-labelledby="services-title">
      <div className="shell">
        <SectionHeader
          eyebrow="Próximos cultos"
          title={
            <span id="services-title">
              Toda semana, uma <span className="serif-accent">porta aberta</span>.
            </span>
          }
          description={next ? next.message : undefined}
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.08} className="h-full">
              <NextServiceCard service={service} next={next} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
