import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { whatsappLink, whatsappMessages } from '@/data/church'
import { track } from '@/lib/analytics'

/** Botão flutuante de WhatsApp (desktop). No mobile usamos a MobileActionBar. */
export function WhatsAppButton(): JSX.Element | null {
  const [visible, setVisible] = useState(false)
  const href = whatsappLink(whatsappMessages.general)

  useEffect(() => {
    const onScroll = (): void => setVisible(window.scrollY > 500)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!href) return null

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('click_whatsapp', { origem: 'botao_flutuante' })}
      aria-label="Fale com a gente pelo WhatsApp"
      className={`group fixed bottom-6 right-6 z-[130] hidden items-center gap-3 rounded-full border border-white/12 bg-surface/90 py-3 pl-4 pr-5 text-sm font-medium text-text shadow-[0_18px_50px_-20px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-all duration-500 hover:border-white/25 hover:bg-surface lg:flex ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <span aria-hidden="true" className="absolute inset-x-6 bottom-0 h-px bg-quad-gradient opacity-70" />
      <MessageCircle aria-hidden="true" className="h-5 w-5" />
      <span>Fale com a gente</span>
    </a>
  )
}
