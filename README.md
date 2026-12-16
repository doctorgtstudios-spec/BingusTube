# Bingus Tube

A YouTube-inspired video platform for Cloudflare Pages, Supabase, and an Android WebView app.

## Features

- Home feed, category browsing, search, channels, subscriptions and Shorts.
- Watch player with seek, volume, speed, captions, theater mode, fullscreen and picture-in-picture where supported.
- Supabase Auth, private video storage, public thumbnails and resumable TUS uploads.
- Comments, likes, playlists, Watch later, watch history and subscriber notifications.
- Creator Studio: dashboard, content manager, video editor, channel analytics, comment moderation, manual WebVTT subtitles, channel customization, upload defaults, and status pages for monetization, copyright and licensed audio.
- Responsive desktop and mobile layouts, mobile navigation, a dedicated five-section Studio mobile bar, installable PWA shell, and Android WebView wrapper.

## Tech stack and security

- Cloudflare Pages serves the static frontend and the `/api/config` Pages Function.
- Supabase Auth and Postgres Row Level Security manage accounts and content.
- Supabase Storage keeps original videos private and thumbnails public.
- Only a Supabase publishable/anon key is sent to the browser. Never commit a service-role/secret key.

## Setup

Follow [SETUP.md](./SETUP.md). For an existing Supabase project, run the Creator Suite migration after your base schema. Shorts can use the RPC or the direct-query fallback in the app.

## Android app

The Android wrapper in [android-wrapper](./android-wrapper/) provides a native file picker, fullscreen video, external-link handling, and Downloads integration. GitHub Actions builds a debug APK and publishes it as a workflow artifact.

## Supplied Android resources

The provided `res.zip` was inspected and selected UI resources were integrated:
- YouTube Sans Bold font (used for selected high-emphasis labels).
- YouTube vector icon paths and raster icons for controls and navigation.
- The play-mark asset used for the Bingus Tube brand mark.

The app keeps Bingus Tube branding and its own Supabase backend. It does not import Google's private application code or Android system shaders.
