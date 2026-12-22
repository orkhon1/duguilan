-- Run this once in Supabase Dashboard > SQL Editor.
create table if not exists public.student_achievements (
  id uuid primary key default gen_random_uuid(),
  student_name text not null,
  club text not null,
  teacher_name text not null,
  title text not null,
  event text,
  year text,
  detail text,
  photo_path text not null,
  created_at timestamptz not null default now()
);

alter table public.student_achievements enable row level security;
revoke all on table public.student_achievements from anon, authenticated;
grant select on table public.student_achievements to anon, authenticated;
grant insert on table public.student_achievements to authenticated;

drop policy if exists "Public can view student achievements" on public.student_achievements;
create policy "Public can view student achievements"
  on public.student_achievements for select to anon, authenticated using (true);
drop policy if exists "Signed-in teachers can add student achievements" on public.student_achievements;
create policy "Signed-in teachers can add student achievements"
  on public.student_achievements for insert to authenticated with check (true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('student-achievements', 'student-achievements', true, 5242880, array['image/jpeg'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Signed-in teachers can upload achievement photos" on storage.objects;
create policy "Signed-in teachers can upload achievement photos"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'student-achievements');
-- Club work gallery. Public visitors can view projects; signed-in teachers can add them.
create table if not exists public.club_projects (
  id uuid primary key default gen_random_uuid(),
  club_id text not null,
  club_name text not null,
  title text not null,
  description text not null,
  media_path text not null,
  media_type text not null,
  teacher_name text not null,
  created_at timestamptz not null default now()
);

alter table public.club_projects enable row level security;
revoke all on table public.club_projects from anon, authenticated;
grant select on table public.club_projects to anon, authenticated;
grant insert on table public.club_projects to authenticated;

drop policy if exists "Public can view club projects" on public.club_projects;
create policy "Public can view club projects"
  on public.club_projects for select to anon, authenticated using (true);
drop policy if exists "Signed-in teachers can add club projects" on public.club_projects;
create policy "Signed-in teachers can add club projects"
  on public.club_projects for insert to authenticated with check (true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('club-projects', 'club-projects', true, 41943040, array['image/jpeg','image/png','image/webp','video/mp4','video/webm','video/quicktime'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Signed-in teachers can upload club project media" on storage.objects;
create policy "Signed-in teachers can upload club project media"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'club-projects');