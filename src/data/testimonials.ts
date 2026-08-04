import type { Testimonial } from '@/types'

/**
 * Testemunhos.
 *
 * IMPORTANTE: publique apenas relatos reais, com autorização expressa
 * da pessoa (`authorized: true`). Nunca crie testemunhos fictícios.
 * Sem itens autorizados, a seção inteira fica oculta.
 *
 * Modelo de cadastro:
 * {
 *   id: 'maria-2026',
 *   name: 'Maria',
 *   text: 'Cheguei aqui sem conhecer ninguém e fui recebida como família.',
 *   category: 'Acolhimento',
 *   photo: '/media/testemunhos/maria.webp',
 *   photoAlt: 'Maria sorrindo na entrada da igreja',
 *   authorized: true,
 * }
 */
export const testimonials: readonly Testimonial[] = []

export function getPublishableTestimonials(): Testimonial[] {
  return testimonials.filter((item) => item.authorized && item.text.trim().length > 0)
}
