# Painel administrativo — pedidos de oração e visitas

Este documento explica como colocar para funcionar de verdade o armazenamento dos pedidos de
oração, das solicitações de visita e o painel administrativo em `/admin`. Sem seguir esses
passos, os formulários do site continuam funcionando visualmente (em desenvolvimento, o envio é
simulado) mas nenhum dado é realmente salvo.

## Visão geral

- **Banco de dados e autenticação:** [Supabase](https://supabase.com) (Postgres gerenciado, tem
  plano gratuito). O schema está em [`supabase/schema.sql`](../supabase/schema.sql).
- **Segurança dos dados:** Row Level Security (RLS) no Postgres — o site só tem permissão para
  *inserir* pedidos. Só um usuário logado e cadastrado na tabela `admin_users` consegue *ler* ou
  *atualizar* os dados. Ninguém mais tem acesso, nem mesmo com a chave pública do site.
- **Painel administrativo:** rota `/admin` (login) e `/admin/painel` (lista de pedidos), fora do
  índice de busca. Só quem tem uma conta cadastrada em `admin_users` consegue entrar.
- **Notificação por e-mail (opcional):** Edge Function do Supabase
  ([`supabase/functions/notify-new-submission`](../supabase/functions/notify-new-submission))
  disparada por um Database Webhook, usando a [Resend](https://resend.com) (tem plano gratuito)
  para enviar o e-mail.

---

## Passo 1 — Criar o projeto no Supabase

1. Crie uma conta gratuita em [supabase.com](https://supabase.com) (dá para entrar com GitHub ou
   e-mail).
2. Clique em **New project**. Escolha um nome (ex.: `2q-avare`), uma senha forte para o banco
   (guarde essa senha — só é pedida de novo se você precisar acessar o Postgres diretamente) e a
   região mais próxima (`South America (São Paulo)`, se disponível).
3. Aguarde alguns minutos até o projeto ficar pronto.

## Passo 2 — Rodar o schema

1. No painel do projeto, abra **SQL Editor** (menu lateral) → **New query**.
2. Abra o arquivo [`supabase/schema.sql`](../supabase/schema.sql) deste repositório, copie todo o
   conteúdo e cole no editor do Supabase.
3. Clique em **Run**. Isso cria as tabelas `prayer_requests`, `visit_requests`, `admin_users`, os
   gatilhos de segurança e as políticas de RLS.

Se precisar alterar o schema depois (novo campo, por exemplo), edite o arquivo local e rode a
alteração equivalente no SQL Editor — mantenha os dois em sincronia.

## Passo 3 — Configurar as variáveis de ambiente do site

1. No painel do Supabase, vá em **Project Settings** → **API**.
2. Copie o **Project URL** e a chave **anon public** (não a `service_role` — essa nunca deve ir
   para o front-end).
3. No seu `.env` (copiado de `.env.example`), preencha:

   ```bash
   VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
   VITE_SUPABASE_ANON_KEY=sua-chave-anon-aqui
   ```

4. Reinicie `npm run dev`. Os formulários de visita e oração agora gravam de verdade nas tabelas
   do Supabase.
5. Configure as mesmas variáveis no seu provedor de hospedagem (Vercel, Netlify, etc.) antes de
   publicar em produção.

## Passo 4 — Desativar cadastro público e criar o primeiro administrador

Por padrão o Supabase permite que qualquer pessoa crie uma conta. Como só quem está em
`admin_users` consegue ler os pedidos, isso não vaza dados — mas é mais limpo desativar o
autocadastro, já que o painel é só para a equipe da igreja.

1. **Authentication** → **Providers** → **Email** → desligue **"Allow new users to sign up"**.
2. **Authentication** → **Users** → **Add user** → **Create new user**. Preencha o e-mail e uma
   senha temporária para o primeiro administrador (ex.: o pastor ou responsável pelo site). Marque
   **Auto Confirm User**.
3. Volte ao **SQL Editor** e rode (troque pelo e-mail cadastrado):

   ```sql
   insert into public.admin_users (id, email, display_name)
   select id, email, 'Nome da pessoa'
   from auth.users
   where email = 'email-do-admin@exemplo.com';
   ```

4. Repita os passos 2–3 para cada novo administrador. Para remover o acesso de alguém, basta
   apagar a linha correspondente em `admin_users` (a conta de login pode continuar existindo, ela
   só perde a permissão de ver os dados).

## Passo 5 — Testar

1. Acesse `/admin` no site, entre com o e-mail e a senha criados no passo 4.
2. Envie um pedido de oração e uma solicitação de visita pelo site (formulários públicos).
3. Volte ao painel e clique em **Atualizar** — os dois pedidos devem aparecer.
4. Teste trocar o status (Novo / Em andamento / Concluído), preencher "Responsável" e
   "Observações internas", e clicar em **Salvar**.

## Passo 6 (opcional) — Notificação por e-mail a cada novo pedido

Sem este passo, os pedidos só aparecem quando alguém abre o painel. Com ele, a equipe recebe um
e-mail automático a cada novo envio.

1. Crie uma conta gratuita em [resend.com](https://resend.com) e gere uma **API Key** (menu
   **API Keys**). No plano gratuito, o remetente padrão `onboarding@resend.dev` já funciona sem
   precisar verificar um domínio — ideal para começar.
2. Instale o [Supabase CLI](https://supabase.com/docs/guides/cli) na sua máquina e faça login:

   ```bash
   npm install -g supabase
   supabase login
   supabase link --project-ref SEU-PROJECT-REF   # veja em Project Settings → General
   ```

3. Implante a função:

   ```bash
   supabase functions deploy notify-new-submission --no-verify-jwt
   ```

4. Configure os secrets da função (troque pelos seus valores):

   ```bash
   supabase secrets set RESEND_API_KEY=re_xxx NOTIFY_EMAIL=equipe@suaigreja.com.br
   ```

   - `NOTIFY_EMAIL` é o endereço que vai *receber* os avisos — pode ser o e-mail da secretaria ou
     de quem for responsável por acompanhar os pedidos. Pode trocar quando quiser rodando o
     comando de novo com um valor diferente.
   - `NOTIFY_FROM_EMAIL` é opcional; sem ele, os e-mails saem de `onboarding@resend.dev`. Depois
     de verificar um domínio próprio na Resend, defina esse secret com um remetente como
     `contato@suaigreja.com.br`.

5. No painel do Supabase, vá em **Database** → **Webhooks** → **Create a new hook**:
   - Nome: `notify-prayer-requests`. Tabela: `prayer_requests`. Evento: `Insert`.
   - Tipo: `HTTP Request`. Método: `POST`. URL: a URL da função mostrada ao final do `deploy`
     (algo como `https://SEU-PROJETO.functions.supabase.co/notify-new-submission`).
   - Repita criando um segundo webhook igual, mas para a tabela `visit_requests`.
6. Envie um pedido de teste pelo site e confirme que o e-mail chegou.

### Trocar para notificação por WhatsApp no futuro

O código atual só envia e-mail. Para notificar por WhatsApp seria necessário contratar a
WhatsApp Business API (por exemplo, via Twilio), o que tem custo por mensagem e um cadastro mais
longo. Se decidir seguir por esse caminho, o ponto de partida é o mesmo Database Webhook do passo
6 — só troca o conteúdo da Edge Function para chamar a API do provedor escolhido em vez da
Resend.

---

## Perguntas frequentes

**Onde ficam salvos os pedidos de oração?**
Na tabela `prayer_requests` do banco Postgres do seu projeto Supabase. Só aparecem no painel
`/admin/painel` para quem está cadastrado em `admin_users`.

**Onde ficam salvas as solicitações de visita, e quem é avisado?**
Na tabela `visit_requests`, mesmo banco. Aparecem no painel do mesmo jeito que os pedidos de
oração; se você configurou o Passo 6, o e-mail definido em `NOTIFY_EMAIL` recebe um aviso a cada
nova solicitação.

**Como mudo os rótulos de status ("Novo", "Em andamento", "Concluído")?**
Em `src/pages/admin/AdminDashboardPage.tsx`, constante `STATUS_LABEL`. O valor salvo no banco
(`novo` / `em_andamento` / `concluido`) é um enum do Postgres (`submission_status` em
`supabase/schema.sql`) — para adicionar um novo status é preciso alterar o enum no banco e essa
constante juntos.

**Como faço o consentimento (LGPD) aparecer corretamente?**
Os dois formulários já exigem marcar a caixa de consentimento antes de enviar (ver
`src/components/forms/PrayerRequestForm.tsx` e `VisitPlannerForm.tsx`); o texto explicando o uso
dos dados está em `src/data/privacy.ts` e é mostrado no modal de política de privacidade. Ajuste
esse arquivo se os prazos de retenção ou as finalidades mudarem.

**A retenção de dados ("6 meses", "12 meses") é apagada automaticamente?**
Não neste momento — a limpeza dos pedidos antigos é manual, feita pela equipe direto no painel
ou no SQL Editor do Supabase. Se quiser automatizar, dá para usar a extensão `pg_cron` do
Supabase para apagar registros mais antigos que o prazo definido; isso fica como um próximo
passo, não está implementado agora.

**Como revogo o acesso de um administrador?**
Apague a linha correspondente na tabela `admin_users` (SQL Editor ou **Table Editor** no painel
do Supabase). A pessoa pode continuar com a conta de login, mas deixa de conseguir ler ou
atualizar qualquer pedido.
