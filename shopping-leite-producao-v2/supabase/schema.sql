create extension if not exists pgcrypto;
create table if not exists public.animals(
id uuid primary key default gen_random_uuid(),lot text,name text not null,breed text not null,blood text,category text not null,
seller text,city text,state text,milk text,reproductive text,price numeric(12,2) default 0,installments text,video_url text,description text,
status text not null default 'available' check(status in('available','sold','hidden')),featured boolean not null default false,
photos jsonb not null default '[]'::jsonb,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table if not exists public.admin_users(email text primary key);
insert into public.admin_users(email) values('SEU_EMAIL_AQUI') on conflict do nothing;
create or replace function public.is_admin() returns boolean language sql security definer stable set search_path=public as $$
select exists(select 1 from public.admin_users where lower(email)=lower(coalesce(auth.jwt()->>'email','')));$$;
grant execute on function public.is_admin() to anon,authenticated;
alter table public.animals enable row level security;alter table public.admin_users enable row level security;
drop policy if exists "public read visible" on public.animals;create policy "public read visible" on public.animals for select to anon,authenticated using(status<>'hidden' or public.is_admin());
drop policy if exists "admin insert" on public.animals;create policy "admin insert" on public.animals for insert to authenticated with check(public.is_admin());
drop policy if exists "admin update" on public.animals;create policy "admin update" on public.animals for update to authenticated using(public.is_admin()) with check(public.is_admin());
drop policy if exists "admin delete" on public.animals;create policy "admin delete" on public.animals for delete to authenticated using(public.is_admin());
insert into storage.buckets(id,name,public) values('animal-photos','animal-photos',true) on conflict(id) do update set public=true;
drop policy if exists "public photos" on storage.objects;create policy "public photos" on storage.objects for select to public using(bucket_id='animal-photos');
drop policy if exists "admin upload photos" on storage.objects;create policy "admin upload photos" on storage.objects for insert to authenticated with check(bucket_id='animal-photos' and public.is_admin());
drop policy if exists "admin update photos" on storage.objects;create policy "admin update photos" on storage.objects for update to authenticated using(bucket_id='animal-photos' and public.is_admin());
drop policy if exists "admin delete photos" on storage.objects;create policy "admin delete photos" on storage.objects for delete to authenticated using(bucket_id='animal-photos' and public.is_admin());
