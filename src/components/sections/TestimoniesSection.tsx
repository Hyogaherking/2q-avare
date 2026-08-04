import { useRef } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { getPublishableTestimonials } from '@/data/testimonials'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Reveal } from '@/components/ui/Reveal'

/**
 * Só é renderizada quando existem testemunhos reais e autorizados.
 * Sem itens, a seção inteira desaparece — nada de conteúdo de exemplo.
 */
export function TestimoniesSection(): JSX.Element | null {
  const trackRef = useRef<HTMLUListElement>(null)
  const items = getPublishableTestimonials()

  if (items.length === 0) return null

  const scrollBy = (direction: 1 | -1): void => {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: direction * (track.clientWidth * 0.8), behavior: 'smooth' })
  }

  return (
    <section id="testemunhos" className="section" aria-labelledby="testimonies-title">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Testemunhos"
            title={
              <span id="testimonies-title">
                Histórias que Deus está <span className="serif-accent">escrevendo</span>.
              </span>
            }
          />
          {items.length > 1 && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                aria-label="Testemunho anterior"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-stroke text-muted transition-colors hover:bg-white/[0.06] hover:text-text"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                aria-label="Próximo testemunho"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-stroke text-muted transition-colors hover:bg-white/[0.06] hover:text-text"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        <ul
          ref={trackRef}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
          tabIndex={0}
          aria-label="Lista de testemunhos"
        >
          {items.map((item, index) => (
            <li
              key={item.id}
              className="w-[85%] shrink-0 snap-start sm:w-[46%] lg:w-[32%]"
            >
              <Reveal delay={index * 0.06} className="h-full">
                <figure className="card flex h-full flex-col p-6">
                  <Quote aria-hidden="true" className="h-6 w-6 text-quad-yellow" />
                  <blockquote className="mt-5 flex-1 text-[0.98rem] leading-relaxed text-text/90">
                    {item.text}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-stroke pt-5">
                    {item.photo && (
                      <img
                        src={item.photo}
                        alt={item.photoAlt ?? ''}
                        loading="lazy"
                        decoding="async"
                        width={40}
                        height={40}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    )}
                    <span>
                      <span className="block text-sm text-text">{item.name}</span>
                      {item.category && (
                        <span className="block text-xs text-muted">{item.category}</span>
                      )}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
