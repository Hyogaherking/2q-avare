import { useCallback, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { useScrollLock } from '@/hooks/useScrollLock'
import { MediaPlaceholder } from './MediaPlaceholder'
import type { GalleryItem } from '@/types'

interface Props {
  items: readonly GalleryItem[]
  index: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

export function Lightbox({ items, index, onClose, onNavigate }: Props): JSX.Element {
  const panelRef = useRef<HTMLDivElement>(null)
  const open = index !== null
  const handleEscape = useCallback(() => onClose(), [onClose])

  useScrollLock(open)
  useFocusTrap(panelRef, open, handleEscape)

  const goTo = useCallback(
    (delta: number) => {
      if (index === null || items.length === 0) return
      onNavigate((index + delta + items.length) % items.length)
    },
    [index, items.length, onNavigate],
  )

  useEffect(() => {
    if (!open) return
    const handler = (event: KeyboardEvent): void => {
      if (event.key === 'ArrowRight') goTo(1)
      if (event.key === 'ArrowLeft') goTo(-1)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, goTo])

  const item = index !== null ? items[index] : undefined

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[250] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
        >
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${item.caption} — ${item.category}`}
            tabIndex={-1}
            className="relative flex w-full max-w-4xl flex-col gap-4 outline-none"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow">{item.category}</p>
                <p className="display mt-1 text-2xl">{item.caption}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar galeria"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-text transition-colors hover:bg-white/10"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-surface">
              {item.src ? (
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-contain"
                  loading="eager"
                  decoding="async"
                />
              ) : (
                <MediaPlaceholder
                  label={item.alt}
                  hint={`/media/gallery/${item.id}.webp`}
                  className="h-full"
                />
              )}
            </div>

            {items.length > 1 && (
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => goTo(-1)}
                  aria-label="Foto anterior"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-text transition-colors hover:bg-white/10"
                >
                  <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                </button>
                <p className="text-sm text-muted">
                  {(index ?? 0) + 1} de {items.length}
                </p>
                <button
                  type="button"
                  onClick={() => goTo(1)}
                  aria-label="Próxima foto"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-text transition-colors hover:bg-white/10"
                >
                  <ChevronRight aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
