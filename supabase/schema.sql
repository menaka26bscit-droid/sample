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

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'student-documents',
  'student-documents',
  false,
  10485760,
  array['application/pdf', 'image/png', 'image/jpeg']
)
on conflict (id) do update
set name = excluded.name,
    public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Students can read their own documents" on storage.objects;
create policy "Students can read their own documents"
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'student-documents'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "Students can upload their own documents" on storage.objects;
create policy "Students can upload their own documents"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'student-documents'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "Students can update their own documents" on storage.objects;
create policy "Students can update their own documents"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'student-documents'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'student-documents'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "Students can delete their own documents" on storage.objects;
create policy "Students can delete their own documents"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'student-documents'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
