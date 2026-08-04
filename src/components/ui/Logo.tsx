import { cn } from '@/lib/utils'

interface Props {
  className?: string
  /** Caminho do logotipo oficial, quando disponível em /public/media/logo.svg */
  src?: string
}

/**
 * Logotipo dentro de um anel em gradiente Quadrangular.
 * Enquanto o arquivo oficial não for adicionado, exibe "2Q".
 * O símbolo oficial da denominação nunca é redesenhado nem distorcido.
 */
export function Logo({ className, src }: Props): JSX.Element {
  return (
    <span
      className={cn('relative inline-flex h-9 w-9 shrink-0 items-center justify-center', className)}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-quad-gradient opacity-90"
      />
      <span className="absolute inset-[1.5px] rounded-full bg-bg" />
      {src ? (
        <img
          src={src}
          alt=""
          className="relative h-[70%] w-[70%] rounded-full object-contain"
          width={32}
          height={32}
        />
      ) : (
        <span className="relative font-display text-[0.82rem] leading-none text-text">2Q</span>
      )}
    </span>
  )
}
