-- Execute este arquivo no Supabase: SQL Editor > New query > Run
-- Este script pode ser executado várias vezes sem causar duplicações.

create table if not exists avaliacoes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  nome text not null check(char_length(nome) between 1 and 60),
  nota int not null check(nota between 1 and 5),
  texto text not null check(char_length(texto) between 3 and 600),
  aprovada boolean not null default true,
  criado_em timestamptz not null default now()
);

create table if not exists pedidos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  itens jsonb not null,
  subtotal numeric(10,2) not null,
  desconto numeric(10,2) not null default 0,
  total numeric(10,2) not null,
  cupom text,
  pagamento text not null,
  cliente jsonb not null,
  endereco jsonb not null,
  observacao text,
  status text not null default 'novo',
  criado_em timestamptz not null default now()
);

create table if not exists mensagens (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  email text not null,
  telefone text,
  assunto text,
  mensagem text not null,
  criado_em timestamptz not null default now()
);

create table if not exists cupons (
  codigo text primary key,
  percentual int not null check(percentual between 1 and 100),
  ativo boolean not null default true
);

-- Catálogo de produtos exibido no site
create table if not exists produtos (
  id text primary key,
  nome text not null,
  marca text not null,
  btu int,
  preco numeric(10,2) not null,
  tipo text,
  descricao text,
  image_url text,
  ativo boolean not null default true,
  criado_em timestamptz not null default now()
);

-- Fotos e vídeos dos trabalhos realizados
create table if not exists trabalhos (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  tipo text not null default 'photo' check(tipo in ('photo','video')),
  media_url text not null,
  ativo boolean not null default true,
  criado_em timestamptz not null default now()
);

alter table avaliacoes alter column user_id drop not null;
alter table avaliacoes alter column aprovada set default true;
alter table pedidos alter column user_id drop not null;
alter table mensagens alter column email drop not null;

alter table avaliacoes enable row level security;
alter table pedidos enable row level security;
alter table mensagens enable row level security;
alter table cupons enable row level security;
alter table produtos enable row level security;
alter table trabalhos enable row level security;

grant usage on schema public to anon, authenticated;
grant select, insert on table avaliacoes to anon, authenticated;

drop policy if exists "ver aprovadas" on avaliacoes;
create policy "ver aprovadas"
  on avaliacoes
  for select
  using(aprovada);

drop policy if exists "qualquer pessoa avalia" on avaliacoes;
drop policy if exists "logado avalia" on avaliacoes;
drop policy if exists "anon envia avaliacao" on avaliacoes;
create policy "qualquer pessoa avalia"
  on avaliacoes
  for insert
  to anon, authenticated
  with check(aprovada = true);

drop policy if exists "ver meus pedidos" on pedidos;
create policy "ver meus pedidos"
  on pedidos
  for select
  to authenticated
  using(user_id = auth.uid());

drop policy if exists "logado pede" on pedidos;
create policy "logado pede"
  on pedidos
  for insert
  to authenticated
  with check(user_id = auth.uid() and status = 'novo');

drop policy if exists "anon cria pedido" on pedidos;
create policy "anon cria pedido"
  on pedidos
  for insert
  to anon
  with check(user_id is null and status = 'novo');

drop policy if exists "enviar mensagem" on mensagens;
create policy "enviar mensagem"
  on mensagens
  for insert
  to anon, authenticated
  with check(true);

drop policy if exists "ver cupons" on cupons;
create policy "ver cupons"
  on cupons
  for select
  to authenticated
  using(ativo);

create or replace function public.validar_cupom(p_codigo text)
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select c.percentual
  from public.cupons as c
  where c.codigo = pg_catalog.upper(pg_catalog.btrim(p_codigo))
    and c.ativo
  limit 1
$$;

revoke all on function public.validar_cupom(text) from public;
grant execute on function public.validar_cupom(text) to anon, authenticated;

drop policy if exists "ver produtos ativos" on produtos;
create policy "ver produtos ativos"
  on produtos for select
  using(ativo);

drop policy if exists "ver trabalhos ativos" on trabalhos;
create policy "ver trabalhos ativos"
  on trabalhos for select
  using(ativo);

insert into cupons(codigo, percentual, ativo)
values('ARPLUS10', 10, true)
on conflict(codigo) do nothing;

insert into storage.buckets(id, name, public)
values('arplus-media', 'arplus-media', true)
on conflict(id) do update set public = excluded.public;

drop policy if exists "ver arquivos publicos" on storage.objects;
create policy "ver arquivos publicos"
  on storage.objects for select
  using(bucket_id = 'arplus-media');

-- Novas avaliações são publicadas automaticamente (aprovada = true).