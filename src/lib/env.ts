/**
 * Acesso centralizado às variáveis de ambiente.
 * Nenhum dado de contato é escrito diretamente nos componentes:
 * tudo vem daqui ou de `src/data/church.ts`.
 *
 * Valores vazios são tratados como "ainda não informado" e os
 * elementos correspondentes simplesmente não são renderizados —
 * o site nunca publica um link fictício.
 */

const read = (value: string | undefined): string => (value ?? '').trim()

export const env = {
  siteUrl: read(import.meta.env.VITE_SITE_URL) || 'https://www.2quadrangularavare.com.br',
  whatsappNumber: read(import.meta.env.VITE_WHATSAPP_NUMBER),
  phone: read(import.meta.env.VITE_PHONE),
  email: read(import.meta.env.VITE_EMAIL),
  instagramUrl: read(import.meta.env.VITE_INSTAGRAM_URL),
  facebookUrl: read(import.meta.env.VITE_FACEBOOK_URL),
  youtubeUrl: read(import.meta.env.VITE_YOUTUBE_URL),
  liveStreamUrl: read(import.meta.env.VITE_LIVE_STREAM_URL),
  heroHlsUrl: read(import.meta.env.VITE_HERO_HLS_URL),
  supabaseUrl: read(import.meta.env.VITE_SUPABASE_URL),
  supabaseAnonKey: read(import.meta.env.VITE_SUPABASE_ANON_KEY),
  mapsEmbedUrl: read(import.meta.env.VITE_MAPS_EMBED_URL),
  analyticsDomain: read(import.meta.env.VITE_ANALYTICS_DOMAIN),
  analyticsSrc: read(import.meta.env.VITE_ANALYTICS_SRC),
} as const

export const hasWhatsApp = (): boolean => env.whatsappNumber.length >= 10
