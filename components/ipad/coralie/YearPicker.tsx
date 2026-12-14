'use client';
// Coralie — (P) Year Picker. Seven decades side by side; empty ones invite you to add the first memory.
// Tapping a decade makes the stream on the wall glide to it; "Show on the map" opens Discover with that decade.

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Decade from '@/components/ui/Decade';
import { memories } from '@/lib/memories';
import StillThere from './StillThere';
import { DECADES, pictureOf } from './places';
import { sendWall } from './wall';
import './coralie.css';

export default function YearPicker() {
  const [decade, setDecade] = useState<string | null>(null);
  useEffect(() => { sendWall({ screen: 'overview', decade: decade ?? undefined }); }, [decade]);

  return (
    <div className="ipc-years">
      <header>
        <h1 className="ipc-title">Which time<br />do you want to see?</h1>
        <p className="ipc-years__sub">Dashed years have no memories yet. You can be the first.</p>
      </header>

      <div className="ipc-years__row">
        {DECADES.map(d => {
          const list = memories.filter(m => m.decade === d);
          const pic = list.map(pictureOf).find(Boolean);
          const on = decade === d;
          if (!list.length) return (
            <Link key={d} href={`/ipad/empty?decade=${d}`} className="ipc-year ipc-year--empty">
              <Decade decade={d} size={38} />
              <span className="ipc-year__plus" aria-hidden="true">+</span>
              <span className="ipc-year__count">Add yours</span>
            </Link>
          );
          return (
            <button key={d} type="button" className={`ipc-year${on ? ' ipc-year--on' : ''}`} aria-pressed={on} onClick={() => setDecade(on ? null : d)}>
              <Decade decade={d} size={38} />
              <span className="ipc-year__img" style={pic ? { backgroundImage: `url(${pic})` } : undefined} />
              <span className="ipc-year__count">{list.length} {list.length === 1 ? 'memory' : 'memories'}</span>
            </button>
          );
        })}
      </div>

      <footer className="ipc-years__foot">
        {decade
          ? <><p className="ipc-caption">The wall shows the {decade}</p><Link className="ipc-open ipc-open--wide" href={`/ipad/discover?decade=${decade}`}>Show on the map</Link><Link className="ipc-open ipc-open--wide" href={`/ipad/collections?decade=${decade}`}>Show collections</Link></>
          : <p className="ipc-caption">The wall shows all years</p>}
      </footer>
      <StillThere />
    </div>
  );
}
