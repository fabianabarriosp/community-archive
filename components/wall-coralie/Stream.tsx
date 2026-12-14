'use client';
// Coralie — (W) Overview: the stream.
// Every memory is a tiny photo on one line, in time order. In the middle the line swells into a loose,
// overlapping cluster. Choosing a decade on the iPad makes the stream glide until that decade is in the middle.
// Drawn on a canvas at 60 fps, all from one smooth scroll value, so it never stutters.

import { useEffect, useRef } from 'react';
import { memories } from '@/lib/memories';
import { DECADES, pictureOf } from '@/components/ipad/coralie/places';
import { WW, WH } from './Stage';

const MID_Y = WH / 2;
const STEP = 24, THUMB = 16, SIG = 3.8, SPREAD = 430;
const DRIFT = 0.16;   // memories per second while nobody touches anything
const MOVE = 2.1;     // seconds to glide to a chosen decade

const g = (d: number) => Math.exp(-(d * d) / (2 * SIG * SIG));
const xOf = (d: number) => WW / 2 + SPREAD * Math.tanh(d / (SIG * 1.35)) + STEP * d;
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

function rng(seed: number) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

export default function Stream({ decade }: { decade?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const goTo = useRef<(d: string) => void>(() => {});

  useEffect(() => {
    const cv = canvas.current!; const ctx = cv.getContext('2d')!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = WW * dpr; cv.height = WH * dpr; ctx.scale(dpr, dpr); ctx.imageSmoothingQuality = 'high';

    // the stream: memories with a picture, in time order
    const list = DECADES.flatMap(d => memories.filter(m => m.decade === d)).map(m => ({ m, src: pictureOf(m) })).filter(x => x.src) as { m: typeof memories[number]; src: string }[];
    const r = rng(7);
    const all = list.map(x => {
      const img = new Image(); img.src = x.src;
      return { ...x, img, ok: true, size: 95 + Math.pow(r(), 1.3) * 235, oy: (r() < 0.5 ? -1 : 1) * (10 + Math.pow(r(), 1.1) * 310), ox: (r() * 2 - 1) * 130, z: r() };
    });
    // photos whose file is missing leave the stream, so the line never has gaps
    let look = all, N = Math.max(1, look.length);
    const centre: Record<string, number> = {};
    const rebuild = () => {
      look = all.filter(l => l.ok); N = Math.max(1, look.length);
      DECADES.forEach(d => { const idx = look.map((l, i) => (l.m.decade === d ? i : -1)).filter(i => i >= 0); if (idx.length) centre[d] = (idx[0] + idx[idx.length - 1]) / 2; else delete centre[d]; });
    };
    all.forEach(l => { l.img.onerror = () => { l.ok = false; rebuild(); }; });
    rebuild();

    let target = { from: 0, to: 0, t0: 0 };
    const t0 = performance.now();
    const clock = () => (performance.now() - t0) / 1000;
    const scrollAt = (t: number) => target.from + (target.to - target.from) * ease(Math.min(1, Math.max(0, (t - target.t0) / MOVE))) + DRIFT * Math.max(0, t - target.t0);
    goTo.current = (d: string) => {
      if (centre[d] === undefined) return;
      const t = clock(), now = scrollAt(t);
      let to = centre[d];
      while (to < now + 1) to += N;
      if (to - now > N * 0.75) to -= N;
      target = { from: now, to, t0: t };
    };

    const draw = (img: HTMLImageElement, x: number, y: number, w: number, h: number, a: number, frame: number) => {
      if (!img.complete || !img.naturalWidth || a < 0.01) return;
      ctx.globalAlpha = a;
      const ia = img.naturalWidth / img.naturalHeight, ba = w / h;
      let sw = img.naturalWidth, sh = img.naturalHeight, sx = 0, sy = 0;
      if (ia > ba) { sw = sh * ba; sx = (img.naturalWidth - sw) / 2; } else { sh = sw / ba; sy = (img.naturalHeight - sh) / 2; }
      ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
      if (frame > 0) { ctx.globalAlpha = a * frame; ctx.strokeStyle = '#e9e9e9'; ctx.lineWidth = Math.max(1, w / 90); ctx.strokeRect(x, y, w, h); }
      ctx.globalAlpha = 1;
    };

    let raf = 0;
    const frame = () => {
      const t = clock(), S = scrollAt(t);
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, WW, WH);
      const span = Math.ceil(WW / 2 / STEP) + 4, items = [];
      for (let j = Math.floor(S) - span; j <= Math.ceil(S) + span; j++) {
        const L = look[((j % N) + N) % N]; if (!L) continue;
        const d = j - S, e = g(d);
        const aspect = L.img.naturalWidth ? L.img.naturalWidth / L.img.naturalHeight : 4 / 3;
        const h = THUMB + (L.size - THUMB) * e, w = h * aspect;
        const cx = xOf(d) + L.ox * Math.pow(e, 1.8);
        const cy = MID_Y + L.oy * Math.pow(e, 1.8) * (0.9 + 0.1 * Math.sin(t * 0.4 + j));
        items.push({ L, x: cx - w / 2, y: cy - h / 2, w, h, e });
      }
      items.sort((a, b) => (a.e * 0.8 + a.L.z * 0.2 * a.e) - (b.e * 0.8 + b.L.z * 0.2 * b.e));
      for (const p of items) {
        if (p.x > WW + 20 || p.x + p.w < -20) continue;
        const edge = Math.min(1, Math.min(p.x + p.w, WW - p.x) / 60);
        draw(p.L.img, p.x, p.y, p.w, p.h, (0.8 + 0.2 * p.e) * Math.max(0, edge), p.e > 0.35 && p.L.z > 0.55 ? (p.e - 0.35) / 0.65 : 0);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => { if (decade) goTo.current(decade); }, [decade]);

  return <canvas ref={canvas} className="wc-full" aria-label="All memories, in time order" />;
}
