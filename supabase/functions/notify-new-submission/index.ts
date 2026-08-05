// Edge Function do Supabase — envia um e-mail para a equipe da igreja
// sempre que um novo pedido de oração ou solicitação de visita chega.
//
// Implantação e configuração: veja docs/PAINEL-ADMINISTRATIVO.md.
// Deploy: supabase functions deploy notify-new-submission --no-verify-jwt
// Secrets necessários: RESEND_API_KEY, NOTIFY_EMAIL (e opcionalmente NOTIFY_FROM_EMAIL).
// Esta função é chamada por um Database Webhook (Database → Webhooks) configurado
// para disparar em INSERT nas tabelas prayer_requests e visit_requests.

interface WebhookPayload {
  table: 'prayer_requests' | 'visit_requests'
  record: Record<string, unknown>
}

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
const NOTIFY_EMAIL = Deno.env.get('NOTIFY_EMAIL')
const FROM_EMAIL = Deno.env.get('NOTIFY_FROM_EMAIL') ?? 'onboarding@resend.dev'

function buildEmail(payload: WebhookPayload): { subject: string; text: string } {
  const { table, record } = payload

  if (table === 'prayer_requests') {
    return {
      subject: 'Novo pedido de oração recebido',
      text: [
        `Nome: ${record.name ?? 'Não informado'}`,
        `WhatsApp: ${record.whatsapp ?? 'Não informado'}`,
        `Confidencial: ${record.confidential ? 'Sim' : 'Não'}`,
        '',
        'Pedido:',
        String(record.request ?? ''),
        '',
        'Acesse o painel administrativo do site para responder e atualizar o status.',
      ].join('\n'),
    }
  }

  return {
    subject: 'Nova solicitação de visita recebida',
    text: [
      `Nome: ${record.name ?? ''}`,
      `WhatsApp: ${record.whatsapp ?? 'Não informado'}`,
      `Data pretendida: ${record.visit_date ?? 'Não informada'}`,
      `Pessoas: ${record.people_count ?? ''}`,
      `Levará crianças: ${record.bringing_children ? 'Sim' : 'Não'}`,
      '',
      'Observações:',
      String(record.notes ?? ''),
      '',
      'Acesse o painel administrativo do site para responder e atualizar o status.',
    ].join('\n'),
  }
}

Deno.serve(async (req: Request) => {
  if (!RESEND_API_KEY || !NOTIFY_EMAIL) {
    return new Response(
      'Notificação por e-mail não configurada (faltam os secrets RESEND_API_KEY e/ou NOTIFY_EMAIL).',
      { status: 500 },
    )
  }

  let payload: WebhookPayload
  try {
    payload = await req.json()
  } catch {
    return new Response('Payload inválido.', { status: 400 })
  }

  const { subject, text } = buildEmail(payload)

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from: FROM_EMAIL, to: NOTIFY_EMAIL, subject, text }),
  })

  if (!response.ok) {
    const errorText = await response.text()
    return new Response(`Falha ao enviar e-mail: ${errorText}`, { status: 502 })
  }

  return new Response('ok', { status: 200 })
})
