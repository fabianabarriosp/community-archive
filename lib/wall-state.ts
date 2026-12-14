'use client';
// SHARED — change only together with Coralie.
// How the iPad and the phone tell the wall what to show.
// Works across devices on the same Wi-Fi: everyone talks to /api/wall on the laptop.
// Use only these functions: setWallState(...) to send, useWallState(...) on wall screens to listen.

import { useEffect, useState } from 'react';

export type WallScreen =
  | 'intro' | 'overview' | 'preview' | 'empty'           // Coralie
  | 'collection' | 'memory' | 'video' | 'sound' | 'adding'; // Fabiana

export type WallState = {
  screen: WallScreen;
  collectionId?: string;
  memoryId?: string;
  page?: number;
};

export async function setWallState(state: WallState) {
  if (typeof window === 'undefined') return;
  try {
    await fetch('/api/wall', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(state) });
  } catch { /* offline: ignore in the prototype */ }
}

/** Use on wall screens: returns the latest state and updates about every second. */
export function useWallState(fallback: WallState): WallState {
  const [state, setState] = useState<WallState>(fallback);
  useEffect(() => {
    let version = -1;
    let stop = false;
    async function check() {
      try {
        const res = await fetch('/api/wall', { cache: 'no-store' });
        const data = await res.json();
        if (!stop && data.version !== version) { version = data.version; if (data.version > 0) setState(data.state); }
      } catch { /* try again next time */ }
    }
    check();
    const timer = setInterval(check, 800);
    return () => { stop = true; clearInterval(timer); };
  }, []);
  return state;
}
