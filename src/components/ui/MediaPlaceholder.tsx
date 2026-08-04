import { ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props {
  label: string
  hint?: string
  className?: string
  compact?: boolean
  /** Onde ancorar o selo "Foto real em breve". Use 'top' quando o próprio
   *  elemento já tem uma legenda real ancorada embaixo (evita sobreposição). */
  position?: 'top' | 'bottom'
  /** Quando false, mostra só o gradiente decorativo (sem selo/legenda) —
   *  para usos como fundo de vídeo, onde há bastante conteúdo real por cima. */
  showBadge?: boolean
}

/**
 * Placeholder identificado para fotos reais ainda não adicionadas.
 * Nunca usa banco de imagens nem rostos gerados — apenas uma composição
 * em gradiente com o nome do arquivo esperado.
 */
export function MediaPlaceholder({
  label,
  hint,
  className,
  compact = false,
  position = 'bottom',
  showBadge = true,
}: Props): JSX.Element {
  return (
    <div
      role="img"
      aria-label={`Espaço reservado para foto: ${label}`}
      className={cn(
        'relative flex h-full w-full overflow-hidden bg-surface',
        position === 'top' ? 'items-start' : 'items-end',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.55]"
        style={{
          background:
            'radial-gradient(120% 90% at 15% 10%, rgba(223,63,79,.30) 0%, transparent 55%), radial-gradient(110% 80% at 85% 0%, rgba(234,191,54,.22) 0%, transparent 50%), radial-gradient(120% 100% at 70% 100%, rgba(118,80,163,.32) 0%, transparent 60%), radial-gradient(100% 90% at 30% 95%, rgba(50,141,193,.28) 0%, transparent 55%)',
        }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,18,0.15)_0%,rgba(8,11,18,0.85)_100%)]"
      />
      {showBadge && (
        <div className={cn('relative z-10 w-full', compact ? 'p-3' : 'p-5')}>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.16em] text-muted backdrop-blur-sm">
            <ImageIcon aria-hidden="true" className="h-3 w-3" />
            Foto real em breve
          </span>
          {!compact && (
            <p className="mt-2 max-w-[28ch] text-sm text-text/80">{label}</p>
          )}
          {hint && !compact && (
            <p className="mt-1 font-mono text-[0.68rem] text-muted/80">{hint}</p>
          )}
        </div>
      )}
    </div>
  )
}
