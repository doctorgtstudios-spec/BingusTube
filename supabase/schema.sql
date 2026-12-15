-- Bingus Tube database + Storage setup
-- Run this whole file in Supabase Dashboard > SQL Editor.
-- Uses a private video bucket; playback URLs are signed after database access is checked.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username ~ '^[a-z0-9_]{3,30}$'),
  display_name text not null default 'Bingus Tube user',
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 100),
  description text not null default '',
  video_path text not null unique,
  thumbnail_path text,
  duration numeric(10,2) not null default 0,
  is_short boolean not null default false,
  category text not null default 'People & Blogs',
  visibility text not null default 'public' check (visibility in ('public', 'unlisted', 'private')),
  status text not null default 'published' check (status in ('draft', 'published')),
  view_count bigint not null default 0,
  created_at timestamptz not null default now(),
  published_at timestamptz not null default now()
);

create index if not exists videos_feed_idx on public.videos (visibility, status, created_at desc);
create index if not exists videos_user_idx on public.videos (user_id, created_at desc);
create index if not exists videos_shorts_feed_idx on public.videos (published_at desc) where is_short = true and status = 'published' and visibility = 'public';
create index if not exists videos_title_search_idx on public.videos using gin (to_tsvector('simple', title));

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references public.videos(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  content text not null check (char_length(content) between 1 and 5000),
  created_at timestamptz not null default now()
);
create index if not exists comments_video_idx on public.comments (video_id, created_at desc);

create table if not exists public.likes (
  video_id uuid not null references public.videos(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (video_id, user_id)
);

create table if not exists public.subscriptions (
  subscriber_id uuid not null references public.profiles(id) on delete cascade,
  channel_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (subscriber_id, channel_id),
  check (subscriber_id <> channel_id)
);

-- Create a profile for every new account. The suffix guarantees a unique handle.
create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  clean_name text;
  chosen_display text;
begin
  clean_name := lower(regexp_replace(
    coalesce(new.raw_user_meta_data->>'username', split_part(coalesce(new.email, 'user'), '@', 1)),
    '[^a-zA-Z0-9_]', '', 'g'
  ));
  if length(clean_name) < 3 then clean_name := 'user'; end if;
  if exists (select 1 from public.profiles p where p.username = clean_name) then
    clean_name := left(clean_name, 21) || '_' || left(replace(new.id::text, '-', ''), 8);
  end if;
  clean_name := left(clean_name, 30);
  chosen_display := coalesce(nullif(new.raw_user_meta_data->>'display_name', ''), split_part(coalesce(new.email, 'Bingus Tube user'), '@', 1));

  insert into public.profiles (id, username, display_name)
  values (new.id, clean_name, chosen_display)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_bingustube on auth.users;
create trigger on_auth_user_created_bingustube
after insert on auth.users
for each row execute procedure public.create_profile_for_new_user();

alter table public.profiles enable row level security;
alter table public.videos enable row level security;
alter table public.comments enable row level security;
alter table public.likes enable row level security;
alter table public.subscriptions enable row level security;

drop policy if exists "Profiles are visible" on public.profiles;
create policy "Profiles are visible" on public.profiles
for select to anon, authenticated using (true);

drop policy if exists "Users update their own profile" on public.profiles;
create policy "Users update their own profile" on public.profiles
for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "Published videos and owners can read" on public.videos;
create policy "Published videos and owners can read" on public.videos
for select to anon, authenticated
using (
  (status = 'published' and visibility in ('public', 'unlisted'))
  or user_id = auth.uid()
);

drop policy if exists "Users upload their own videos" on public.videos;
create policy "Users upload their own videos" on public.videos
for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "Users edit their own videos" on public.videos;
create policy "Users edit their own videos" on public.videos
for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "Users delete their own videos" on public.videos;
create policy "Users delete their own videos" on public.videos
for delete to authenticated using (user_id = auth.uid());

drop policy if exists "Comments are visible with their video" on public.comments;
create policy "Comments are visible with their video" on public.comments
for select to anon, authenticated
using (exists (
  select 1 from public.videos v
  where v.id = comments.video_id
  and ((v.status = 'published' and v.visibility in ('public', 'unlisted')) or v.user_id = auth.uid())
));

drop policy if exists "Signed-in users comment on visible videos" on public.comments;
create policy "Signed-in users comment on visible videos" on public.comments
for insert to authenticated with check (
  user_id = auth.uid()
  and exists (
    select 1 from public.videos v where v.id = comments.video_id
    and ((v.status = 'published' and v.visibility in ('public', 'unlisted')) or v.user_id = auth.uid())
  )
);

drop policy if exists "Comment authors and video owners can delete comments" on public.comments;
create policy "Comment authors and video owners can delete comments" on public.comments
for delete to authenticated using (
  user_id = auth.uid()
  or exists (select 1 from public.videos v where v.id = comments.video_id and v.user_id = auth.uid())
);

drop policy if exists "Likes are visible" on public.likes;
create policy "Likes are visible" on public.likes
for select to anon, authenticated using (true);

drop policy if exists "Users like visible videos" on public.likes;
create policy "Users like visible videos" on public.likes
for insert to authenticated with check (
  user_id = auth.uid()
  and exists (select 1 from public.videos v where v.id = likes.video_id
    and v.status = 'published' and v.visibility in ('public', 'unlisted'))
);

drop policy if exists "Users remove their likes" on public.likes;
create policy "Users remove their likes" on public.likes
for delete to authenticated using (user_id = auth.uid());

drop policy if exists "Subscriptions are visible" on public.subscriptions;
create policy "Subscriptions are visible" on public.subscriptions
for select to anon, authenticated using (true);

drop policy if exists "Users subscribe as themselves" on public.subscriptions;
create policy "Users subscribe as themselves" on public.subscriptions
for insert to authenticated with check (subscriber_id = auth.uid());

drop policy if exists "Users unsubscribe as themselves" on public.subscriptions;
create policy "Users unsubscribe as themselves" on public.subscriptions
for delete to authenticated using (subscriber_id = auth.uid());

-- This RPC increments views only for published public/unlisted videos.
create or replace function public.increment_video_views(p_video_id uuid)
returns bigint
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare updated_count bigint;
begin
  update public.videos
  set view_count = view_count + 1
  where id = p_video_id
    and status = 'published'
    and visibility in ('public', 'unlisted')
  returning view_count into updated_count;
  return updated_count;
end;
$$;
grant execute on function public.increment_video_views(uuid) to anon, authenticated;

-- API grants are paired with RLS above; they do not bypass the policies.
grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.videos, public.comments, public.likes, public.subscriptions to anon, authenticated;
grant update on public.profiles to authenticated;
grant insert, update, delete on public.videos to authenticated;
grant insert, delete on public.comments to authenticated;
grant insert, delete on public.likes to authenticated;
grant insert, delete on public.subscriptions to authenticated;

-- A private bucket protects original video files. Thumbnails are public for fast feed rendering.
insert into storage.buckets (id, name, public)
values ('videos', 'videos', false), ('video-thumbnails', 'video-thumbnails', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists "Upload videos into your own folder" on storage.objects;
create policy "Upload videos into your own folder" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'videos'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Read only accessible video objects" on storage.objects;
create policy "Read only accessible video objects" on storage.objects
for select to anon, authenticated
using (
  bucket_id = 'videos'
  and (
    owner_id = auth.uid()::text
    or exists (
      select 1 from public.videos v
      where v.video_path = storage.objects.name
        and v.status = 'published'
        and (v.visibility in ('public', 'unlisted') or v.user_id = auth.uid())
    )
  )
);

drop policy if exists "Delete your own video objects" on storage.objects;
create policy "Delete your own video objects" on storage.objects
for delete to authenticated
using (
  bucket_id = 'videos'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Anyone can read thumbnails" on storage.objects;
create policy "Anyone can read thumbnails" on storage.objects
for select to anon, authenticated
using (bucket_id = 'video-thumbnails');

drop policy if exists "Upload thumbnails into your own folder" on storage.objects;
create policy "Upload thumbnails into your own folder" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'video-thumbnails'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Delete your own thumbnails" on storage.objects;
create policy "Delete your own thumbnails" on storage.objects
for delete to authenticated
using (
  bucket_id = 'video-thumbnails'
  and (storage.foldername(name))[1] = auth.uid()::text
);
