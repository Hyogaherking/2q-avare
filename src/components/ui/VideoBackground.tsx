import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { MediaPlaceholder } from './MediaPlaceholder'
import { cn } from '@/lib/utils'

interface Props {
  /** Arquivo MP4 local, ex.: /media/hero-culto.mp4 */
  src?: string
  /** Stream HLS opcional (.m3u8), carregado sob demanda com hls.js */
  hlsSrc?: string
  /** Imagem de fallback/poster */
  poster?: string
  placeholderLabel: string
  placeholderHint?: string
  className?: string
  /** Escurecimento aplicado sobre o vídeo (0–1). */
  overlayOpacity?: number
}

function isSlowConnection(): boolean {
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string }
  }
  const conn = nav.connection
  if (!conn) return false
  if (conn.saveData) return true
  return conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g' || conn.effectiveType === '3g'
}

/**
 * Vídeo de fundo silencioso com três níveis de degradação:
 * HLS → MP4 → imagem de fallback → placeholder em gradiente.
 * Nunca reproduz áudio e respeita `prefers-reduced-motion`.
 */
export function VideoBackground({
  src,
  hlsSrc,
  poster,
  placeholderLabel,
  placeholderHint,
  className,
  overlayOpacity = 0.55,
}: Props): JSX.Element {
  const videoRef = useRef<HTMLVideoElement>(null)
  const prefersReduced = usePrefersReducedMotion()
  const [failed, setFailed] = useState(false)

  const shouldPlayVideo = Boolean(src || hlsSrc) && !prefersReduced && !failed

  useEffect(() => {
    const video = videoRef.current
    if (!video || !shouldPlayVideo) return
    if (isSlowConnection()) {
      setFailed(true)
      return
    }

    let destroy: (() => void) | undefined

    if (hlsSrc) {
      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = hlsSrc
      } else {
        let cancelled = false
        void import('hls.js').then(({ default: Hls }) => {
          if (cancelled || !Hls.isSupported()) return
          const hls = new Hls({ capLevelToPlayerSize: true, startLevel: -1 })
          hls.loadSource(hlsSrc)
          hls.attachMedia(video)
          hls.on(Hls.Events.ERROR, (_event, data) => {
            if (data.fatal) {
              hls.destroy()
              setFailed(true)
            }
          })
          destroy = () => hls.destroy()
        })
        return () => {
          cancelled = true
          destroy?.()
        }
      }
    }

    const play = video.play()
    if (play) play.catch(() => setFailed(true))

    return () => destroy?.()
  }, [hlsSrc, shouldPlayVideo])

  return (
    <div className={cn('absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      {shouldPlayVideo ? (
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
          onError={() => setFailed(true)}
        >
          {src && <source src={src} type="video/mp4" />}
        </video>
      ) : poster ? (
        <img
          src={poster}
          alt=""
          className="h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
      ) : (
        <MediaPlaceholder
          label={placeholderLabel}
          hint={placeholderHint}
          className="h-full"
          showBadge={false}
        />
      )}

      <div
        className="absolute inset-0 bg-bg"
        style={{ opacity: overlayOpacity }}
      />
      <div className="absolute inset-0 glow-soft" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-t from-transparent to-bg/80" />
    </div>
  )
}
