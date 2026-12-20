# HANDOFF — Tactical Command (`comand`)
- **Updated:** 2026-12-21 12:15 NZDT
- **Last Tool:** Antigravity
- **Commit:** `335afd5` (`main`, GitHub `kingithegreat/comand`)

## Verified State
- **Live Web / PWA:** https://comand.vercel.app (Privacy & Account Deletion URLs live).
- **Android Shell (Capacitor 9):** `PR #29` merged (`com.kingithegreat.tacticalcommand`, min/target/compile SDK `26/37/37`, offline modes work).
- **CI Release Bundle Workflow:** `PR #30` (`release-aab.yml`) merged on `2026-12-21`.
- **Debug APK:** Built locally at `C:\Users\adenk\Downloads\Tactical_Command_APK\tactical-command-debug-apk\app-debug.apk`.
- **Monetization Status:** **Not wired yet** — `handlePurchaseTheme` in `src/App.tsx` uses free in-game credits only (no Stripe/Lemon Squeezy/AdMob).

## Known Issues / Blockers
- Google sign-in is disabled inside Android WebViews (needs `@capacitor-firebase/authentication` + `google-services.json` if online play is added to Android later).
- Play Console developer profile verification pending (Aden action; `$25 USD` fee already paid).
- Recommended monetization path: Stripe/Lemon Squeezy on web/PWA + itch.io first (avoid AdMob on sideloaded APKs).

## Exact Next 3 Steps
1. Sideload `app-debug.apk` on S23+ to verify edge-to-edge safe areas & hardware back button.
2. Complete Play Console developer profile verification and add `ANDROID_KEYSTORE_*` GitHub repo secrets when ready for signed `.aab`.
3. Decide whether to wire Stripe or Lemon Squeezy checkout into `comand.vercel.app` for direct monetization.
