# Bingus Tube

A YouTube-inspired video sharing site built for Cloudflare Pages and Supabase.

## Stack
- Cloudflare Pages for the static frontend and a small Pages Function that safely serves public Supabase configuration.
- Supabase Auth for accounts.
- Supabase Postgres with Row Level Security for videos, profiles, comments, likes, and subscriptions.
- Supabase Storage for private video files and public thumbnails.
- TUS resumable uploads for large video files.

## Setup
See [SETUP.md](./SETUP.md) for the Supabase SQL, Cloudflare Pages settings, and first deployment steps.

The browser only receives the Supabase publishable/anon key. **Never add a Supabase service-role/secret key to this repository or frontend.**

## UI reference
The first layout is based on the YouTube and YouTube Studio HTML captures supplied for this project. The APK assets will be integrated after the APK is provided.
