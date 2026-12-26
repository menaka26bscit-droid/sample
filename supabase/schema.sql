create table if not exists public.student_data (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.student_data enable row level security;

grant select, insert, update, delete on public.student_data to authenticated;

drop policy if exists "Students can read their own data" on public.student_data;
create policy "Students can read their own data"
  on public.student_data
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Students can create their own data" on public.student_data;
create policy "Students can create their own data"
  on public.student_data
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Students can update their own data" on public.student_data;
create policy "Students can update their own data"
  on public.student_data
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Students can delete their own data" on public.student_data;
create policy "Students can delete their own data"
  on public.student_data
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);
