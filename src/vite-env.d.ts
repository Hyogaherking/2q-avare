/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string
  readonly VITE_WHATSAPP_NUMBER?: string
  readonly VITE_PHONE?: string
  readonly VITE_EMAIL?: string
  readonly VITE_INSTAGRAM_URL?: string
  readonly VITE_FACEBOOK_URL?: string
  readonly VITE_YOUTUBE_URL?: string
  readonly VITE_LIVE_STREAM_URL?: string
  readonly VITE_HERO_HLS_URL?: string
  readonly VITE_API_URL?: string
  readonly VITE_MAPS_EMBED_URL?: string
  readonly VITE_ANALYTICS_DOMAIN?: string
  readonly VITE_ANALYTICS_SRC?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
