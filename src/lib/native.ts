/**
 * Native (Capacitor / Android) glue. Every call is a no-op in the browser,
 * so the web build on Vercel/Firebase behaves exactly as before.
 */
import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';

export const isNativeApp = (): boolean => Capacitor.isNativePlatform();

type Unsub = () => void;

/**
 * Wire the Android back button and app pause/resume.
 * onBack returns true when it handled the press; false means "exit the app".
 */
export async function initNativeShell(opts: {
  onBack: () => boolean;
  onPause?: () => void;
  onResume?: () => void;
}): Promise<Unsub> {
  if (!isNativeApp()) return () => {};
  const { App } = await import('@capacitor/app');
  try {
    await SystemBars.setStyle({ style: SystemBarsStyle.Dark });
  } catch {
    // Non-fatal: older WebView or plugin missing.
  }
  const handles = await Promise.all([
    App.addListener('backButton', () => {
      if (!opts.onBack()) App.exitApp();
    }),
    App.addListener('pause', () => opts.onPause?.()),
    App.addListener('resume', () => opts.onResume?.()),
  ]);
  return () => { handles.forEach(h => h.remove()); };
}
