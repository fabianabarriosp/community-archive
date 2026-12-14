'use client';
// Coralie — (P) Discover map + Timeline.
// Left: search, "show memories from", themes, time. Middle: the city. Right: the "In view" list (open or closed).
// Tapping a photo shows it on the wall (preview) and opens a small card with "Open".

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { collections, memories, memoriesIn, type Collection } from '@/lib/memories';
import CityMap from './CityMap';
import StillThere from './StillThere';
import { useFlyView } from './useFlyView';
import { DEFAULT_VIEW } from './geo';
import { DECADES, coverOf, hasSound, pointOf, themes, visibleCollections } from './places';
import { leaveWall, sendWall } from './wall';
import './coralie.css';

export default function Discover({ startDecade = null, startList = true, askStillThere = false }: { startDecade?: string | null; startList?: boolean; askStillThere?: boolean }) {
  const { view, setView, flyTo, zoomBy } = useFlyView(DEFAULT_VIEW);
  const [decade, setDecade] = useState<string | null>(startDecade);
  const [theme, setTheme] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [listOpen, setListOpen] = useState(startList);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return visibleCollections().filter(c =>
      (!decade || c.decade === decade) &&
      (!theme || c.theme === theme) &&
      (!q || [c.title, c.place, c.decade, c.theme].some(t => t.toLowerCase().includes(q))));
  }, [decade, theme, query]);

  // the wall follows the filters: the stream glides to the chosen decade
  useEffect(() => { if (!selected) sendWall({ screen: 'overview', decade: decade ?? undefined }); }, [decade, selected]);
  useEffect(() => () => leaveWall(), []);

  const select = (c: Collection) => {
    setSelected(c.id);
    const [x, y] = pointOf(c);
    const w = Math.min(view.w, 520), h = w * (view.h / view.w);
    flyTo({ x: x - w / 2, y: y - h * 0.42, w, h });
    sendWall({ screen: 'preview', collectionId: c.id });
  };
  const close = () => setSelected(null);
  const sel = collections.find(c => c.id === selected) ?? null;

  // "In view": closest to the middle of the map first
  const cx = view.x + view.w / 2, cy = view.y + view.h / 2;
  const ranked = [...shown].sort((a, b) => {
    const [ax, ay] = pointOf(a), [bx, by] = pointOf(b);
    return Math.hypot(ax - cx, ay - cy) - Math.hypot(bx - cx, by - cy);
  });
  const inView = ranked.filter(c => { const [x, y] = pointOf(c); return x > view.x && x < view.x + view.w && y > view.y && y < view.y + view.h; });

  const perDecade = DECADES.map(d => memories.filter(m => m.decade === d).length);
  const most = Math.max(1, ...perDecade);

  return (
    <>
      <div className="ipc-mapfull">
        <CityMap items={shown} view={view} onView={setView} selected={selected} onSelect={id => { const c = collections.find(x => x.id === id); if (c) select(c); }} />
      </div>

      {/* LEFT: explore + filters */}
      <aside className="ipc-left">
        <section className="ipc-panel">
          <h1 className="ipc-title">Explore<br />the city</h1>
          <label className="ipc-search">
            <span className="ipc-visually-hidden">Search</span>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search street, name, year" />
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
          </label>
          <p className="ipc-label">Show memories from</p>
          {/* schematic: Filter → Open Map of City / Open Event List / Open Sub-Culture List */}
          <div className="ipc-chips">
            <span className="ipc-chip ipc-chip--on" aria-current="page">Map</span>
            <Link className="ipc-chip" href={`/ipad/collections?from=events${decade ? '&decade=' + decade : ''}`}>Events</Link>
            <Link className="ipc-chip" href={`/ipad/collections?from=scenes${decade ? '&decade=' + decade : ''}`}>Subcultures</Link>
          </div>
        </section>

        <section className="ipc-panel">
          <p className="ipc-label">Themes</p>
          <div className="ipc-chips">
            {themes().map(t => (
              <button key={t} type="button" className={`ipc-chip${theme === t ? ' ipc-chip--on' : ''}`} aria-pressed={theme === t} onClick={() => setTheme(theme === t ? null : t)}>{t}</button>
            ))}
          </div>
          <hr className="ipc-rule" />
          <div className="ipc-rowlabel"><p className="ipc-label">Time</p><Link href="/ipad/years" className="ipc-more">Pick a year ›</Link></div>
          <div className="ipc-time">
            {DECADES.map((d, i) => (
              <button key={d} type="button" className={`ipc-time__col${decade === d ? ' ipc-time__col--on' : ''}`} aria-pressed={decade === d}
                aria-label={`${d}, ${perDecade[i]} memories`} onClick={() => { setDecade(decade === d ? null : d); setSelected(null); }}>
                <span className={`ipc-time__bar${perDecade[i] ? '' : ' ipc-time__bar--empty'}`} style={{ height: perDecade[i] ? 6 + (perDecade[i] / most) * 26 : 4 }} />
                <span className="ipc-time__label">{d.slice(2)}</span>
              </button>
            ))}
          </div>
          {shown.length === 0 && (
            <Link className="ipc-nothing" href={`/ipad/empty?${decade ? 'decade=' + decade : 'place=Eindhoven'}`}>Nothing here yet — be the first →</Link>
          )}
        </section>
      </aside>

      {/* RIGHT: the list, open or closed */}
      {listOpen ? (
        <aside className="ipc-list" aria-label="Collections in view">
          <div className="ipc-list__head">
            <p className="ipc-label">In view <span className="ipc-count">[{inView.length}]</span></p>
            <button type="button" className="ipc-hide" onClick={() => setListOpen(false)}>Hide <span aria-hidden="true">›</span></button>
          </div>
          <div className="ipc-list__rows">
            {ranked.map((c, i) => {
              const first = i === inView.length && inView.length < ranked.length;
              return (
                <div key={c.id}>
                  {first && <p className="ipc-label ipc-list__further">Further away</p>}
                  <button type="button" className={`ipc-row${c.id === selected ? ' ipc-row--on' : ''}`} onClick={() => select(c)}>
                    <span className="ipc-row__img" style={coverOf(c) ? { backgroundImage: `url(${coverOf(c)})` } : undefined} />
                    <span className="ipc-row__text">
                      <b>{c.title}</b>
                      <span>{c.place} · {c.decade}</span>
                      <span className="ipc-row__tags">
                        <span className="ipc-infotag">{c.theme}</span>
                        {hasSound(c) && <span className="ipc-infotag ipc-infotag--dark">♪ Sound</span>}
                      </span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </aside>
      ) : (
        <button type="button" className="ipc-showlist" onClick={() => setListOpen(true)}>
          <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M0 1h16M0 6h16M0 11h16" stroke="currentColor" strokeWidth="1.8" /></svg>
          In view ({inView.length}) <span className="ipc-showlist__arrow" aria-hidden="true">‹</span>
        </button>
      )}

      {/* zoom */}
      <div className={`ipc-zoom${listOpen ? '' : ' ipc-zoom--wide'}`}>
        <button type="button" aria-label="Zoom in" onClick={() => zoomBy(0.7)}>+</button>
        <button type="button" aria-label="Zoom out" onClick={() => zoomBy(1 / 0.7)}>−</button>
      </div>

      {/* the chosen memory */}
      {sel && (
        <section className={`ipc-pick${listOpen ? '' : ' ipc-pick--wide'}`} aria-live="polite">
          <span className="ipc-pick__img" style={coverOf(sel) ? { backgroundImage: `url(${coverOf(sel)})` } : undefined} />
          <div className="ipc-pick__text">
            <span className="ipc-pick__meta">{sel.place} · {sel.decade} · {memoriesIn(sel.id).length} {memoriesIn(sel.id).length === 1 ? 'memory' : 'memories'}</span>
            <h2 className="ipc-pick__title">{sel.title}</h2>
            <Link className="ipc-open" href={hasSound(sel) ? `/ipad/sound?c=${sel.id}` : `/ipad/collection?c=${sel.id}`}>Open</Link>
          </div>
          <button type="button" className="ipc-x" aria-label="Close" onClick={close}>×</button>
        </section>
      )}

      <StillThere openNow={askStillThere} />
    </>
  );
}
