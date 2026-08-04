import type { Service } from '@/types'

/**
 * Horários regulares dos cultos.
 * Fuso de referência: America/Sao_Paulo (definido em `src/lib/schedule.ts`).
 */
export const services: readonly Service[] = [
  {
    id: 'quarta',
    name: 'Culto de Quarta',
    weekday: 3,
    hour: 20,
    minute: 0,
    durationMinutes: 90,
    timeLabel: '20h',
    description:
      'Um momento de fé, oração, Palavra e fortalecimento espiritual.',
  },
  {
    id: 'domingo',
    name: 'Celebração de Domingo',
    weekday: 0,
    hour: 19,
    minute: 0,
    durationMinutes: 105,
    timeLabel: '19h',
    description:
      'Uma noite para toda a família adorar a Deus e ouvir uma mensagem de esperança.',
  },
]

export const scheduleLine = 'Quarta-feira, às 20h • Domingo, às 19h'
