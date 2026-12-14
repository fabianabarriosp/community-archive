'use client';
// Coralie — talks to the wall through the SHARED lib/wall-state.ts, without changing it.
// My wall screens need a bit more than the shared type has (decade, district, sound position),
// so I send those as extra fields. The /api/wall mailbox stores whatever it gets.
// TODO together with Fabiana: move `decade`, `district`, `playing`, `at` into the shared WallState.

import { setWallState, useWallState, type WallState } from '@/lib/wall-state';

export type CoralieWallState = WallState & {
  decade?: string;      // overview: which part of the stream glides to the middle
  district?: string;    // empty result: which place has nothing yet
  playing?: boolean;    // sound: is it playing on the wall speakers
  at?: number;          // sound: position in seconds when this was sent
  sentAt?: number;      // sound: Date.now() when this was sent, so the wall can keep counting
  showPhotos?: boolean; // sound: show the collection's photos behind the record
};

let lastSend = 0;

export function sendWall(state: CoralieWallState) {
  lastSend = Date.now();
  return setWallState(state as WallState);
}

async function wallVersion(): Promise<number> {
  try { const r = await fetch('/api/wall', { cache: 'no-store' }); return (await r.json()).version ?? -1; } catch { return -1; }
}

/** Call when leaving a screen: the wall goes back to the stream, unless another screen already told it something new. */
export function leaveWall() {
  const left = Date.now();
  const before = wallVersion();
  setTimeout(async () => {
    if (lastSend > left) return;                       // one of my screens took over (also covers React's double mount in dev)
    if ((await wallVersion()) !== (await before)) return; // someone else (e.g. Fabiana's screen) took over
    setWallState({ screen: 'overview' });
  }, 450);
}

export function useCoralieWall(fallback: CoralieWallState): CoralieWallState {
  return useWallState(fallback as WallState) as CoralieWallState;
}
