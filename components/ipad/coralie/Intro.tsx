'use client';
// Coralie — (P) Intro - Touch to start.
// The city slowly drifts behind a small welcome. Touching anywhere starts; the wall shows the overview.

import Link from 'next/link';
import { useEffect, useState } from 'react';
import QrSheet from '@/components/ipad/fabiana/QrSheet';
import CityMap from './CityMap';
import { DEFAULT_VIEW, type View } from './geo';
import { coverOf, visibleCollections } from './places';
import { sendWall } from './wall';
import './coralie.css';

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

      <Link href="/ipad/how" className="ipc-intro__touch" aria-label="Touch to start" />

      <section className="ipc-intro__panel">
        <h1 className="ipc-intro__title">Memories of<br />Eindhoven</h1>
        <p className="ipc-intro__sub">Photos, music and stories,<br />shared by the people who lived them.</p>
        <Link href="/ipad/how" className="ipc-start">Touch to start</Link>
        {/* schematic: QR A · Open saved collection (Fabiana's QR sheet, phone opens /phone/saved) */}
        <button type="button" className="ipc-intro__saved" onClick={() => setQr(true)}>Saved a collection before? Open it</button>
      </section>
      <section className="ipc-intro__how">
        <p className="ipc-label">How it works</p>
        <p>You choose here. The big screen in front of you shows it.</p>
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

      <p className="ipc-caption ipc-intro__caption">Touch the screen to begin</p>
      {qr && <div className="ipc-intro__qr"><QrSheet variant="open" onClose={() => setQr(false)} /></div>}
    </div>
  );
}
