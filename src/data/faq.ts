import type { FaqItem } from '@/types'

/** Dúvidas de quem nunca visitou a igreja. */
export const firstVisitFaq: readonly FaqItem[] = [
  {
    id: 'como-sao',
    question: 'Como são os cultos?',
    answer:
      'Momentos de louvor, oração e uma mensagem bíblica para a vida cotidiana.',
    icon: 'music',
  },
  {
    id: 'roupa',
    question: 'Preciso usar uma roupa específica?',
    answer: 'Não. Venha com uma roupa em que você se sinta confortável.',
    icon: 'shirt',
  },
  {
    id: 'familia',
    question: 'Posso levar minha família?',
    answer:
      'Sim. Nossa igreja está preparada para receber pessoas de diferentes idades.',
    icon: 'users',
  },
  {
    id: 'receber',
    question: 'Alguém pode me receber?',
    answer:
      'Sim. Ao planejar sua visita, nossa equipe poderá estar preparada para receber você.',
    icon: 'hand-heart',
  },
  {
    id: 'pagar',
    question: 'Preciso pagar alguma coisa?',
    answer: 'Não. Você é nosso convidado e será muito bem-vindo.',
    icon: 'wallet',
  },
  {
    id: 'sozinho',
    question: 'Não conheço ninguém. Posso ir mesmo assim?',
    answer:
      'Claro. Muitas pessoas também chegaram pela primeira vez sem conhecer ninguém.',
    icon: 'door-open',
  },
]
