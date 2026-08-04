import type { Ministry } from '@/types'

/**
 * Ministérios da igreja.
 *
 * Cadastre apenas ministérios confirmados pela liderança local.
 * Com a lista vazia, a seção não é renderizada.
 *
 * Modelo de cadastro:
 * {
 *   id: 'louvor',
 *   name: 'Ministério de Louvor',
 *   description: 'Equipe que conduz a igreja em adoração nos cultos.',
 *   audience: 'Músicos e cantores da igreja',
 *   schedule: 'Ensaios aos sábados',
 *   image: '/media/ministerios/louvor.webp',
 *   imageAlt: 'Equipe de louvor durante o ensaio',
 * }
 */
export const ministries: readonly Ministry[] = []
