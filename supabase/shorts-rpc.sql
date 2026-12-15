-- Bingus Tube Shorts RPC
-- Run this in Supabase SQL Editor after the main schema is installed.

create or replace function public.get_public_shorts()
returns jsonb
language sql
stable
security invoker
set search_path = public, pg_temp
as $$
  select coalesce(
    jsonb_agg(
      to_jsonb(v) || jsonb_build_object(
        'profiles',
        case when p.id is null then null else jsonb_build_object(
          'username', p.username,
          'display_name', p.display_name,
          'avatar_url', p.avatar_url
        ) end
      )
      order by v.published_at desc
    ),
    '[]'::jsonb
  )
  from public.videos v
  left join public.profiles p on p.id = v.user_id
  where v.is_short = true
    and v.status = 'published'
    and v.visibility = 'public';
$$;

grant execute on function public.get_public_shorts() to anon, authenticated;

notify pgrst, 'reload schema';
