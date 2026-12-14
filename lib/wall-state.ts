'use client';
// SHARED — change only together with Coralie.
// How the iPad (and the phone) tell the wall what to show.
//
// Prototype version: works between browser tabs/windows on the SAME computer.
// Open the iPad screen in one window and the wall in another — when one calls
// setWallState(...), the other updates straight away.
// (For real separate devices we later swap this for a small server; the rest of
// the code can stay the same because everyone only uses these functions.)

import { useEffect, useState } from 'react';

export type WallScreen =
  | 'intro' | 'overview' | 'preview' | 'empty'      // Coralie
  | 'collection' | 'memory' | 'video' | 'sound'     // shared / Fabiana
  | 'adding';                                        // Fabiana

export type WallState = {
  screen: WallScreen;
  collectionId?: string;
  memoryId?: string;
  page?: number;
};

const KEY = 'community-archive:wall-state';
const CHANNEL = 'community-archive:wall';

export function setWallState(state: WallState) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(state));
  try { new BroadcastChannel(CHANNEL).postMessage(state); } catch { /* old browser: storage event still works */ }
}

export function getWallState(): WallState | null {
  if (typeof window === 'undefined') return null;
  try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; }
}

/** Use on wall screens: returns the latest state and re-renders when it changes. */
export function useWallState(fallback: WallState): WallState {
  const [state, setState] = useState<WallState>(fallback);
  useEffect(() => {
    const saved = getWallState();
    if (saved) setState(saved);
    let channel: BroadcastChannel | null = null;
    try { channel = new BroadcastChannel(CHANNEL); channel.onmessage = e => setState(e.data); } catch {}
    const onStorage = (e: StorageEvent) => { if (e.key === KEY && e.newValue) setState(JSON.parse(e.newValue)); };
    window.addEventListener('storage', onStorage);
    return () => { channel?.close(); window.removeEventListener('storage', onStorage); };
  }, []);
  return state;
}
