-- =====================================================================
-- so7ba-platform — NEW schema (replaces so7ba-platform-v1)
-- Target project ONLY: solimanabdelfatah65-eng's Project
-- ref: tsjnjprrvypwsizxgwsc  (https://tsjnjprrvypwsizxgwsc.supabase.co)
-- NEVER run this on fouad-tables (xniilkeiaygntssuixwd).
-- Idempotent: safe to re-run. Drops v1 objects, then creates v2 tables.
-- =====================================================================

-- 1) Drop old v1 helper schema + every v1 function in public/private ----
drop schema if exists private cascade;

do $$
declare
  r record;
begin
  for r in
    select p.oid::regprocedure as sig
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname in ('public', 'private')
      and not exists (
        select 1 from pg_depend d
        where d.objid = p.oid and d.deptype = 'e'
      )
  loop
    execute format('drop function if exists %s cascade', r.sig);
  end loop;
end $$;

-- 2) Drop ALL existing public tables (v1 leftovers: leads, orders,
--    menu_items, cafe_tables, audit_logs, cashiers, customers, menu,
--    inventory, visits, admin_settings, login_attempts, order_keys,
--    menu_backup, ...) so the database is 100% clean. Idempotent. ------
do $$
declare
  r record;
begin
  for r in
    select tablename from pg_tables where schemaname = 'public'
  loop
    execute format('drop table if exists public.%I cascade', r.tablename);
  end loop;
end $$;

-- 3) Agency leads / client pipeline -------------------------------------
create table public.so7ba_leads (
  id            uuid primary key default gen_random_uuid(),
  client_name   text not null,
  business_name text,
  phone         text not null,
  city          text,
  package       text check (package in ('Starter QR', 'Growth Pro', 'Enterprise Multi-Branch')),
  notes         text,
  status        text not null default 'new'
                check (status in ('new', 'contacted', 'qualified', 'won', 'archived')),
  source        text not null default 'website',
  created_at    timestamptz not null default now()
);
create index idx_so7ba_leads_status_created on public.so7ba_leads (status, created_at desc);
create index idx_so7ba_leads_created on public.so7ba_leads (created_at desc);

-- 4) Live sandbox demo orders -------------------------------------------
create table public.so7ba_demo_orders (
  id            uuid primary key default gen_random_uuid(),
  customer_name text,
  table_no      text not null default 'Takeaway',
  items         jsonb not null default '[]'::jsonb,
  total         numeric(10, 2) not null default 0,
  status        text not null default 'pending'
                check (status in ('pending', 'preparing', 'ready', 'completed', 'cancelled')),
  created_at    timestamptz not null default now()
);
create index idx_so7ba_demo_orders_created on public.so7ba_demo_orders (created_at desc);
create index idx_so7ba_demo_orders_status on public.so7ba_demo_orders (status, created_at desc);

-- 5) Row Level Security --------------------------------------------------
alter table public.so7ba_leads enable row level security;
alter table public.so7ba_demo_orders enable row level security;

-- Leads: visitors (anon) may only INSERT; admins (authenticated) full CRUD
create policy "so7ba_leads anon insert"
  on public.so7ba_leads for insert to anon with check (true);
create policy "so7ba_leads admin select"
  on public.so7ba_leads for select to authenticated using (true);
create policy "so7ba_leads admin update"
  on public.so7ba_leads for update to authenticated using (true) with check (true);
create policy "so7ba_leads admin delete"
  on public.so7ba_leads for delete to authenticated using (true);

-- Demo orders: anon may INSERT + SELECT (live sandbox + realtime feed);
-- authenticated admins full CRUD
create policy "so7ba_demo_orders anon insert"
  on public.so7ba_demo_orders for insert to anon with check (true);
create policy "so7ba_demo_orders anon select"
  on public.so7ba_demo_orders for select to anon using (true);
create policy "so7ba_demo_orders admin select"
  on public.so7ba_demo_orders for select to authenticated using (true);
create policy "so7ba_demo_orders admin update"
  on public.so7ba_demo_orders for update to authenticated using (true) with check (true);
create policy "so7ba_demo_orders admin delete"
  on public.so7ba_demo_orders for delete to authenticated using (true);

grant insert on public.so7ba_leads to anon;
grant select, update, delete on public.so7ba_leads to authenticated;
grant insert, select on public.so7ba_demo_orders to anon;
grant select, insert, update, delete on public.so7ba_demo_orders to authenticated;

-- 6) Realtime ------------------------------------------------------------
alter table public.so7ba_leads replica identity full;
alter table public.so7ba_demo_orders replica identity full;

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'so7ba_leads'
  ) then
    alter publication supabase_realtime add table public.so7ba_leads;
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'so7ba_demo_orders'
  ) then
    alter publication supabase_realtime add table public.so7ba_demo_orders;
  end if;
end $$;
