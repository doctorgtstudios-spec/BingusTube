# Bingus Tube Android wrapper

This is a small Android WebView app for Bingus Tube. It loads https://BingusTube.pages.dev, keeps navigation inside the app, supports Android's file picker for browser uploads, and supports full-screen HTML video playback.

It is a separate app with package ID net.bingustube.app. It does not modify Google's YouTube APK, and it can be installed alongside the official YouTube app. The YouTube launcher icon was extracted from the user-supplied APK and used as a temporary icon reference.

## Build

Open the android-wrapper folder in Android Studio, or run:

    gradle --no-daemon assembleDebug

The debug APK is written to app/build/outputs/apk/debug/app-debug.apk.

The GitHub Actions workflow in .github/workflows/bingustube-android.yml builds and uploads the debug APK as an artifact when the wrapper files change or the workflow is manually run.

The wrapper loads the production URL from MainActivity.kt. Change HOME_URL there only if the Cloudflare Pages project uses another hostname.
