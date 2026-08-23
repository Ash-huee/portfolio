-- ============================================================
-- CONTACT MESSAGES TABLE
-- ============================================================
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now(),
  read boolean not null default false
);

-- Enable RLS
alter table public.contact_messages enable row level security;

-- Allow anonymous (public) users to INSERT only
create policy "anon can insert contact messages"
  on public.contact_messages
  for insert
  to anon
  with check (true);

-- Explicitly deny SELECT/UPDATE/DELETE for anon (redundant but clear)
-- No policies for select/update/delete = denied by default

-- ============================================================
-- PAGE VIEWS TABLE (OPTIONAL - uncomment to use)
-- ============================================================
-- create table if not exists public.page_views (
--   id uuid primary key default gen_random_uuid(),
--   path text not null,
--   created_at timestamptz not null default now()
-- );
--
-- alter table public.page_views enable row level security;
--
-- create policy "anon can insert page views"
--   on public.page_views
--   for insert
--   to anon
--   with check (true);