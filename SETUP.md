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

## Google sign-in

Bingus Tube includes a Continue with Google button on both the sign-in and sign-up pages. It uses Supabase Auth OAuth; no Google client secret belongs in this repository or in frontend variables.

One-time provider setup:

1. In Google Cloud Console, create or select a project and open Google Auth Platform.
2. Configure the OAuth consent screen / branding and create an OAuth Client ID with application type **Web application**.
3. Add this to **Authorized JavaScript origins**:
   - `https://bingustube.pages.dev`
4. Add this exact URI to **Authorized redirect URIs**:
   - `https://logllxatmsftlymqqyzv.supabase.co/auth/v1/callback`
5. Copy the Google Client ID and Client Secret.
6. In Supabase Dashboard → Authentication → Sign In / Providers → Google, enable Google and paste the Client ID and Client Secret, then save.
7. In Supabase Dashboard → Authentication → URL Configuration, make sure the Site URL is `https://bingustube.pages.dev` and the Redirect URLs list contains `https://bingustube.pages.dev/**`.

The redirect URI configured in Google must point to the Supabase Auth callback, not directly to Bingus Tube. Supabase then returns the authenticated user to Bingus Tube. The app asks Google to show the account picker on each sign-in.

The Supabase profile trigger creates a Bingus Tube profile for new Google users as well. If the Google provider is not enabled yet, the button shows a setup message.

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

## Current first-version scope

Included: home feed, category filtering, title search, sign-up/sign-in, channel pages, video watch pages, signed private-bucket playback, resumable video uploads, optional custom thumbnails, comments, likes, subscriptions, watch history, Watch later, liked videos, and a basic Studio content page.

Not included yet: video transcoding and adaptive streaming, automatic thumbnail generation, playlists, Shorts playback/editor, creator analytics, notifications, content moderation tools, and full native-app/APK integration. Those can be added in later passes after the base project is deployed and tested.

## Security notes

- The browser receives only the Supabase publishable/anon key.
- Original video files stay in a private bucket. The app generates time-limited signed URLs only after the video row passes the read policy.
- Public thumbnails are intentionally separate from original video files.
- Never relax Row Level Security to make an error disappear. Fix the specific policy instead.
