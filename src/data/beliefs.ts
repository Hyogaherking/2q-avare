import type { Belief, MissionPillar } from '@/types'

/** A mensagem quadrangular: Jesus salva, batiza, cura e voltará. */
export const beliefs: readonly Belief[] = [
  {
    id: 'salva',
    title: 'Jesus salva',
    description:
      'Cremos que Jesus oferece perdão, reconciliação com Deus e uma nova vida.',
    color: 'red',
    icon: 'cross',
  },
  {
    id: 'batiza',
    title: 'Jesus batiza com o Espírito Santo',
    description:
      'Cremos na presença e no poder do Espírito Santo para capacitar a Igreja.',
    color: 'yellow',
    icon: 'flame',
  },
  {
    id: 'cura',
    title: 'Jesus cura',
    description:
      'Cremos que Deus continua agindo, restaurando e cuidando integralmente das pessoas.',
    color: 'blue',
    icon: 'heart-pulse',
  },
  {
    id: 'volta',
    title: 'Jesus voltará',
    description: 'Vivemos com esperança, aguardando a volta de Jesus Cristo.',
    color: 'purple',
    icon: 'sunrise',
  },
]

export const missionPillars: readonly MissionPillar[] = [
  {
    id: 'alcancar',
    title: 'Alcançar',
    description: 'Levar a mensagem de Jesus a quem precisa de esperança.',
    color: 'red',
  },
  {
    id: 'cuidar',
    title: 'Cuidar',
    description:
      'Acolher pessoas e caminhar com elas em diferentes momentos da vida.',
    color: 'blue',
  },
  {
    id: 'enviar',
    title: 'Enviar',
    description:
      'Formar discípulos preparados para servir a igreja, a cidade e o mundo.',
    color: 'purple',
  },
]

export interface GospelStep {
  id: string
  title: string
}

export const gospelSteps: readonly GospelStep[] = [
  { id: 'amor', title: 'Deus ama você' },
  { id: 'encontro', title: 'Jesus veio ao seu encontro' },
  { id: 'perdao', title: 'Existe perdão e um novo começo' },
  { id: 'caminhada', title: 'Você pode caminhar com Ele' },
]
