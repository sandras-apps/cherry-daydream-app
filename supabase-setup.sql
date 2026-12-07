-- Cherry Daydream: run once in Supabase > SQL Editor

-- 1. One row of app data per person, readable only by its owner
create table if not exists public.app_state (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  json text not null,
  updated bigint not null default 0
);
alter table public.app_state enable row level security;
grant select, insert, update, delete on public.app_state to authenticated;
create policy "own data: read"   on public.app_state for select to authenticated using (auth.uid() = user_id);
create policy "own data: add"    on public.app_state for insert to authenticated with check (auth.uid() = user_id);
create policy "own data: change" on public.app_state for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own data: delete" on public.app_state for delete to authenticated using (auth.uid() = user_id);

-- 2. Private photo storage: everyone only sees their own folder
insert into storage.buckets (id, name, public) values ('photos', 'photos', false)
on conflict (id) do nothing;
create policy "own photos: read"   on storage.objects for select to authenticated using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own photos: add"    on storage.objects for insert to authenticated with check (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own photos: change" on storage.objects for update to authenticated using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own photos: delete" on storage.objects for delete to authenticated using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
