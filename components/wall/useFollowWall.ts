'use client';
// Fabiana — keeps my wall pages in step with the iPad.
// Each wall page says which screen(s) it shows. When the iPad asks for something else,
// the wall moves to the page that shows it (Coralie's live wall is /wall/overview).
// Add ?test to the address to stay on one screen while testing.
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWallState, type WallState, type WallScreen } from '@/lib/wall-state';

export const WALL_PAGES: Partial<Record<WallScreen, string>> = {
  intro: '/wall/intro',
  collection: '/wall/collection',
  memory: '/wall/memory',
  video: '/wall/video',
  adding: '/wall/adding',
};

export function useFollowWall(mine: WallScreen[], fallback: WallState, onLeave?: () => void, leaveDelay = 0): WallState {
  const router = useRouter();
  const state = useWallState(fallback);
  useEffect(() => {
    if (mine.includes(state.screen)) return;
    if (typeof window !== 'undefined' && window.location.search.includes('test')) return; // ?test = stay on this screen while testing
    const target = WALL_PAGES[state.screen] ?? '/wall/overview';
    onLeave?.();
    const t = setTimeout(() => router.push(target), leaveDelay);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.screen]);
  return state;
}
