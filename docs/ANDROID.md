# Tactical Command — Android build (Capacitor)

Follows the Drive plan *"Tactical Command — Android Play Store Packaging & Deployment Plan (Antigravity Execution)"*,
with the version bumps Google Play needs in late 2026.

| Item | Value |
| --- | --- |
| App id / package | `com.kingithegreat.tacticalcommand` |
| Runtime | Capacitor **9** (plan said 6.x — 6 targets API 34, which Play no longer accepts) |
| minSdk / targetSdk / compileSdk | 26 / **37** / 37 (Play requires target ≥ 36 since 31 Aug 2026) |
| versionCode / versionName | 1 / 1.0.0 (`android/app/build.gradle`) — bump **both** for every upload |
| Web dir | `dist` (Vite). Capacitor serves it at `https://localhost/`, so root-absolute asset paths work; no `base: './'` needed |
| Permissions | `INTERNET` only |
| Orientation | Unlocked — portrait and landscape layouts are both supported |
| Status / nav bars | Edge-to-edge (Android 15+ forces it). `SystemBars.insetsHandling = 'css'` + `viewport-fit=cover`; the app pads with `env(safe-area-inset-*)` |
| Back button | `src/lib/backNav.ts`: closes a lobby panel → leaves tutorial/campaign/editor → asks before leaving a battle → exits only from the home hub |
| Icons / splash | `npm run android:assets` (source art in `resources/`, generated from `public/icon-512.svg`) |
| Offline | VS AI, Campaign, Pass & Play, Boot Camp and Map Editor run fully offline from the bundled files |
| Online sign-in | **Not in the app yet.** Google blocks its sign-in page inside Android WebViews; the app shows a clear message instead. See "Online play" below |

## Build on your PC (Antigravity terminal)

Needs: Node 24+, JDK 21, Android Studio (or the Android SDK command-line tools).

```bash
git pull
npm ci
npm run android:debug        # android/app/build/outputs/apk/debug/app-debug.apk
```

### Release bundle (.aab) for Play Console

1. Make the upload key once (keep it and both passwords safe and offline — losing it blocks updates):
   `keytool -genkey -v -keystore tactical-command-release.keystore -alias tactical-command -keyalg RSA -keysize 2048 -validity 10000`
2. Copy `android/keystore.properties.example` to `android/keystore.properties` and fill it in. Both the keystore and this file are git-ignored.
3. `npm run android:bundle` → `android/app/build/outputs/bundle/release/app-release.aab`

## Play Console (Aden)

- Create app → Game → Free or Paid (plan §2.5; no AdMob is wired in).
- Privacy policy URL: `https://comand.vercel.app/privacy` (rewrite added in `vercel.json`; live once this branch is deployed).
  Account deletion URL: `https://comand.vercel.app/account-deletion`.
- Listing copy, Data safety and content-rating answers: `store-assets/LISTING.md`. Feature graphic: `public/feature-graphic.png`.
  Phone screenshots: `store-assets/screenshots/`.
- Data safety: while online sign-in is off in the app, the Android build collects nothing. If native sign-in is added later,
  declare name + email (account management), as `LISTING.md` describes.
- Personal developer accounts: internal test → closed test with 12+ testers for 14 days → apply for production.

## Online play (later)

To bring Google sign-in into the app: add `@capacitor-firebase/authentication`, register an Android app in the Firebase
project with the package id above, add the **SHA-1 of the upload key and of the Play app-signing key**, put
`google-services.json` in `android/app/`, then switch `handleLogin` in `src/App.tsx` to the native plugin on Android.

## Old TWA route

`twa-manifest.json` / `PLAY_STORE_GUIDE.md` describe the earlier Bubblewrap (TWA) route with package
`com.tacticalcommand.app`. The Drive plan chose Capacitor, so use this file instead. Don't publish both package ids.
