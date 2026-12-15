'use client';
// Coralie + Fabiana — (P) Intro: one start screen.
// Welcome + "How it works" (Fabiana's three steps) + Start exploring, over the slowly drifting city.
// The wall shows EINDHOVEN in photos; when the map opens, the letters break apart and the stream starts.
// Touching anywhere also starts. (Replaces the separate /ipad/how step.)

import Link from 'next/link';
import { useEffect, useState } from 'react';
import QrSheet from '@/components/ipad/fabiana/QrSheet';
import NumberBadge from '@/components/ui/NumberBadge';
import CityMap from './CityMap';
import { DEFAULT_VIEW, type View } from './geo';
import { coverOf, visibleCollections } from './places';
import { sendWall } from './wall';
import './coralie.css';

const STEPS = [
  { title: 'Choose here', text: 'Pick a place on the map or a year, then open a collection.' },
  { title: 'Watch the big screen', text: 'Everything you choose appears on the wall in front of you.' },
  { title: 'Take it home, or add yours', text: 'Scan a code to save a collection, or share your own memory.' },
];

export default function Intro() {
  const [view, setView] = useState<View>(DEFAULT_VIEW);
  const [now, setNow] = useState(0);
  const [qr, setQr] = useState(false);

  useEffect(() => { sendWall({ screen: 'intro' }); }, []); // wall shows EINDHOVEN in photos (Fabiana's /wall/intro)

  // slow drift so the screen never looks frozen
  useEffect(() => {
    let raf = 0; const t0 = performance.now();
    const step = (t: number) => {
      const s = (t - t0) / 1000;
      setView({ ...DEFAULT_VIEW, x: DEFAULT_VIEW.x + Math.sin(s / 14) * 30, y: DEFAULT_VIEW.y + Math.cos(s / 17) * 18 });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const t = setInterval(() => setNow(n => n + 1), 6000);
    return () => { cancelAnimationFrame(raf); clearInterval(t); };
  }, []);

  const withCover = visibleCollections().filter(c => coverOf(c));
  const onWall = withCover[now % Math.max(1, withCover.length)];

  return (
    <div className="ipc-intro">
      <CityMap items={visibleCollections()} view={view} interactive={false} />

      <Link href="/ipad/discover" className="ipc-intro__touch" aria-label="Start exploring" />

      <section className="ipc-intro__panel">
        <h1 className="ipc-intro__title">Memories of<br />Eindhoven</h1>
        <p className="ipc-intro__sub">Photos, music and stories,<br />shared by the people who lived them.</p>
        <ol className="ipc-steps" aria-label="How it works">
          {STEPS.map((st, i) => (
            <li key={st.title}>
              <NumberBadge n={i + 1} dark={i !== 1} />
              <span><b>{st.title}</b>{st.text}</span>
            </li>
          ))}
        </ol>
        <Link href="/ipad/discover" className="ipc-start">Start exploring</Link>
        {/* schematic: QR A · Open saved collection (Fabiana's QR sheet, phone opens /phone/saved) */}
        <button type="button" className="ipc-intro__saved" onClick={() => setQr(true)}>Saved a collection before? Open it</button>
      </section>

      {onWall && (
        <section className="ipc-intro__wall" key={onWall.id}>
          <div>
            <p className="ipc-intro__walllabel">On the wall now</p>
            <h2>{onWall.title}</h2>
            <p className="ipc-intro__wallmeta">{onWall.place} · {onWall.decade}</p>
          </div>
          <span style={{ backgroundImage: `url(${coverOf(onWall)})` }} />
        </section>
      )}

      <p className="ipc-caption ipc-intro__caption">Touch the screen to start</p>
      {qr && <div className="ipc-intro__qr"><QrSheet variant="open" onClose={() => setQr(false)} /></div>}
    </div>
  );
}
