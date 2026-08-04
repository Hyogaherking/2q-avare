import { env } from '@/lib/env'

/**
 * Fonte única de verdade sobre a igreja.
 * Altere apenas este arquivo (e o `.env`) para atualizar o site inteiro.
 */

export const church = {
  name: '2ª Igreja do Evangelho Quadrangular de Avaré',
  shortName: '2ª Quadrangular Avaré',
  denomination: 'Igreja do Evangelho Quadrangular',
  denominationUrl: 'https://portalbr4.com.br',
  timezone: 'America/Sao_Paulo',
  address: {
    street: 'Rua Zico de Castro, 309',
    district: 'Jardim Paulistano',
    city: 'Avaré',
    state: 'SP',
    postalCode: '18700-050',
    country: 'BR',
  },
} as const

export const addressLine = `${church.address.street} — ${church.address.district}, ${church.address.city}`

export const addressFull = `${church.address.street} — ${church.address.district}, ${church.address.city} — ${church.address.state}, CEP ${church.address.postalCode}`

export const addressLines: readonly string[] = [
  church.name,
  church.address.street,
  church.address.district,
  `${church.address.city} — ${church.address.state}`,
  `CEP ${church.address.postalCode}`,
]

const mapsQuery = encodeURIComponent(
  `${church.address.street}, ${church.address.district}, ${church.address.city} - ${church.address.state}, ${church.address.postalCode}`,
)

export const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`
export const mapsEmbedUrl = env.mapsEmbedUrl || `https://maps.google.com/maps?q=${mapsQuery}&output=embed`

/** Mensagens pré-preenchidas do WhatsApp. */
export const whatsappMessages = {
  general:
    'Olá! Encontrei o site da 2ª Quadrangular de Avaré e gostaria de saber mais sobre a igreja.',
  jesus:
    'Olá! Encontrei o site da 2ª Quadrangular de Avaré e gostaria de conversar com alguém sobre Jesus.',
  team: 'Olá! Encontrei o site da 2ª Quadrangular de Avaré e gostaria de falar com a equipe.',
  visit:
    'Olá! Encontrei o site da 2ª Quadrangular de Avaré e gostaria de ajuda para planejar minha primeira visita.',
} as const

export function whatsappLink(message: string = whatsappMessages.general): string {
  if (!env.whatsappNumber) return ''
  const number = env.whatsappNumber.replace(/\D+/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export interface SocialLink {
  id: 'instagram' | 'facebook' | 'youtube' | 'whatsapp'
  label: string
  url: string
}

/** Somente redes realmente informadas no `.env` são exibidas. */
const allSocialLinks: readonly SocialLink[] = [
  { id: 'instagram', label: 'Instagram', url: env.instagramUrl },
  { id: 'facebook', label: 'Facebook', url: env.facebookUrl },
  { id: 'youtube', label: 'YouTube', url: env.youtubeUrl },
  { id: 'whatsapp', label: 'WhatsApp', url: whatsappLink() },
]

export const socialLinks: readonly SocialLink[] = allSocialLinks.filter(
  (item) => item.url.length > 0,
)

export const shareInvite = `Quero convidar você para um culto na 2ª Quadrangular de Avaré!

📍 ${addressLine}
🕒 Quarta-feira às 20h e domingo às 19h

Será uma alegria ter você conosco.`
