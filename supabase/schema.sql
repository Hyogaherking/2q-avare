-- 2ª Igreja do Evangelho Quadrangular de Avaré
-- Schema do banco de dados para pedidos de oração e solicitações de visita.
--
-- Como usar: cole este arquivo inteiro no SQL Editor do seu projeto Supabase
-- (https://supabase.com/dashboard/project/_/sql/new) e clique em "Run".
-- Veja o passo a passo completo em docs/PAINEL-ADMINISTRATIVO.md.

create extension if not exists pgcrypto;

create type submission_status as enum ('novo', 'em_andamento', 'concluido');

-- Lista de usuários autorizados a acessar o painel administrativo.
-- Um usuário só enxerga os pedidos depois de ter uma linha aqui
-- (ver docs/PAINEL-ADMINISTRATIVO.md para como cadastrar o primeiro admin).
create table public.admin_users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  display_name text,
  created_at timestamptz not null default now()
);

create table public.prayer_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  name text,
  whatsapp text,
  request text not null,
  confidential boolean not null default true,
  consent boolean not null default false,
  status submission_status not null default 'novo',
  assigned_to text,
  internal_notes text
);

create table public.visit_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  name text not null,
  whatsapp text,
  visit_date date,
  people_count integer not null,
  bringing_children boolean not null default false,
  notes text,
  consent boolean not null default false,
  status submission_status not null default 'novo',
  assigned_to text,
  internal_notes text
);

-- Mantém updated_at correto em toda atualização.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger prayer_requests_set_updated_at
  before update on public.prayer_requests
  for each row execute function public.set_updated_at();

create trigger visit_requests_set_updated_at
  before update on public.visit_requests
  for each row execute function public.set_updated_at();

-- Mesmo com o formulário público podendo inserir linhas, ninguém de fora
-- consegue definir status, responsável ou notas internas: este gatilho
-- ignora esses campos em qualquer INSERT vindo do site.
create or replace function public.force_safe_insert_defaults()
returns trigger
language plpgsql
as $$
begin
  new.status = 'novo';
  new.assigned_to = null;
  new.internal_notes = null;
  new.updated_at = now();
  return new;
end;
$$;

create trigger prayer_requests_force_defaults
  before insert on public.prayer_requests
  for each row execute function public.force_safe_insert_defaults();

create trigger visit_requests_force_defaults
  before insert on public.visit_requests
  for each row execute function public.force_safe_insert_defaults();

-- Row Level Security: por padrão ninguém lê nem escreve nada.
alter table public.prayer_requests enable row level security;
alter table public.visit_requests enable row level security;
alter table public.admin_users enable row level security;

-- Qualquer visitante do site (chave anônima) pode enviar um pedido,
-- mas nunca ler ou listar pedidos existentes.
create policy "Público pode enviar pedidos de oração"
  on public.prayer_requests for insert
  to anon
  with check (true);

create policy "Público pode enviar solicitações de visita"
  on public.visit_requests for insert
  to anon
  with check (true);

-- Só quem está logado E cadastrado em admin_users enxerga e atualiza os pedidos.
create policy "Admins podem ler pedidos de oração"
  on public.prayer_requests for select
  to authenticated
  using (exists (select 1 from public.admin_users where admin_users.id = auth.uid()));

create policy "Admins podem atualizar pedidos de oração"
  on public.prayer_requests for update
  to authenticated
  using (exists (select 1 from public.admin_users where admin_users.id = auth.uid()))
  with check (exists (select 1 from public.admin_users where admin_users.id = auth.uid()));

create policy "Admins podem ler solicitações de visita"
  on public.visit_requests for select
  to authenticated
  using (exists (select 1 from public.admin_users where admin_users.id = auth.uid()));

create policy "Admins podem atualizar solicitações de visita"
  on public.visit_requests for update
  to authenticated
  using (exists (select 1 from public.admin_users where admin_users.id = auth.uid()))
  with check (exists (select 1 from public.admin_users where admin_users.id = auth.uid()));

-- Um admin pode ver quem mais tem acesso ao painel (útil para o campo "Responsável").
create policy "Admins podem ver a lista de administradores"
  on public.admin_users for select
  to authenticated
  using (exists (select 1 from public.admin_users au where au.id = auth.uid()));
