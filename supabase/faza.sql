-- Faza Service content schema. Lives apart from the dashboard's tables in the
-- same Supabase project, and is deliberately not in that project's migration
-- history. To undo: drop schema faza cascade, then delete the policies and the
-- faza-media bucket.

create schema if not exists faza;
grant usage on schema faza to anon, authenticated;

-- One row per editable section. A section with no row uses the defaults in code.
create table faza.content (
  key text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create table faza.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

alter table faza.content enable row level security;
alter table faza.admins enable row level security;

grant select on faza.content to anon, authenticated;
grant insert, update on faza.content to authenticated;
grant select on faza.admins to authenticated;

create policy "content is public" on faza.content
  for select to anon, authenticated using (true);

create policy "admins insert content" on faza.content
  for insert to authenticated
  with check (exists (select 1 from faza.admins a where a.user_id = (select auth.uid())));

create policy "admins update content" on faza.content
  for update to authenticated
  using (exists (select 1 from faza.admins a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from faza.admins a where a.user_id = (select auth.uid())));

create policy "users see own admin row" on faza.admins
  for select to authenticated using (user_id = (select auth.uid()));

-- Uploaded images: public to read, admins only to add.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('faza-media', 'faza-media', true, 4194304, array['image/jpeg', 'image/png', 'image/webp']);

create policy "faza admins upload media" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'faza-media'
    and exists (select 1 from faza.admins a where a.user_id = (select auth.uid()))
  );
