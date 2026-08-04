import { CalendarHeart, MessageCircle } from 'lucide-react'
import { whatsappLink, whatsappMessages } from '@/data/church'
import { track } from '@/lib/analytics'
import { useSiteUI } from '@/lib/site-ui'

/** Barra fixa inferior no mobile, respeitando a safe area do aparelho. */
export function MobileActionBar(): JSX.Element {
  const { openVisitModal } = useSiteUI()
  const href = whatsappLink(whatsappMessages.general)

  return (
    <div className="fixed inset-x-0 bottom-0 z-[130] border-t border-white/10 bg-bg/92 backdrop-blur-xl safe-bottom lg:hidden">
      <div className="grid grid-cols-2 gap-2 p-2.5">
        <button
          type="button"
          onClick={() => {
            track('cta_planejar_visita', { origem: 'barra_mobile' })
            openVisitModal()
          }}
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-text px-4 text-sm font-medium text-bg"
        >
          <CalendarHeart aria-hidden="true" className="h-4 w-4" />
          Planejar visita
        </button>

        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('click_whatsapp', { origem: 'barra_mobile' })}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 text-sm font-medium text-text"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            WhatsApp
          </a>
        ) : (
          <a
            href="#localizacao"
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 text-sm font-medium text-text"
          >
            Como chegar
          </a>
        )}
      </div>
    </div>
  )
}
