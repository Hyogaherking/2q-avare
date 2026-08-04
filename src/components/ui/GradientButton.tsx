import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface BaseProps {
  variant?: Variant
  size?: Size
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  fullWidth?: boolean
  children: ReactNode
  className?: string
}

const sizes: Record<Size, string> = {
  sm: 'min-h-[44px] px-4 text-sm',
  md: 'min-h-[48px] px-5 text-[0.95rem]',
  lg: 'min-h-[52px] px-7 text-base',
}

const variants: Record<Variant, string> = {
  primary:
    'bg-text text-bg hover:bg-white shadow-[0_10px_40px_-12px_rgba(255,255,255,0.35)] hover:shadow-[0_14px_50px_-10px_rgba(255,255,255,0.45)]',
  secondary:
    'border border-white/15 bg-white/[0.05] text-text backdrop-blur-md hover:bg-white/[0.1] hover:border-white/25',
  ghost: 'text-text/85 hover:text-text hover:bg-white/[0.06]',
}

const base =
  'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-medium tracking-tight transition-all duration-300 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quad-blue focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-55'

function Inner({ icon, iconPosition = 'right', children, variant }: BaseProps): JSX.Element {
  return (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] bg-quad-gradient opacity-80 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      {variant === 'secondary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'linear-gradient(90deg, rgba(223,63,79,.16) 0%, rgba(234,191,54,.16) 33%, rgba(50,141,193,.16) 66%, rgba(118,80,163,.16) 100%)',
          }}
        />
      )}
      {icon && iconPosition === 'left' && <span className="relative shrink-0">{icon}</span>}
      <span className="relative">{children}</span>
      {icon && iconPosition === 'right' && <span className="relative shrink-0">{icon}</span>}
    </>
  )
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>

export const GradientButton = forwardRef<HTMLButtonElement, ButtonProps>(function GradientButton(
  { variant = 'primary', size = 'md', icon, iconPosition = 'right', fullWidth, className, children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(base, sizes[size], variants[variant], fullWidth && 'w-full', className)}
      {...rest}
    >
      <Inner variant={variant} icon={icon} iconPosition={iconPosition}>
        {children}
      </Inner>
    </button>
  )
})

interface LinkProps extends BaseProps {
  href: string
  external?: boolean
  onClick?: () => void
  ariaLabel?: string
}

export function GradientLinkButton({
  href,
  external = true,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  fullWidth,
  className,
  onClick,
  ariaLabel,
  children,
}: LinkProps): JSX.Element {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(base, sizes[size], variants[variant], fullWidth && 'w-full', className)}
    >
      <Inner variant={variant} icon={icon} iconPosition={iconPosition}>
        {children}
      </Inner>
    </a>
  )
}
