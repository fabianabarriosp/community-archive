'use client';
// Coralie — (P) Collections overview. Every collection as a photo; decades on the left, themes on the right.
// Tap a collection: it grows on the wall (preview) and gets an "Open" button. Wall / Map / Sound switch at the bottom.

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { memories, memoriesIn } from '@/lib/memories';
import StillThere from './StillThere';
import { DECADES, EVENT_THEMES, SCENE_THEMES, coverOf, hasSound, themes, visibleCollections } from './places';
import { leaveWall, sendWall } from './wall';
import './coralie.css';

// from = 'events' → the Event list, 'scenes' → the Sub-culture list (schematic: Filter → Open Event List / Open Sub-Culture List)
type From = 'events' | 'scenes';
const TITLE: Record<From, string> = { events: 'Events', scenes: 'Subcultures' };

export default function CollectionsOverview({ soundOnly = false, from, startDecade = null }: { soundOnly?: boolean; from?: From; startDecade?: string | null }) {
  const [decade, setDecade] = useState<string | null>(startDecade);
  const [theme, setTheme] = useState<string | null>(null);
  const [picked, setPicked] = useState<string | null>(null);

  const inList = (t: string) => !from || (from === 'events' ? EVENT_THEMES : SCENE_THEMES).includes(t);
  const shown = visibleCollections().filter(c => inList(c.theme) && (!decade || c.decade === decade) && (!theme || c.theme === theme) && (!soundOnly || hasSound(c)));
  const sounds = memories.filter(m => m.type === 'audio').length;

  useEffect(() => { if (!picked) sendWall({ screen: 'overview', decade: decade ?? undefined }); }, [decade, picked]);
  useEffect(() => () => leaveWall(), []);

  const pick = (id: string) => {
    if (picked === id) { setPicked(null); return; }
    setPicked(id);
    sendWall({ screen: 'preview', collectionId: id });
  };

  return (
    <div className="ipc-over">
      <header className="ipc-over__head">
        <h1 className="ipc-title">{soundOnly ? 'Collections with sound' : from ? TITLE[from] : 'All collections'}<br />{decade ?? '1950 — now'}</h1>
        <p className="ipc-label">{memories.length} memories · {sounds} {sounds === 1 ? 'sound' : 'sounds'} · {visibleCollections().length} collections</p>
      </header>

      <nav className="ipc-over__side" aria-label="Decades">
        <button type="button" className={`ipc-side${!decade ? ' ipc-side--on' : ''}`} onClick={() => setDecade(null)}>All years</button>
        {DECADES.map(d => (
          <button key={d} type="button" className={`ipc-side${decade === d ? ' ipc-side--on' : ''}`} aria-pressed={decade === d} onClick={() => { setDecade(decade === d ? null : d); setPicked(null); }}>{d}</button>
        ))}
      </nav>

      <div className="ipc-over__grid">
        {shown.map(c => {
          const on = c.id === picked, n = memoriesIn(c.id).length;
          return (
            <div key={c.id} className={`ipc-tile${on ? ' ipc-tile--on' : ''}`}>
              <button type="button" className="ipc-tile__btn" onClick={() => pick(c.id)} aria-pressed={on}>
                <span className="ipc-tile__img" style={coverOf(c) ? { backgroundImage: `url(${coverOf(c)})` } : undefined}>
                  {hasSound(c) && <span className="ipc-infotag ipc-infotag--dark ipc-tile__sound">♪ Sound</span>}
                </span>
                <span className="ipc-tile__name">{c.title}</span>
                <span className="ipc-tile__meta">{c.theme} · {c.decade} · {n} {n === 1 ? 'memory' : 'memories'}</span>
              </button>
              {on && <Link className="ipc-open ipc-tile__open" href={hasSound(c) ? `/ipad/sound?c=${c.id}` : `/ipad/collection?c=${c.id}`}>Open</Link>}
            </div>
          );
        })}
        {shown.length === 0 && (
          <Link href={`/ipad/empty?${decade ? 'decade=' + decade : 'place=Eindhoven'}`} className="ipc-tile ipc-tile--empty">
            <b>Nothing here yet</b><span>Be the first to add one →</span>
          </Link>
        )}
      </div>

      <nav className="ipc-over__side ipc-over__side--right" aria-label="Themes">
        <button type="button" className={`ipc-side${!theme ? ' ipc-side--on' : ''}`} onClick={() => setTheme(null)}>All</button>
        {themes().filter(inList).map(t => (
          <button key={t} type="button" className={`ipc-side${theme === t ? ' ipc-side--on' : ''}`} aria-pressed={theme === t} onClick={() => { setTheme(theme === t ? null : t); setPicked(null); }}>{t}</button>
        ))}
      </nav>

      <nav className="ipc-switch" aria-label="View">
        <Link href="/ipad/discover">Map</Link>
        <Link href="/ipad/collections?from=events" className={from === 'events' ? 'ipc-switch--on' : ''}>Events</Link>
        <Link href="/ipad/collections?from=scenes" className={from === 'scenes' ? 'ipc-switch--on' : ''}>Subcultures</Link>
        <Link href="/ipad/collections" className={!soundOnly && !from ? 'ipc-switch--on' : ''}>All</Link>
        <Link href="/ipad/collections?sound=1" className={soundOnly ? 'ipc-switch--on' : ''}>♪ Sound</Link>
      </nav>

      <StillThere />
    </div>
  );
}
