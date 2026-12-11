-- so7ba-platform isolated `so7ba` schema. Target ONLY tsjnjprrvypwsizxgwsc.
-- NEVER on fouad-tables (xniilkeiaygntssuixwd). NEVER touches M&M public/RPCs.
-- Only public refs: guarded legacy copy from public.so7ba_* (section 3).
create schema if not exists so7ba;
grant usage on schema so7ba to anon, authenticated, service_role;
grant all on all tables in schema so7ba to service_role;
grant all on all sequences in schema so7ba to service_role;
alter default privileges in schema so7ba grant all on tables to service_role;
alter default privileges in schema so7ba grant all on sequences to service_role;

create table if not exists so7ba.leads (
  id uuid primary key default gen_random_uuid(),
  client_name text not null, business_name text, phone text not null,
  city text,
  package text check (package in ('Starter QR','Growth Pro','Enterprise Multi-Branch')),
  notes text,
  status text not null default 'new' check (status in ('new','contacted','qualified','won','archived')),
  source text not null default 'website',
  created_at timestamptz not null default now()
);
create index if not exists idx_leads_status_created on so7ba.leads(status, created_at desc);
create index if not exists idx_leads_created on so7ba.leads(created_at desc);

create table if not exists so7ba.demo_orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text,
  table_no text not null default 'Takeaway',
  items jsonb not null default '[]'::jsonb,
  total numeric(10,2) not null default 0,
  status text not null default 'pending' check (status in ('pending','preparing','ready','completed','cancelled')),
  created_at timestamptz not null default now()
);
create index if not exists idx_demo_orders_created on so7ba.demo_orders(created_at desc);
create index if not exists idx_demo_orders_status on so7ba.demo_orders(status, created_at desc);

do $$
begin
  if to_regclass('public.so7ba_leads') is not null then
    insert into so7ba.leads(id,client_name,business_name,phone,city,package,notes,status,source,created_at)
    select id,client_name,business_name,phone,city,package,notes,status,source,created_at
    from public.so7ba_leads on conflict(id) do nothing;
  end if;
  if to_regclass('public.so7ba_demo_orders') is not null then
    insert into so7ba.demo_orders(id,customer_name,table_no,items,total,status,created_at)
    select id,customer_name,table_no,items,total,status,created_at
    from public.so7ba_demo_orders on conflict(id) do nothing;
  end if;
end $$;

alter table so7ba.leads enable row level security;
alter table so7ba.demo_orders enable row level security;
drop policy if exists leads_anon_insert on so7ba.leads;
create policy leads_anon_insert on so7ba.leads for insert to anon with check (true);
drop policy if exists leads_authenticated_all on so7ba.leads;
create policy leads_authenticated_all on so7ba.leads for all to authenticated using (true) with check (true);
drop policy if exists demo_orders_anon_insert on so7ba.demo_orders;
create policy demo_orders_anon_insert on so7ba.demo_orders for insert to anon with check (true);
drop policy if exists demo_orders_anon_select on so7ba.demo_orders;
create policy demo_orders_anon_select on so7ba.demo_orders for select to anon using (true);
drop policy if exists demo_orders_authenticated_all on so7ba.demo_orders;
create policy demo_orders_authenticated_all on so7ba.demo_orders for all to authenticated using (true) with check (true);
grant insert on so7ba.leads to anon;
grant select, insert, update, delete on so7ba.leads to authenticated;
grant insert, select on so7ba.demo_orders to anon;
grant select, insert, update, delete on so7ba.demo_orders to authenticated;
grant all on so7ba.leads, so7ba.demo_orders to service_role;
alter table so7ba.leads replica identity full;
alter table so7ba.demo_orders replica identity full;
do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='so7ba' and tablename='leads') then
    alter publication supabase_realtime add table so7ba.leads;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='so7ba' and tablename='demo_orders') then
    alter publication supabase_realtime add table so7ba.demo_orders;
  end if;
end $$;
comment on table so7ba.leads is 'so7ba-platform leads (was public.so7ba_leads).';
comment on table so7ba.demo_orders is 'so7ba-platform demo orders (was public.so7ba_demo_orders).';
notify pgrst, 'reload schema';
-- LATER (separate step, after REST+deploy verified): drop public.so7ba_leads / public.so7ba_demo_orders.

