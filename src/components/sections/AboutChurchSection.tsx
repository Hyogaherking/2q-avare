import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder'
import { asset } from '@/lib/utils'

interface Tile {
  id: string
  caption: string
  alt: string
  hint: string
  className: string
  image?: string
}

const tiles: readonly Tile[] = [
  {
    id: 'adoracao',
    caption: 'Adoração',
    alt: 'Igreja reunida em adoração durante a celebração',
    hint: '/public/media/igreja/adoracao.webp',
    className: 'col-span-2 row-span-2 aspect-[4/3] sm:aspect-auto',
    image: asset('/media/igreja/adoracao.jpg'),
  },
  {
    id: 'comunhao',
    caption: 'Comunhão',
    alt: 'Duas gerações da igreja adorando juntas durante um culto',
    hint: '/public/media/igreja/comunhao.webp',
    className: 'col-span-2 aspect-[16/10] sm:col-span-1',
    image: asset('/media/igreja/comunhao.jpg'),
  },
  {
    id: 'familia',
    caption: 'Família',
    alt: 'Uma família reunida na Festa da Cruzada da igreja',
    hint: '/public/media/igreja/familia.webp',
    className: 'col-span-2 aspect-[16/10] sm:col-span-1',
    image: asset('/media/igreja/familia.jpg'),
  },
  {
    id: 'palavra',
    caption: 'Palavra',
    alt: 'Momento da pregação da Palavra',
    hint: '/public/media/igreja/palavra.webp',
    className: 'col-span-2 aspect-[16/9]',
    image: asset('/media/igreja/palavra.jpg'),
  },
]

export function AboutChurchSection(): JSX.Element {
  return (
    <section id="nossa-igreja" className="section" aria-labelledby="about-title">
      <div className="shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeader
            eyebrow="Mais que um endereço"
            title={
              <span id="about-title">
                Uma <span className="serif-accent">família</span> para pertencer.
              </span>
            }
          />
          <div className="mt-7 flex max-w-xl flex-col gap-5 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              A 2ª Igreja do Evangelho Quadrangular de Avaré é uma comunidade de pessoas que
              decidiram seguir Jesus e caminhar juntas.
            </p>
            <p>
              Nossa missão é anunciar o evangelho, cuidar de pessoas, fortalecer famílias e servir
              nossa cidade com amor, fé e responsabilidade.
            </p>
            <p>
              Aqui, cada pessoa importa. Queremos ser uma igreja em que você possa conhecer Jesus,
              crescer espiritualmente, construir relacionamentos e encontrar um propósito.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {tiles.map((tile, index) => (
            <motion.figure
              key={tile.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden rounded-2xl border border-stroke bg-surface ${tile.className}`}
            >
              {tile.image ? (
                <img
                  src={tile.image}
                  alt={tile.alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <MediaPlaceholder label={tile.alt} hint={tile.hint} className="h-full" compact />
              )}
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:opacity-100">
                <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1 text-xs text-text backdrop-blur-sm">
                  {tile.caption}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
