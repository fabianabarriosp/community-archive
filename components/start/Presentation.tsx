'use client';
// SHARED — presentation mode: the real iPad screens and the real wall side by side, both live.
// Use the iPad on the left with your mouse; the wall on the right follows. Scan QR codes with your phone.
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { setWallState } from '@/lib/wall-state';
import './start.css';

function Screen({ src, w, h, title, k }: { src: string; w: number; h: number; title: string; k: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / w));
    ro.observe(el); return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={box} className="pr-screen" style={{ aspectRatio: `${w} / ${h}` }}>
      <iframe key={k} src={src} title={title} width={w} height={h} style={{ transform: `scale(${scale})` }} allow="autoplay" />
    </div>
  );
}

export default function Presentation() {
  const [run, setRun] = useState(0);
  useEffect(() => { setWallState({ screen: 'intro' }); }, [run]);
  return (
    <div className="pr-page">
      <header className="pr-bar">
        <p className="pr-bar__title"><b>Memories of Eindhoven</b> · live prototype</p>
        <button className="st-btn st-btn--line" onClick={() => setRun(r => r + 1)}>↺ Restart</button>
        <Link href="/" className="st-btn st-btn--line">Exit</Link>
      </header>
      <div className="pr-row">
        <figure className="pr-device pr-device--ipad">
          <div className="pr-ipad"><Screen src="/ipad" w={1180} h={820} title="iPad" k={run} /></div>
          <figcaption><b>iPad</b> · the visitor chooses here</figcaption>
        </figure>
        <figure className="pr-device pr-device--wall">
          <div className="pr-wall"><Screen src="/wall/overview" w={1920} h={1080} title="Wall" k={run} /></div>
          <figcaption><b>Wall</b> · the projection everyone in the room sees</figcaption>
        </figure>
      </div>
      <p className="pr-hint">Tip: scan a QR code on the iPad with your own phone to try the phone screens.</p>
    </div>
  );
}
