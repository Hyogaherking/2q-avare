import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { env } from './env'

/**
 * Cliente único do Supabase, usado pelos formulários públicos (inserção)
 * e pelo painel administrativo (autenticação e leitura/atualização).
 * Fica `null` enquanto VITE_SUPABASE_URL/VITE_SUPABASE_ANON_KEY não
 * estiverem configuradas — veja docs/PAINEL-ADMINISTRATIVO.md.
 */
export const supabase: SupabaseClient | null =
  env.supabaseUrl && env.supabaseAnonKey ? createClient(env.supabaseUrl, env.supabaseAnonKey) : null

export const isSupabaseConfigured = supabase !== null
