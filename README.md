# Tactical Command

Turn-based tactics game (React + Vite + Firebase). Live web build: https://comand.vercel.app

## Run locally

```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint && npm test && npm run build
```

## Android

Capacitor app id `com.kingithegreat.tacticalcommand`. Full steps: [docs/ANDROID.md](docs/ANDROID.md).

```bash
npm run android:debug    # debug APK
npm run android:bundle   # signed release .aab (needs android/keystore.properties)
```
