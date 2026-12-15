-- Bingus Tube Shorts migration
-- Run once in Supabase Dashboard > SQL Editor.
alter table public.videos
  add column if not exists is_short boolean not null default false;

create index if not exists videos_shorts_feed_idx
  on public.videos (published_at desc)
  where is_short = true and status = 'published' and visibility = 'public';
