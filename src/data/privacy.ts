export interface PrivacySection {
  id: string
  title: string
  paragraphs: readonly string[]
  bullets?: readonly string[]
}

export const privacyUpdatedAt = 'agosto de 2026'

export const privacySections: readonly PrivacySection[] = [
  {
    id: 'quem-somos',
    title: 'Quem somos',
    paragraphs: [
      'Este site pertence à 2ª Igreja do Evangelho Quadrangular de Avaré, localizada na Rua Zico de Castro, 309 — Jardim Paulistano, Avaré — SP.',
      'Esta política explica, de forma simples, quais dados coletamos e como cuidamos deles, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).',
    ],
  },
  {
    id: 'dados',
    title: 'Quais dados coletamos',
    paragraphs: [
      'Coletamos apenas o que você escolhe compartilhar em nossos formulários. Nenhum campo é obrigatório além do necessário para responder você.',
    ],
    bullets: [
      'Formulário de visita: nome, WhatsApp (opcional), data pretendida, número de pessoas, se levará crianças e observações que você quiser incluir.',
      'Pedido de oração: nome (opcional), WhatsApp (opcional) e o texto do seu pedido.',
      'Dados técnicos anônimos de navegação, apenas se você aceitar os cookies de análise.',
    ],
  },
  {
    id: 'uso',
    title: 'Para que usamos',
    paragraphs: [
      'Usamos seus dados exclusivamente para receber você bem, responder ao seu contato e orar por seus pedidos.',
      'Não vendemos, alugamos nem compartilhamos suas informações com terceiros para fins comerciais ou publicitários.',
    ],
  },
  {
    id: 'oracao',
    title: 'Como tratamos os pedidos de oração',
    paragraphs: [
      'Pedidos de oração são tratados como informação sensível.',
      'Nenhum pedido é publicado no site ou nas redes sociais. Se você marcar a opção de confidencialidade, o pedido fica restrito à equipe pastoral responsável.',
      'O conteúdo do pedido nunca é enviado a ferramentas de análise ou publicidade.',
    ],
  },
  {
    id: 'acesso',
    title: 'Quem pode acessar',
    paragraphs: [
      'As informações enviadas nos formulários ficam guardadas em um banco de dados protegido por senha, acessível apenas por um painel administrativo restrito.',
      'Apenas pessoas da liderança e da equipe designada pela igreja, individualmente cadastradas para ter acesso a esse painel, conseguem ver os dados recebidos — e somente para as finalidades descritas acima. Ninguém mais, incluindo outros visitantes do site, tem acesso a essas informações.',
    ],
  },
  {
    id: 'retencao',
    title: 'Por quanto tempo guardamos',
    paragraphs: [
      'Pedidos de visita são mantidos por até 12 meses após o contato.',
      'Pedidos de oração são mantidos por até 6 meses e depois excluídos.',
      'Você pode pedir a exclusão antes desses prazos a qualquer momento.',
    ],
  },
  {
    id: 'direitos',
    title: 'Seus direitos',
    paragraphs: [
      'Você pode solicitar acesso, correção ou exclusão dos seus dados, além de retirar o consentimento a qualquer momento.',
      'Para isso, fale com a igreja pelo WhatsApp ou pessoalmente, em um dos nossos cultos.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies e serviços externos',
    paragraphs: [
      'Cookies de análise só são ativados se você aceitar o aviso exibido no site. Recusar não limita nenhuma funcionalidade.',
      'O site pode carregar recursos de serviços externos, como o mapa do Google Maps, fontes do Google Fonts e vídeos de plataformas de transmissão. Esses serviços possuem políticas próprias.',
    ],
  },
]
