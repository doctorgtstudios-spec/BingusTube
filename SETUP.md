# Bingus Tube setup

This repository is prepared for Cloudflare Pages + Supabase. It is a static frontend with one Pages Function at /api/config and direct browser-to-Supabase uploads.

## 1. Create a Supabase project

Create a project in Supabase, then open SQL Editor → New query and run the complete file at supabase/schema.sql.

The SQL creates:
- Profiles linked to Supabase Auth users.
- Videos, comments, likes, and subscriptions tables with Row Level Security.
- A private videos Storage bucket for original video files.
- A public video-thumbnails bucket for thumbnails.
- Policies that restrict uploads to the signed-in user's own folder.
- A view-count RPC used by watch pages.

Do not skip the SQL step. The app expects these exact table and bucket names.

## 2. Add Supabase configuration to Cloudflare Pages

In Supabase, open Project Settings → API and copy:
- Project URL
- Publishable key (or the legacy anon key)

In Cloudflare, open Workers & Pages → your Bingus Tube Pages project → Settings → Variables and Secrets. Add these variables for both Production and Preview:

| Variable | Value |
| --- | --- |
| SUPABASE_URL | Your Supabase Project URL |
| SUPABASE_PUBLISHABLE_KEY | Your Supabase publishable key |

The Pages Function returns this public client configuration to the browser. The publishable/anon key is designed for browser use and is protected by the database and Storage RLS policies.

Never put a Supabase service-role/secret key in this repo or in a browser variable. The app does not need it.

Optional: set SUPABASE_STORAGE_HOST to your project's direct Storage hostname plus no path, for example https://PROJECT_REF.storage.supabase.co, if you use a custom Supabase hostname arrangement. Otherwise the app derives the direct Storage host from SUPABASE_URL.

## 3. Connect the GitHub repo to Cloudflare Pages

Create a Pages project and connect this repository:

- Repository: doctorgtstudios-spec/BingusTube
- Production branch: main
- Framework preset: None
- Build command: exit 0
- Build output directory: . (repository root)

The functions directory and _routes.json are already in the repo. Cloudflare's static HTML deployment guide recommends exit 0 when using Pages Functions without a build step. Cloudflare Pages will deploy the /api/config Function and serve the frontend as static assets.

Your intended site address can be https://BingusTube.pages.dev. Cloudflare project names are unique and case-insensitive; use bingustube as the Pages project name if it is available.

## 4. Configure Supabase Auth URLs

In Supabase Authentication → URL Configuration:
- Set the Site URL to https://BingusTube.pages.dev (use the actual Pages hostname if Cloudflare assigns a different one).
- Add the production domain to the Redirect URLs list.
- Add your local development URL if you test locally.

If email confirmation is enabled, new accounts must confirm their email before signing in. The profile row is created automatically by the SQL trigger after signup.

## 5. Disable email confirmation (password-only accounts)

To allow people to sign up and sign in without verifying an email address, turn off email confirmation in the Supabase project:

1. Open Supabase Dashboard → Authentication → Sign In / Providers → Email.
2. Turn off **Confirm email** (the exact label may appear as **Email confirmations**).
3. Save the provider settings.

This is a project-level Supabase Auth setting; frontend code cannot securely override it. With confirmation disabled, Supabase can return an authenticated session immediately after a successful signup. Existing accounts that are already created can sign in with their existing password once the setting is disabled. A user who never set or no longer knows their password can use the Forgot password flow.

The signup UI no longer shows a resend-verification control. If Supabase still has Confirm email enabled, the app explains that the project setting must be turned off.

## 5. Check the Storage upload limit

Video uploads use the TUS resumable protocol and send 6 MB chunks directly from the browser to Supabase Storage. This is the recommended Supabase path for larger files and unstable connections.

The maximum file size is still controlled by your Supabase project's Storage settings and plan. Open Storage → Settings and raise the global file-size limit to the size you actually want to support. Do not assume the TUS protocol bypasses the project's configured file-size limit or storage quota.

For best browser compatibility, upload MP4 files encoded with H.264 video and AAC audio, or WebM files using codecs supported by the viewer's browser. This initial version stores the original upload; it does not transcode videos.

## 6. First test

1. Open the deployed site and confirm the feed loads.
2. Create an account and sign in.
3. Open Create → Upload videos.
4. Upload a short MP4 and wait for the progress to reach 100%.
5. Open the new watch page in a private/incognito window. A public video should play without signing in.
6. Try an unlisted link and a private video to check visibility behavior.
7. Add a comment, like the video, and subscribe to the channel.

## Current feature scope

Included in the repository:
- Home feed, search, categories, channel pages, subscriptions and Shorts.
- Watch player controls, captions, theater mode, fullscreen and picture-in-picture where supported.
- Accounts, uploads, private video storage, public thumbnails, comments, likes and subscriptions.
- Watch history, Watch later, liked videos and playlists.
- Creator Studio dashboard, content editing, analytics, comment moderation, creator-provided WebVTT captions, channel customization and upload defaults.
- Subscriber notifications, installable PWA shell and Android WebView wrapper.

Not connected yet:
- Ad revenue, memberships, donations or creator payouts.
- Copyright fingerprint matching, automated claim disputes or automated takedown workflows.
- A licensed music catalogue.
- Automatic speech-to-text captions or machine translation.
- Video transcoding/adaptive bitrate streaming, scheduled publishing, live streaming, and native offline downloads with protected media.

The Studio sections for unavailable external services show their status instead of displaying invented metrics or controls that cannot work.

## 7. Enable the Creator Suite database features

For an existing project where `schema.sql` is already installed, open Supabase Dashboard → SQL Editor → New query and run:

```text
supabase/creator-suite-migration.sql
```

This migration adds:
- Channel description and banner fields.
- Playlists and playlist items with Row Level Security.
- Creator-provided WebVTT caption tracks.
- Per-view analytics events recorded by the existing view-count RPC.
- Subscriber notifications when a channel publishes a public video.

Do not re-run the base schema on a populated project just to enable these features. Run the migration above after the existing base tables are present.

For a new project, run `supabase/schema.sql` first. The Shorts RPC in `supabase/shorts-rpc.sql` is optional now: the app falls back to a direct RLS-protected query if the RPC is missing. The direct query still requires the base `videos.is_short` column, which is already included in the repository's current base schema.


## Security notes

- The browser receives only the Supabase publishable/anon key.
- Original video files stay in a private bucket. The app generates time-limited signed URLs only after the video row passes the read policy.
- Public thumbnails are intentionally separate from original video files.
- Never relax Row Level Security to make an error disappear. Fix the specific policy instead.
