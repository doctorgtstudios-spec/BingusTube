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

## Android app

An optional Android WebView wrapper is in [android-wrapper](./android-wrapper/). It opens the deployed Bingus Tube website, supports the system file picker for video uploads, and supports full-screen HTML video. It uses a separate package ID and does not replace or repackage the official YouTube application.

The supplied YouTube APK was inspected for its launcher resource; a launcher icon asset is included as a visual reference. A GitHub Actions workflow builds a debug APK and publishes it as a workflow artifact.
