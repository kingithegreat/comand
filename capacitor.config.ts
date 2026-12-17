import type { CapacitorConfig } from '@capacitor/cli';

// Android (Capacitor) shell for Tactical Command.
// Build steps live in docs/ANDROID.md. Signing keys are NEVER stored here.
const config: CapacitorConfig = {
  appId: 'com.kingithegreat.tacticalcommand',
  appName: 'Tactical Command',
  webDir: 'dist',
  android: {
    // Ship a release build that cannot be inspected from desktop Chrome.
    webContentsDebuggingEnabled: false,
    // The game's own UI handles every tap; no mixed content is needed.
    allowMixedContent: false,
  },
  server: {
    androidScheme: 'https',
  },
  plugins: {
    // Android 15+ is always edge-to-edge. Let the web layer pad itself with
    // env(safe-area-inset-*) (index.css --sa-* vars) via viewport-fit=cover.
    SystemBars: {
      insetsHandling: 'css',
      initialViewportFitValueHint: 'cover',
      style: 'DARK',
    },
    SplashScreen: {
      launchShowDuration: 1200,
      launchAutoHide: true,
      backgroundColor: '#09090b',
      showSpinner: false,
    },
  },
};

export default config;
