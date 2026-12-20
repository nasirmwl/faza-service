-- Monthly counter for Place Details requests. Stores a month and a count only.
-- Run once in the existing Supabase SQL editor. It is not applied automatically.

create table if not exists faza.place_detail_requests (
  month_key text primary key,
  request_count integer not null check (request_count > 0 and request_count <= 900)
);

alter table faza.place_detail_requests enable row level security;

revoke all on table faza.place_detail_requests from public, anon, authenticated;

create or replace function faza.reserve_place_detail_request()
returns boolean
language plpgsql
security definer
set search_path = faza
as $$
declare
  reserved integer;
begin
  insert into faza.place_detail_requests (month_key, request_count)
  values (to_char(timezone('America/Los_Angeles', now()), 'YYYY-MM'), 1)
  on conflict (month_key) do update
  set request_count = faza.place_detail_requests.request_count + 1
  where faza.place_detail_requests.request_count < 900
  returning request_count into reserved;

  return reserved is not null;
end;
$$;

revoke all on function faza.reserve_place_detail_request() from public, anon, authenticated;
grant execute on function faza.reserve_place_detail_request() to service_role;
