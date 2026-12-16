'use client';
// Coralie — the city map. Real Eindhoven outlines, photos on the spot where they were taken.
// Drag to move, pinch or scroll to zoom (like the Snapchat map). Photos grow a little when you zoom in.

import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { memoriesIn, type Collection } from '@/lib/memories';
import { GEO, DEFAULT_VIEW, type View } from './geo';
import { pointOf, pictureOf } from './places';
import './coralie.css';

type Props = {
  items: Collection[];
  view: View;
  onView?: (v: View) => void;
  selected?: string | null;
  onSelect?: (id: string) => void;
  interactive?: boolean;
  labels?: boolean;
};

const MIN_W = 45, MAX_W = 1000; // zoom in far enough that every collection stands on its own

export function clampView(v: View): View {
  const w = Math.min(MAX_W, Math.max(MIN_W, v.w));
  const h = w * (v.h / v.w);
  // keep the city roughly on screen
  const x = Math.min(1000 - w * 0.25, Math.max(-w * 0.75, v.x + (v.w - w) / 2));
  const y = Math.min(700 - h * 0.25, Math.max(-h * 0.75, v.y + (v.h - h) / 2));
  return { x, y, w, h };
}

export default function CityMap({ items, view, onView, selected, onSelect, interactive = true, labels = true }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1180, h: 820 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const moved = useRef(false);
  const start = useRef<{ view: View; dist: number; mid: { x: number; y: number }; pt: { x: number; y: number } } | null>(null);

  useEffect(() => {
    const el = box.current; if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // map space → screen pixels ("cover", like a photo filling the screen)
  const s = Math.max(size.w / view.w, size.h / view.h);
  const ox = (size.w - view.w * s) / 2 - view.x * s;
  const oy = (size.h - view.h * s) / 2 - view.y * s;
  const zoom = DEFAULT_VIEW.w / view.w;
  const grow = Math.min(1.35, Math.max(0.85, 1 + 0.15 * (zoom - 1))); // photos grow only a little, so zooming in spreads them apart

  // ---------- gestures ----------
  const local = (e: { clientX: number; clientY: number }) => {
    const r = box.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  function begin() {
    const pts = [...pointers.current.values()];
    const mid = pts.length > 1 ? { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 } : pts[0];
    const dist = pts.length > 1 ? Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) : 0;
    start.current = { view, dist, mid, pt: mid };
  }
  function down(e: RPointerEvent<HTMLDivElement>) {
    if (!interactive) return;
    pointers.current.set(e.pointerId, local(e));
    if (pointers.current.size === 1) moved.current = false;
    begin();
  }
  function move(e: RPointerEvent<HTMLDivElement>) {
    if (!interactive || !pointers.current.has(e.pointerId) || !start.current || !onView) return;
    pointers.current.set(e.pointerId, local(e));
    const pts = [...pointers.current.values()];
    const st = start.current;
    const mid = pts.length > 1 ? { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 } : pts[0];
    if (Math.hypot(mid.x - st.mid.x, mid.y - st.mid.y) > 6 || pts.length > 1) {
      if (!moved.current) box.current?.setPointerCapture(e.pointerId);
      moved.current = true;
    }
    if (!moved.current) return;
    const s0 = Math.max(size.w / st.view.w, size.h / st.view.h);
    let w = st.view.w;
    if (pts.length > 1 && st.dist > 0) {
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      w = st.view.w * (st.dist / dist);
    }
    w = Math.min(MAX_W, Math.max(MIN_W, w));
    const h = w * (st.view.h / st.view.w);
    const s1 = Math.max(size.w / w, size.h / h);
    // the map point that was under the fingers stays under the fingers
    const ox0 = (size.w - st.view.w * s0) / 2 - st.view.x * s0, oy0 = (size.h - st.view.h * s0) / 2 - st.view.y * s0;
    const mx = (st.mid.x - ox0) / s0, my = (st.mid.y - oy0) / s0;
    const x = mx - (mid.x - (size.w - w * s1) / 2) / s1;
    const y = my - (mid.y - (size.h - h * s1) / 2) / s1;
    onView(clampView({ x, y, w, h }));
  }
  function up(e: RPointerEvent<HTMLDivElement>) {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size) begin(); else start.current = null;
  }
  function wheel(e: React.WheelEvent<HTMLDivElement>) {
    if (!interactive || !onView) return;
    const p = local(e);
    const f = Math.exp(e.deltaY * 0.0015);
    const mx = (p.x - ox) / s, my = (p.y - oy) / s;
    const w = Math.min(MAX_W, Math.max(MIN_W, view.w * f)), h = w * (view.h / view.w);
    const s1 = Math.max(size.w / w, size.h / h);
    onView(clampView({ x: mx - (p.x - (size.w - w * s1) / 2) / s1, y: my - (p.y - (size.h - h * s1) / 2) / s1, w, h }));
  }

  // draw the selected one last, so it sits on top
  const order = [...items].sort((a, b) => (a.id === selected ? 1 : 0) - (b.id === selected ? 1 : 0) || pointOf(a)[1] - pointOf(b)[1]);

  return (
    <div ref={box} className={`ipc-map${interactive ? ' ipc-map--live' : ''}`}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onWheel={wheel}>
      <svg className="ipc-map__lines" width={size.w} height={size.h} aria-hidden="true">
        <g transform={`translate(${ox} ${oy}) scale(${s})`}>
          {GEO.echo.map((d, i) => <path key={'e' + i} d={d} className="ipc-map__echo" />)}
          {GEO.wijk.map((d, i) => <path key={'w' + i} d={d} className="ipc-map__wijk" />)}
          {GEO.dist.map(d => d.p.map((p, i) => <path key={d.n + i} d={p} className="ipc-map__dist" />))}
          {GEO.city.map((d, i) => <path key={'c' + i} d={d} className="ipc-map__city" />)}
        </g>
      </svg>

      {labels && GEO.dist.map(d => (
        <span key={d.n} className="ipc-map__label" style={{ left: ox + d.c[0] * s, top: oy + d.c[1] * s }}>{d.n}</span>
      ))}

      {order.map(c => {
        const [mx, my] = pointOf(c);
        const pics = memoriesIn(c.id).map(pictureOf).filter(Boolean).slice(0, 3) as string[];
        const w = 50 * grow, h = 38 * grow;
        const on = c.id === selected;
        return (
          <button key={c.id} type="button" className={`ipc-pin${on ? ' ipc-pin--on' : ''}`}
            style={{ left: ox + mx * s, top: oy + my * s, width: w, height: h }}
            aria-label={`${c.title}, ${c.place}, ${c.decade}`}
            onClick={() => { if (!moved.current) onSelect?.(c.id); }}>
            {(pics.length ? pics : [undefined]).map((src, i, all) => (
              <span key={i} className="ipc-pin__photo"
                style={{
                  backgroundImage: src ? `url(${src})` : undefined,
                  transform: `translate(${(i - (all.length - 1) / 2) * 5 * grow}px, ${-i * 4 * grow}px) rotate(${(i - 1) * 3}deg)`,
                  zIndex: 3 - i,
                }} />
            ))}
          </button>
        );
      })}
    </div>
  );
}
