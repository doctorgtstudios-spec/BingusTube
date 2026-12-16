-- Bingus Tube Creator Suite migration
-- Run once in Supabase SQL Editor after supabase/schema.sql.
-- Adds playlists, captions, creator analytics, notifications, and channel branding.

alter table public.profiles
  add column if not exists description text not null default '',
  add column if not exists banner_url text;

create table if not exists public.playlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 150),
  description text not null default '',
  visibility text not null default 'public' check (visibility in ('public','unlisted','private')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists playlists_user_idx on public.playlists(user_id, updated_at desc);
alter table public.playlists enable row level security;

drop policy if exists "Public playlists and owner can read" on public.playlists;
create policy "Public playlists and owner can read" on public.playlists
for select to anon, authenticated using (visibility in ('public','unlisted') or user_id = auth.uid());

drop policy if exists "Users create their own playlists" on public.playlists;
create policy "Users create their own playlists" on public.playlists
for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "Users edit their own playlists" on public.playlists;
create policy "Users edit their own playlists" on public.playlists
for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "Users delete their own playlists" on public.playlists;
create policy "Users delete their own playlists" on public.playlists
for delete to authenticated using (user_id = auth.uid());

create table if not exists public.playlist_videos (
  playlist_id uuid not null references public.playlists(id) on delete cascade,
  video_id uuid not null references public.videos(id) on delete cascade,
  added_at timestamptz not null default now(),
  primary key (playlist_id, video_id)
);
create index if not exists playlist_videos_video_idx on public.playlist_videos(video_id);
alter table public.playlist_videos enable row level security;

drop policy if exists "Playlist items visible with playlist" on public.playlist_videos;
create policy "Playlist items visible with playlist" on public.playlist_videos
for select to anon, authenticated using (
  exists (select 1 from public.playlists p where p.id = playlist_id and (p.visibility in ('public','unlisted') or p.user_id = auth.uid()))
);

drop policy if exists "Playlist owners add visible videos" on public.playlist_videos;
create policy "Playlist owners add visible videos" on public.playlist_videos
for insert to authenticated with check (
  exists (select 1 from public.playlists p where p.id = playlist_id and p.user_id = auth.uid())
  and exists (select 1 from public.videos v where v.id = video_id and v.status = 'published' and v.visibility = 'public')
);

drop policy if exists "Playlist owners remove items" on public.playlist_videos;
create policy "Playlist owners remove items" on public.playlist_videos
for delete to authenticated using (
  exists (select 1 from public.playlists p where p.id = playlist_id and p.user_id = auth.uid())
);

create table if not exists public.video_captions (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references public.videos(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  language text not null default 'en' check (language ~ '^[a-zA-Z0-9_-]{2,12}$'),
  label text not null default 'English',
  vtt text not null default 'WEBVTT' check (char_length(vtt) <= 2000000),
  updated_at timestamptz not null default now(),
  unique (video_id, language)
);
create index if not exists video_captions_video_idx on public.video_captions(video_id);
alter table public.video_captions enable row level security;

drop policy if exists "Captions visible with video" on public.video_captions;
create policy "Captions visible with video" on public.video_captions
for select to anon, authenticated using (
  exists (select 1 from public.videos v where v.id = video_id and ((v.status = 'published' and v.visibility in ('public','unlisted')) or v.user_id = auth.uid()))
);

drop policy if exists "Video owners manage captions" on public.video_captions;
create policy "Video owners manage captions" on public.video_captions
for all to authenticated using (
  user_id = auth.uid() and exists (select 1 from public.videos v where v.id = video_id and v.user_id = auth.uid())
) with check (
  user_id = auth.uid() and exists (select 1 from public.videos v where v.id = video_id and v.user_id = auth.uid())
);

create table if not exists public.analytics_events (
  id bigint generated always as identity primary key,
  video_id uuid not null references public.videos(id) on delete cascade,
  channel_id uuid not null references public.profiles(id) on delete cascade,
  viewer_id uuid references auth.users(id) on delete set null,
  event_type text not null default 'view' check (event_type in ('view')),
  created_at timestamptz not null default now()
);
create index if not exists analytics_events_channel_date_idx on public.analytics_events(channel_id, created_at desc);
create index if not exists analytics_events_video_date_idx on public.analytics_events(video_id, created_at desc);
alter table public.analytics_events enable row level security;

drop policy if exists "Creators can read their own analytics" on public.analytics_events;
create policy "Creators can read their own analytics" on public.analytics_events
for select to authenticated using (channel_id = auth.uid());

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  type text not null default 'new_video',
  video_id uuid references public.videos(id) on delete cascade,
  message text not null default '',
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists notifications_recipient_date_idx on public.notifications(recipient_id, created_at desc);
create unique index if not exists notifications_new_video_unique_idx
  on public.notifications(recipient_id, video_id, type) where video_id is not null;
alter table public.notifications enable row level security;

drop policy if exists "Users read their notifications" on public.notifications;
create policy "Users read their notifications" on public.notifications
for select to authenticated using (recipient_id = auth.uid());

drop policy if exists "Users mark their notifications read" on public.notifications;
create policy "Users mark their notifications read" on public.notifications
for update to authenticated using (recipient_id = auth.uid()) with check (recipient_id = auth.uid());

grant select on public.playlists, public.playlist_videos to anon, authenticated;
grant insert, update, delete on public.playlists, public.playlist_videos to authenticated;
grant select on public.video_captions to anon, authenticated;
grant insert, update, delete on public.video_captions to authenticated;
grant select on public.analytics_events to authenticated;
grant select on public.notifications to authenticated;
revoke update on public.notifications from authenticated;
grant update (read_at) on public.notifications to authenticated;
grant usage, select on sequence public.analytics_events_id_seq to authenticated;

-- Views are still counted by the existing RPC; this also records the day-by-day
-- view history required by the Creator Studio analytics pages.
create or replace function public.increment_video_views(p_video_id uuid)
returns bigint
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  updated_count bigint;
  owner_id uuid;
begin
  update public.videos
  set view_count = view_count + 1
  where id = p_video_id
    and status = 'published'
    and visibility in ('public', 'unlisted')
  returning view_count, user_id into updated_count, owner_id;

  if updated_count is not null then
    insert into public.analytics_events(video_id, channel_id, viewer_id, event_type)
    values (p_video_id, owner_id, auth.uid(), 'view');
  end if;
  return updated_count;
end;
$$;
grant execute on function public.increment_video_views(uuid) to anon, authenticated;

-- Notify subscribers once when a video becomes public and published.
create or replace function public.notify_subscribers_new_video()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare should_notify boolean := false;
begin
  if new.status = 'published' and new.visibility = 'public' then
    if tg_op = 'INSERT' then
      should_notify := true;
    else
      should_notify := old.status is distinct from 'published' or old.visibility is distinct from 'public';
    end if;
  end if;

  if should_notify then
    insert into public.notifications(recipient_id, actor_id, type, video_id, message)
    select s.subscriber_id, new.user_id, 'new_video', new.id,
      coalesce(p.display_name, p.username, 'A channel') || ' uploaded ' || new.title
    from public.subscriptions s
    join public.profiles p on p.id = new.user_id
    where s.channel_id = new.user_id
      and s.subscriber_id <> new.user_id
    on conflict do nothing;
  end if;
  return new;
end;
$$;

drop trigger if exists videos_notify_subscribers on public.videos;
create trigger videos_notify_subscribers
after insert or update of status, visibility on public.videos
for each row execute function public.notify_subscribers_new_video();

notify pgrst, 'reload schema';
