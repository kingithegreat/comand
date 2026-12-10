import { describe, expect, it } from 'vitest';
import { resolveBackAction } from './backNav';

const base = { gameMode: null, lobbyDock: 'play', campaignMissionId: null } as const;

describe('resolveBackAction', () => {
  it('exits only from the home hub', () => {
    expect(resolveBackAction({ ...base })).toEqual({ kind: 'exit-app' });
  });
  it('closes an open lobby panel first', () => {
    expect(resolveBackAction({ ...base, lobbyDock: 'codex' })).toEqual({ kind: 'close-dock' });
  });
  it('asks before leaving a local battle', () => {
    expect(resolveBackAction({ ...base, gameMode: 'local_ai' })).toEqual({ kind: 'confirm-leave-match', online: false });
    expect(resolveBackAction({ ...base, gameMode: 'local_p2p' })).toEqual({ kind: 'confirm-leave-match', online: false });
  });
  it('asks before leaving an online battle', () => {
    expect(resolveBackAction({ ...base, gameMode: 'online' })).toEqual({ kind: 'confirm-leave-match', online: true });
  });
  it('steps out of tutorial, campaign map and editor without a prompt', () => {
    for (const m of ['tutorial', 'campaign', 'map_editor'] as const) {
      expect(resolveBackAction({ ...base, gameMode: m })).toEqual({ kind: 'leave-screen' });
    }
  });
});
