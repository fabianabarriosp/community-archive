'use client';
// Coralie — the wall. Listens to the iPad (through /api/wall) and shows one of two looks, fading between them:
//   the line   → the stream of every memory (start screen, map, lists); glides to the chosen decade
//   the mosaic → everything else (a collection, one memory, a video, sound, adding, nothing found):
//                the chosen photos grow into big squares inside the mosaic (see MosaicWall)
// All screens live on this one page, so open /wall/overview on the projector and leave it there.
// `force` pins one screen, handy for testing a single screen without the iPad.

import { useEffect, useRef, useState } from 'react';
import { useCoralieWall, type CoralieWallState } from '@/components/ipad/coralie/wall';
import type { WallScreen } from '@/lib/wall-state';
import Stage from './Stage';
import Stream from './Stream';
import MosaicWall from './MosaicWall';

const MOSAIC: WallScreen[] = ['preview', 'collection', 'memory', 'video', 'sound', 'adding', 'empty'];
// seconds without news from the iPad before the wall falls back to the line
const QUIET_EMPTY = 90, QUIET_OTHER = 180;

export default function WallCoralie({ force, demo }: { force?: WallScreen; demo?: Partial<CoralieWallState> }) {
  const state = useCoralieWall({ screen: force ?? 'overview', ...demo });
  const live = !force;

  // after a while of silence from the iPad, go back to the line
  const [quiet, setQuiet] = useState(false);
  useEffect(() => {
    setQuiet(false);
    const t = setTimeout(() => setQuiet(true), (state.screen === 'empty' || state.screen === 'sound' ? QUIET_EMPTY : QUIET_OTHER) * 1000);
    return () => clearTimeout(t);
  }, [state]);

  // a forced page uses the live details when the iPad sends the same screen, otherwise its demo details
  const s: CoralieWallState = force ? (state.screen === force ? state : { screen: force, ...demo }) : state;
  let mosaic = MOSAIC.includes(s.screen);
  if (live && quiet && (s.screen === 'empty' || s.screen === 'preview' || (s.screen === 'sound' && s.playing === false))) mosaic = false;

  // while the mosaic fades out, keep showing what it showed
  const last = useRef<CoralieWallState | null>(null);
  if (mosaic) last.current = s;

  return (
    <Stage>
      <div className={`wc-layer${mosaic ? '' : ' wc-layer--on'}`}><Stream decade={mosaic ? undefined : s.decade} /></div>
      <div className={`wc-layer${mosaic ? ' wc-layer--on' : ''}`}><MosaicWall state={mosaic ? s : last.current} /></div>
    </Stage>
  );
}
