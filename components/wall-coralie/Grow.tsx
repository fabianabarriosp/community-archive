'use client';
// Coralie — (W) Preview. The wall is a packed collage of screens. When a collection (or one memory) is chosen,
// its photos grow into big screens where they hang — spread over the wall, not grouped in the middle.
// The small screens underneath switch off, the rest dims a little.

import { useEffect, useMemo, useRef, useState } from 'react';
import { getCollection, getMemory, memories, memoriesIn, type Memory } from '@/lib/memories';
import { pictureOf } from '@/components/ipad/coralie/places';
import Vinyl from './Vinyl';
import { WW, WH } from './Stage';

type Box = [number, number, number, number];
type Leaf = { x: number; y: number; w: number; h: number; src?: string; br: number };

// where grown screens go: spread out like the reference photo
const SPOTS_COLLECTION: Box[] = [[150, 130, 360, 480], [1160, 90, 600, 380], [700, 610, 440, 290], [1230, 640, 520, 260]];
const SPOT_SINGLE: Box = [300, 190, 640, 430];

function rng(seed: number) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

/** Packed wall of screens of very different sizes (same idea as the Figma frame). */
function leaves(seed: number, pics: string[]): Leaf[] {
  const r = rng(seed), out: Leaf[] = [];
  const split = (x: number, y: number, w: number, h: number, d: number) => {
    const area = w * h;
    const stop = (area < 520 * 380 && area > 260 * 190 && r() < 0.22) || (w < 190 && h < 150) || w < 120 || h < 90 || (d > 1 && area < 220 * 160 && r() < 0.5);
    if (stop) { out.push({ x, y, w, h, br: 0.62 + r() * 0.38 }); return; }
    const k = 0.3 + r() * 0.4;
    if (w / h > 1.25 || (w / h > 0.8 && r() < 0.5)) { split(x, y, w * k, h, d + 1); split(x + w * k, y, w * (1 - k), h, d + 1); }
    else { split(x, y, w, h * k, d + 1); split(x, y + h * k, w, h * (1 - k), d + 1); }
  };
  split(-30, -30, WW + 60, WH + 60, 0);
  out.forEach((l, i) => { l.src = pics.length ? pics[i % pics.length] : undefined; });
  return out;
}

const covered = (l: Leaf, [bx, by, bw, bh]: Box, pad = 10) => {
  const ix = Math.max(0, Math.min(l.x + l.w, bx + bw + pad) - Math.max(l.x, bx - pad));
  const iy = Math.max(0, Math.min(l.y + l.h, by + bh + pad) - Math.max(l.y, by - pad));
  return ix * iy > 0.45 * l.w * l.h;
};

export default function Grow({ collectionId, memoryId }: { collectionId?: string; memoryId?: string }) {
  const single = getMemory(memoryId);
  const collection = getCollection(single?.collectionId ?? collectionId);
  const chosen: Memory[] = single ? [single] : collection ? memoriesIn(collection.id).slice(0, 4) : [];
  const boxes = single ? [SPOT_SINGLE] : SPOTS_COLLECTION.slice(0, chosen.length);
  const chosenSrc = new Set(chosen.map(pictureOf));

  const wall = useMemo(() => {
    const pics = memories.map(pictureOf).filter((p): p is string => !!p);
    return leaves(21, pics);
  }, []);

  const key = single?.id ?? collection?.id ?? 'none';

  // when the choice changes, the previous big screens shrink back while the new ones grow
  type Set_ = { key: string; chosen: Memory[]; boxes: Box[] };
  const prev = useRef<Set_ | null>(null);
  const [leaving, setLeaving] = useState<Set_ | null>(null);
  useEffect(() => {
    const was = prev.current;
    prev.current = { key, chosen, boxes };
    if (!was || was.key === key) return;
    setLeaving(was);
    const t = setTimeout(() => setLeaving(null), 800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const delay = leaving ? 320 : 0;

  return (
    <div className="wc-full wc-grow">
      {wall.map((l, i) => {
        const off = boxes.some(b => covered(l, b));
        const src = l.src && chosenSrc.has(l.src) ? undefined : l.src; // don't repeat the chosen photos small
        return (
          <span key={i} className="wc-screen" style={{
            left: l.x + 3.5, top: l.y + 3.5, width: l.w - 7, height: l.h - 7,
            opacity: off ? 0 : l.br * (chosen.length ? 0.5 : 1),
            backgroundImage: src ? `url(${src})` : undefined,
            animationDelay: `${Math.round((l.x / WW) * 520 + (l.y / WH) * 160)}ms`, // screens switch on in a wave
          }} />
        );
      })}

      {leaving && leaving.chosen.map((m, i) => {
        const [x, y, w, h] = leaving.boxes[i];
        const pic = pictureOf(m);
        return (
          <div key={'out' + leaving.key + m.id} className="wc-grown wc-grown--out" style={{ left: x, top: y, width: w, height: h }}>
            {m.type === 'audio'
              ? <div className="wc-grown__sound"><Vinyl cover={m.cover} size={Math.min(w, h) * 0.72} /></div>
              : <span className="wc-grown__img" style={pic ? { backgroundImage: `url(${pic})` } : undefined} />}
          </div>
        );
      })}

      {chosen.map((m, i) => {
        const [x, y, w, h] = boxes[i];
        const pic = pictureOf(m);
        return (
          <div key={key + m.id} className="wc-grown" style={{ left: x, top: y, width: w, height: h, animationDelay: `${delay + i * 120}ms` }}>
            {m.type === 'audio'
              ? <div className="wc-grown__sound"><Vinyl cover={m.cover} size={Math.min(w, h) * 0.72} spinning /></div>
              : <span className="wc-grown__img" style={pic ? { backgroundImage: `url(${pic})` } : undefined} />}
          </div>
        );
      })}

      {chosen.length > 0 && (
        <p className="wc-note" style={{ left: boxes[0][0], top: boxes[0][1] + boxes[0][3] + 14 }} key={'n' + key}>
          {single ? `${single.title} — ${single.sharedBy}, ${single.decade}` : `${collection?.title} — ${collection?.place}, ${collection?.decade}`}
        </p>
      )}
    </div>
  );
}
