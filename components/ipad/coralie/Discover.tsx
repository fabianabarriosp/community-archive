'use client';
// Coralie — (P) Discover map.
// User test 2: guided step by step (like IKEA instructions): 1 pick a time, 2 pick a theme, 3 tap a photo.
// Tap a photo on the map and the collection opens straight away (one tap, no extra panel).
// Same bottom bar as the lists. Zoom in far enough and every collection stands on its own.

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import NumberBadge from '@/components/ui/NumberBadge';
import type { Collection } from '@/lib/memories';
import CityMap from './CityMap';
import Hotbar from './Hotbar';
import StillThere from './StillThere';
import { useFlyView } from './useFlyView';
import { DEFAULT_VIEW } from './geo';
import { DECADES, hasSound, themes, visibleCollections } from './places';
import { leaveWall, sendWall } from './wall';
import './coralie.css';

export default function Discover({ startDecade = null, askStillThere = false }: { startDecade?: string | null; askStillThere?: boolean }) {
  const router = useRouter();
  const { view, setView, zoomBy } = useFlyView(DEFAULT_VIEW);
  const [decade, setDecade] = useState<string | null>(startDecade);
  const [theme, setTheme] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const shown = useMemo(() => visibleCollections().filter(c => (!decade || c.decade === decade) && (!theme || c.theme === theme)), [decade, theme]);

  // the wall follows: the stream glides to the chosen decade
  useEffect(() => { if (!selected) sendWall({ screen: 'overview', decade: decade ?? undefined }); }, [decade, selected]);
  useEffect(() => () => leaveWall(), []);

  // one tap: straight into the collection (the collection page puts it on the wall)
  const select = (c: Collection) => {
    setSelected(c.id);
    router.push(hasSound(c) ? `/ipad/sound?c=${c.id}` : `/ipad/collection?c=${c.id}`);
  };
  const step = !decade ? 1 : !theme ? 2 : 3; // the step we suggest next (all steps can be skipped)

  return (
    <>
      <div className="ipc-mapfull">
        <CityMap items={shown} view={view} onView={setView} selected={selected} onSelect={id => { const c = shown.find(x => x.id === id); if (c) select(c); }} />
      </div>

      {/* LEFT: the steps */}
      <aside className="ipc-left ipc-guide" aria-label="Explore the city in three steps">
        <h1 className="ipc-title">Explore the city</h1>

        <section className={`ipc-step${step === 1 ? ' ipc-step--now' : ''}`}>
          <p className="ipc-step__head"><NumberBadge n={1} dark={step !== 1} /> Pick a time</p>
          <div className="ipc-chips">
            <button type="button" className={`ipc-chip${!decade ? ' ipc-chip--on' : ''}`} aria-pressed={!decade} onClick={() => { setDecade(null); setSelected(null); }}>All</button>
            {DECADES.map(d => (
              <button key={d} type="button" className={`ipc-chip${decade === d ? ' ipc-chip--on' : ''}`} aria-pressed={decade === d}
                onClick={() => { setDecade(decade === d ? null : d); setSelected(null); }}>{d.slice(2)}</button>
            ))}
          </div>
        </section>

        <section className={`ipc-step${step === 2 ? ' ipc-step--now' : ''}`}>
          <p className="ipc-step__head"><NumberBadge n={2} dark={step !== 2} /> Pick a theme</p>
          <div className="ipc-chips">
            <button type="button" className={`ipc-chip${!theme ? ' ipc-chip--on' : ''}`} aria-pressed={!theme} onClick={() => { setTheme(null); setSelected(null); }}>All</button>
            {themes().map(t => (
              <button key={t} type="button" className={`ipc-chip${theme === t ? ' ipc-chip--on' : ''}`} aria-pressed={theme === t}
                onClick={() => { setTheme(theme === t ? null : t); setSelected(null); }}>{t}</button>
            ))}
          </div>
        </section>

        <section className={`ipc-step${step === 3 ? ' ipc-step--now' : ''}`}>
          <p className="ipc-step__head"><NumberBadge n={3} dark={step !== 3} /> Tap a photo on the map</p>
          {shown.length > 0
            ? <p className="ipc-step__hint">Photos close together? Pinch or press + to zoom in.</p>
            : <Link className="ipc-nothing" href={`/ipad/empty?${decade ? 'decade=' + decade : 'place=Eindhoven'}`}>Nothing here yet — be the first →</Link>}
        </section>
      </aside>

      {/* zoom */}
      <div className="ipc-zoom ipc-zoom--wide">
        <button type="button" aria-label="Zoom in" onClick={() => zoomBy(0.6)}>+</button>
        <button type="button" aria-label="Zoom out" onClick={() => zoomBy(1 / 0.6)}>−</button>
      </div>

      <Hotbar active="map" />
      <StillThere openNow={askStillThere} />
    </>
  );
}
