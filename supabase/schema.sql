-- Execute este arquivo no Supabase: SQL Editor > New query > Run
-- Este script pode ser executado várias vezes sem causar duplicações.

create table if not exists avaliacoes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  nome text not null check(char_length(nome) between 1 and 60),
  nota numeric(2,1) not null check(nota between 1 and 5),
  texto text not null check(char_length(texto) between 3 and 600),
  aprovada boolean not null default true,
  criado_em timestamptz not null default now()
);

-- Permite notas quebradas (por exemplo, 4.5) em bancos onde a coluna ainda é integer.
alter table public.avaliacoes
  alter column nota type numeric(2,1)
  using round(nota::numeric, 1);

create table if not exists pedidos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  itens jsonb not null,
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
update public.avaliacoes set aprovada = true where aprovada = false;
alter table pedidos alter column user_id drop not null;
alter table mensagens alter column email drop not null;

-- Remove valores monetários existentes dos produtos e pedidos.
update public.pedidos
set itens = (
  select coalesce(jsonb_agg(item - 'preco' - 'price' order by ordinality), '[]'::jsonb)
  from jsonb_array_elements(public.pedidos.itens) with ordinality as line(item, ordinality)
)
where exists (
  select 1
  from jsonb_array_elements(public.pedidos.itens) as line(item)
  where item ? 'preco' or item ? 'price'
);
alter table public.pedidos
  drop column if exists subtotal,
  drop column if exists desconto,
  drop column if exists total,
  drop column if exists cupom,
  drop column if exists pagamento;
alter table public.produtos drop column if exists preco;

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

-- Acesso administrativo
create table if not exists public.admins (
  user_id uuid primary key references auth.users on delete cascade
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

do $$
declare t text;
begin
  foreach t in array array['produtos','trabalhos','cupons','pedidos','mensagens','avaliacoes'] loop
    execute format('drop policy if exists "admin total" on public.%I', t);
    execute format('create policy "admin total" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

drop policy if exists "admin gerencia arquivos" on storage.objects;
create policy "admin gerencia arquivos"
  on storage.objects for all to authenticated
  using (bucket_id = 'arplus-media' and public.is_admin())
  with check (bucket_id = 'arplus-media' and public.is_admin());

-- Cadastre seu usuário como admin, substituindo o e-mail abaixo.
insert into public.admins(user_id)
select id from auth.users where email = 'SEU_EMAIL_AQUI'
on conflict do nothing;

-- =====================================================================
-- SEGURANÇA E ANTI-SPAM (seguro para executar várias vezes)
-- =====================================================================

-- Campos novos usados pelo site
alter table public.produtos  add column if not exists promo text;
alter table public.trabalhos add column if not exists categoria text;
alter table public.trabalhos add column if not exists descricao text;

-- Limites de tamanho (NOT VALID: não bloqueia registros antigos)
alter table public.mensagens drop constraint if exists mensagens_tamanhos;
alter table public.mensagens add constraint mensagens_tamanhos check (
  char_length(nome) between 1 and 80
  and char_length(mensagem) between 1 and 1000
  and (telefone is null or char_length(telefone) <= 20)
  and (email is null or char_length(email) <= 120)
  and (assunto is null or char_length(assunto) <= 60)
) not valid;

alter table public.pedidos drop constraint if exists pedidos_tamanhos;
alter table public.pedidos add constraint pedidos_tamanhos check (
  jsonb_typeof(itens) = 'array'
  and jsonb_array_length(itens) between 1 and 30
  and pg_column_size(cliente) < 2000
  and pg_column_size(endereco) < 2000
  and (observacao is null or char_length(observacao) <= 600)
) not valid;

alter table public.avaliacoes drop constraint if exists avaliacoes_nota_inteira;

-- Ninguém de fora pode alterar avaliação nem mudar status de pedido:
-- os inserts exigem aprovada = true e status = 'novo', e só
-- administradores podem editar ou apagar (política "admin total").

-- Limite de envios por hora (protege contra robôs)
create or replace function public.limitar_envios()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  recentes integer;
  limite integer := 40;
begin
  if public.is_admin() then
    return new;
  end if;

  execute format(
    'select count(*) from public.%I where criado_em > now() - interval ''1 hour''',
    tg_table_name
  ) into recentes;

  if recentes >= limite then
    raise exception 'Muitos envios em pouco tempo. Tente novamente mais tarde.';
  end if;

  return new;
end
$$;

revoke all on function public.limitar_envios() from public;

-- Avaliações não têm limite de quantidade nem bloqueio de comentário repetido.
drop trigger if exists limitar_envios on public.avaliacoes;

drop trigger if exists limitar_envios on public.mensagens;
create trigger limitar_envios before insert on public.mensagens
  for each row execute function public.limitar_envios();

drop trigger if exists limitar_envios on public.pedidos;
create trigger limitar_envios before insert on public.pedidos
  for each row execute function public.limitar_envios();

-- Visitantes (anon) não leem mensagens nem pedidos de ninguém.
revoke select, update, delete on public.mensagens from anon;
revoke select, update, delete on public.pedidos from anon;
revoke update, delete on public.avaliacoes from anon;