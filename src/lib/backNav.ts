/**
 * Android hardware back-button decisions. Pure so it can be unit-tested.
 * The plan (Tactical Command Android plan §2.3) asks that back steps the
 * player "home" instead of killing the app, and only exits from the hub.
 */
export type BackGameMode =
  | 'local_ai' | 'local_p2p' | 'online' | 'online_coop'
  | 'tutorial' | 'campaign' | 'map_editor' | null;

export interface BackState {
  gameMode: BackGameMode;
  lobbyDock: string;
  campaignMissionId: string | null;
}

export type BackAction =
  | { kind: 'exit-app' }
  | { kind: 'close-dock' }
  | { kind: 'leave-screen' }
  | { kind: 'confirm-leave-match'; online: boolean };

export function resolveBackAction(s: BackState): BackAction {
  if (s.gameMode === 'local_ai' || s.gameMode === 'local_p2p') {
    return { kind: 'confirm-leave-match', online: false };
  }
  if (s.gameMode === 'online' || s.gameMode === 'online_coop') {
    return { kind: 'confirm-leave-match', online: true };
  }
  if (s.gameMode) return { kind: 'leave-screen' };
  if (s.lobbyDock && s.lobbyDock !== 'play') return { kind: 'close-dock' };
  return { kind: 'exit-app' };
}
