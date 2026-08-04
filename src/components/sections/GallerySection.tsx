import { useState } from 'react'
import { motion } from 'framer-motion'
import { Maximize2 } from 'lucide-react'
import { galleryItems } from '@/data/gallery'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder'
import { Lightbox } from '@/components/ui/Lightbox'
import { cn } from '@/lib/utils'
import type { GalleryItem } from '@/types'

const SPAN: Record<GalleryItem['span'], string> = {
  sm: 'sm:col-span-2 sm:row-span-1 aspect-square',
  md: 'sm:col-span-3 sm:row-span-1 aspect-[4/3]',
  lg: 'sm:col-span-4 sm:row-span-2 aspect-[4/3] sm:aspect-[4/4]',
  tall: 'sm:col-span-2 sm:row-span-2 aspect-[3/4]',
  wide: 'sm:col-span-6 sm:row-span-1 aspect-[16/9]',
}

export function GallerySection(): JSX.Element | null {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (galleryItems.length === 0) return null

  return (
    <section id="galeria" className="section" aria-labelledby="gallery-title">
      <div className="shell">
        <SectionHeader
          eyebrow="Nossa comunidade"
          title={
            <span id="gallery-title">
              Momentos que vivemos <span className="serif-accent">juntos</span>.
            </span>
          }
        />

        <ul className="mt-12 grid grid-cols-1 gap-3 sm:auto-rows-[minmax(0,1fr)] sm:grid-cols-8 sm:gap-4">
          {galleryItems.map((item, index) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (index % 4) * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className={cn('relative', SPAN[item.span])}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`Ampliar foto: ${item.alt}`}
                className="group relative block h-full w-full overflow-hidden rounded-2xl border border-stroke bg-surface text-left transition-colors duration-500 hover:border-white/20"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-90 group-focus-visible:opacity-90"
                  style={{
                    padding: '1px',
                    background:
                      'linear-gradient(90deg, #df3f4f 0%, #eabf36 33%, #328dc1 66%, #7650a3 100%)',
                    WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
                    WebkitMaskComposite: 'xor',
                    maskComposite: 'exclude',
                  }}
                />

                <span className="block h-full w-full transition-transform duration-700 ease-smooth group-hover:scale-[1.04] motion-reduce:group-hover:scale-100">
                  {item.src ? (
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <MediaPlaceholder
                      label={item.alt}
                      hint={`/media/gallery/${item.id}.webp`}
                      className="h-full"
                      compact
                    />
                  )}
                </span>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-bg/85 via-bg/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90"
                />

                <span className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-4">
                  <span>
                    <span className="block text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                      {item.category}
                    </span>
                    <span className="mt-1 block text-sm text-text">{item.caption}</span>
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/40 opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 aria-hidden="true" className="h-4 w-4 text-text" />
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      <Lightbox
        items={galleryItems}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </section>
  )
}
