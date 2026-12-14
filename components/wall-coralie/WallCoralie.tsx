'use client';
// Coralie — the wall. Listens to the iPad (through /api/wall) and shows the right screen, fading between them.
//   overview → the stream (glides to the chosen decade)
//   preview  → photos grow where they hang (picking a collection on the map or in a list, before opening it)
//   sound    → the record
//   empty    → nothing here yet
// If the iPad asks for one of Fabiana's wall screens (intro, collection, memory, video, adding), the wall goes to her page.
// `force` pins one screen, handy for testing a single screen without the iPad.

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCoralieWall, type CoralieWallState } from '@/components/ipad/coralie/wall';
import Stage from './Stage';
import Stream from './Stream';
import Grow from './Grow';
import SoundWall from './SoundWall';
import EmptyWall from './EmptyWall';

type Mine = 'overview' | 'preview' | 'sound' | 'empty';
const FABIANA: Record<string, string> = { intro: '/wall/intro', collection: '/wall/collection', memory: '/wall/memory', video: '/wall/video', adding: '/wall/adding' };
// seconds without news from the iPad before the wall falls back to the stream
const QUIET_EMPTY = 90, QUIET_PREVIEW = 180;

export default function WallCoralie({ force, demo }: { force?: Mine; demo?: Partial<CoralieWallState> }) {
  const router = useRouter();
  const state = useCoralieWall({ screen: force ?? 'overview', ...demo });
  const live = !force;

  useEffect(() => { if (live && FABIANA[state.screen]) router.push(FABIANA[state.screen]); }, [live, state.screen, router]);

  // remember when the iPad last told us something; after QUIET seconds of silence, fall back to the stream
  const [quiet, setQuiet] = useState(false);
  useEffect(() => {
    setQuiet(false);
    const t = setTimeout(() => setQuiet(true), (state.screen === 'empty' || state.screen === 'sound' ? QUIET_EMPTY : QUIET_PREVIEW) * 1000);
    return () => clearTimeout(t);
  }, [state]);

  // a forced page uses the live details when the iPad sends the same screen, otherwise its demo details
  const s: CoralieWallState = force ? (state.screen === force ? state : { screen: force, ...demo }) : state;
  let screen: Mine = (['overview', 'preview', 'sound', 'empty'] as const).includes(s.screen as Mine) ? (s.screen as Mine) : 'overview';
  if (live && quiet && (screen === 'empty' || screen === 'preview' || (screen === 'sound' && !s.playing))) screen = 'overview';

  return (
    <Stage>
      {/* the stream keeps running underneath, so going back to the overview is instant */}
      <div className={`wc-layer${screen === 'overview' ? ' wc-layer--on' : ''}`}><Stream decade={screen === 'overview' ? s.decade : undefined} /></div>
      <div className={`wc-layer${screen === 'preview' ? ' wc-layer--on' : ''}`}>{screen === 'preview' && <Grow collectionId={s.collectionId} memoryId={s.memoryId} />}</div>
      <div className={`wc-layer${screen === 'sound' ? ' wc-layer--on' : ''}`}>{screen === 'sound' && <SoundWall {...s} />}</div>
      <div className={`wc-layer${screen === 'empty' ? ' wc-layer--on' : ''}`}>{screen === 'empty' && <EmptyWall district={s.district} decade={s.decade} />}</div>
    </Stage>
  );
}
