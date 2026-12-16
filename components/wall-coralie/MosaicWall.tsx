'use client';
// Coralie — the wall as one mosaic of squares (the Figma "(W) Preview - single image" / "(W) Overview 3" style).
// The whole archive hangs as a packed grid of photos of different sizes. When the iPad picks something,
// those photos grow into big squares INSIDE the grid: the squares around them make room and the rest dims.
// Every photo keeps its own square, so it grows from the spot where it was hanging and shrinks back there.
//   collection / preview → its photos big, spread over the wall
//   memory               → that one photo big (a record for music, the words for a story)
//   video                → the video plays in a big square
//   sound                → the record spins in the middle, the collection's photos around it
//   adding               → the collection around an empty lime square waiting for the new memory
//   empty                → just the empty square
// No text on the wall.

import { useMemo, useState } from 'react';
import { getCollection, getMemory, memories, memoriesIn, type Memory } from '@/lib/memories';
import { pictureOf } from '@/components/ipad/coralie/places';
import type { CoralieWallState } from '@/components/ipad/coralie/wall';
import Vinyl from './Vinyl';
import { WW, WH } from './Stage';

const COLS = 24, ROWS = 14, CW = WW / COLS, CH = WH / ROWS, GAP = 6;
type Cell = [number, number, number, number]; // column, row, width, height (in grid squares)
type Kind = 'photo' | 'video' | 'vinyl' | 'plus' | 'quote';
type Big = { m?: Memory; kind: Kind; at: Cell; spinning?: boolean };

// where the big squares go (all on the grid, none overlapping)
const SPREAD: Cell[] = [[1, 1, 6, 4], [9, 0, 4, 5], [15, 2, 6, 4], [3, 7, 5, 4], [10, 8, 6, 4], [18, 8, 4, 5]];
const SINGLE: Cell = [4, 2, 10, 8];
const VIDEO: Cell = [3, 1, 18, 11];
const CENTRE: Cell = [9, 4, 6, 6];
const AROUND: Cell[] = [[1, 1, 6, 4], [16, 1, 6, 4], [2, 8, 6, 4], [16, 8, 5, 5]];

// sizes of the small squares and how often they appear
const SIZES: [number, number, number][] = [[1, 1, 22], [2, 1, 22], [1, 2, 14], [2, 2, 20], [3, 2, 10], [2, 3, 6], [3, 3, 6]];
const FALLBACK: [number, number][] = [[2, 2], [2, 1], [1, 2], [1, 1]];

function rng(seed: number) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
const hash = (s: string) => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 2147483646; return h + 1; };
const overlaps = (a: Cell, b: Cell) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];

/** Fill every free square of the grid with small squares of mixed sizes. */
function pack(taken: boolean[][], r: () => number): Cell[] {
  const out: Cell[] = [];
  const fits = (c: number, y: number, w: number, h: number) => {
    if (c + w > COLS || y + h > ROWS) return false;
    for (let j = y; j < y + h; j++) for (let i = c; i < c + w; i++) if (taken[j][i]) return false;
    return true;
  };
  const total = SIZES.reduce((t, s) => t + s[2], 0);
  for (let y = 0; y < ROWS; y++) for (let c = 0; c < COLS; c++) {
    if (taken[y][c]) continue;
    let pick = r() * total, size: [number, number] = [1, 1];
    for (const s of SIZES) { if ((pick -= s[2]) <= 0) { size = [s[0], s[1]]; break; } }
    const tries = [size, ...FALLBACK];
    const [w, h] = tries.find(([w, h]) => fits(c, y, w, h)) ?? [1, 1];
    for (let j = y; j < y + h; j++) for (let i = c; i < c + w; i++) taken[j][i] = true;
    out.push([c, y, w, h]);
  }
  return out;
}
const emptyGrid = () => Array.from({ length: ROWS }, () => Array(COLS).fill(false) as boolean[]);

/** What the iPad asked for → which big squares to show. */
function bigsFor(s: CoralieWallState | null): Big[] {
  if (!s) return [];
  const coll = getCollection(s.collectionId);
  const inColl = coll ? memoriesIn(coll.id) : [];
  const withPic = (list: Memory[]) => list.filter(m => m.type === 'story' || !!pictureOf(m) || m.type === 'audio');
  const one = (m: Memory | undefined, at: Cell, playing = false): Big[] => !m ? [] : [{
    m, at, spinning: playing,
    kind: m.type === 'audio' ? 'vinyl' : m.type === 'story' ? 'quote' : 'photo',
  }];
  switch (s.screen) {
    case 'collection': case 'preview':
      return withPic(inColl).slice(0, SPREAD.length).map((m, i) => one(m, SPREAD[i])[0]);
    case 'memory':
      return one(getMemory(s.memoryId) ?? inColl[0] ?? memories[0], SINGLE);
    case 'video': {
      const m = getMemory(s.memoryId) ?? memories.find(x => x.type === 'video');
      return m ? [{ m, kind: 'video', at: VIDEO }] : [];
    }
    case 'sound': {
      const song = getMemory(s.memoryId) ?? inColl.find(m => m.type === 'audio') ?? memories.find(m => m.type === 'audio');
      const songColl = song ? memoriesIn(song.collectionId) : inColl;
      const around = s.showPhotos === false ? [] : songColl.filter(m => m.type === 'photo' && pictureOf(m)).slice(0, AROUND.length);
      return [...one(song, CENTRE, s.playing !== false), ...around.map((m, i) => one(m, AROUND[i])[0])];
    }
    case 'adding':
      return [{ kind: 'plus', at: CENTRE }, ...withPic(inColl).filter(m => m.type !== 'audio').slice(0, AROUND.length).map((m, i) => one(m, AROUND[i])[0])];
    case 'empty':
      return [{ kind: 'plus', at: CENTRE }];
    default:
      return [];
  }
}

const rect = ([c, r, w, h]: Cell) => ({ left: c * CW + GAP / 2, top: r * CH + GAP / 2, width: w * CW - GAP, height: h * CH - GAP });

function VideoSquare({ m }: { m: Memory }) {
  const [p, setP] = useState(0);
  return (
    <>
      {m.src && <video src={m.src} poster={m.cover} autoPlay muted loop playsInline onTimeUpdate={e => setP(e.currentTarget.currentTime / (e.currentTarget.duration || 1))} />}
      {m.subtitles && <span className="wc-tile__sub">{m.subtitles}</span>}
      <span className="wc-tile__bar" style={{ width: `${p * 100}%` }} />
    </>
  );
}

export default function MosaicWall({ state }: { state: CoralieWallState | null }) {
  const pics = useMemo(() => {
    const r = rng(5);
    const list = memories.map(m => ({ m, src: pictureOf(m) })).filter((x): x is { m: Memory; src: string } => !!x.src);
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    return list;
  }, []);

  // the resting wall: every photo gets a square once (then they repeat)
  const base = useMemo(() => {
    const r = rng(11);
    return pack(emptyGrid(), r).map((at, i) => ({ key: 'b' + i, at, src: pics.length ? pics[i % pics.length].src : undefined, dim: 0.34 + r() * 0.22 }));
  }, [pics]);

  const bigs = bigsFor(state);
  const stateKey = state ? `${state.screen}:${state.collectionId ?? ''}:${state.memoryId ?? ''}` : 'none';

  // a big photo takes over the small square that already shows it, so it grows from where it hung
  const used = new Set<string>();
  const bigKey = (b: Big, i: number) => {
    const src = b.m && b.kind !== 'video' ? pictureOf(b.m) : undefined;
    const t = src ? base.find(t => t.src === src && !used.has(t.key)) : undefined;
    if (t) { used.add(t.key); return t.key; }
    return `big:${b.m?.id ?? b.kind}:${i}`;
  };
  const bigKeys = bigs.map(bigKey);

  // small squares that are in the way of a big one step aside; the gaps get filled with new small squares
  const taken = emptyGrid();
  bigs.forEach(b => { for (let y = b.at[1]; y < b.at[1] + b.at[3]; y++) for (let x = b.at[0]; x < b.at[0] + b.at[2]; x++) taken[y][x] = true; });
  const staying = base.filter(t => !used.has(t.key) && !bigs.some(b => overlaps(t.at, b.at)));
  staying.forEach(t => { for (let y = t.at[1]; y < t.at[1] + t.at[3]; y++) for (let x = t.at[0]; x < t.at[0] + t.at[2]; x++) taken[y][x] = true; });
  const fillers = bigs.length ? pack(taken, rng(hash(stateKey))) : [];
  const stayingKeys = new Set(staying.map(t => t.key));

  const focus = bigs.length > 0;
  const smallDim = (d: number) => (focus ? d * 0.75 : d);

  const drawBig = (b: Big, i: number) => {
    const r = rect(b.at);
    const pic = b.m ? pictureOf(b.m) : undefined;
    const fromBase = !bigKeys[i].startsWith('big:');
    return (
      <span key={bigKeys[i]} className={`wc-tile wc-tile--big wc-tile--${b.kind}${fromBase ? '' : ' wc-tile--new'}`}
        style={{ ...r, filter: 'brightness(1)', backgroundImage: b.kind === 'photo' && pic ? `url(${pic})` : undefined, animationDelay: `${i * 90}ms` }}>
        {b.kind === 'vinyl' && <Vinyl cover={b.m?.cover} size={Math.min(r.width, r.height) * 0.86} spinning={b.spinning} />}
        {b.kind === 'quote' && <q className="wc-tile__quote">{b.m?.story}</q>}
        {b.kind === 'video' && b.m && <VideoSquare m={b.m} />}
        {b.kind === 'plus' && <b className="wc-tile__plus">+</b>}
      </span>
    );
  };

  // one fixed order for the resting squares, so a square that grows or shrinks back is the same element and glides
  return (
    <div className="wc-full wc-mosaic" aria-hidden="true">
      {base.map(t => {
        const bi = bigKeys.indexOf(t.key);
        if (bi >= 0) return drawBig(bigs[bi], bi);
        const on = stayingKeys.has(t.key);
        return (
          <span key={t.key} className={`wc-tile${on ? '' : ' wc-tile--away'}`}
            style={{ ...rect(t.at), filter: `brightness(${smallDim(t.dim)})`, backgroundImage: t.src ? `url(${t.src})` : undefined,
              animationDelay: `${Math.round((t.at[0] / COLS) * 600 + (t.at[1] / ROWS) * 200)}ms` }} />
        );
      })}

      {/* new small squares filling the room around the big ones */}
      {fillers.map(at => {
        const p = pics.length ? pics[(at[0] * 31 + at[1] * 7 + at[2] * 3) % pics.length].src : undefined;
        return <span key={`f:${at.join(',')}`} className="wc-tile wc-tile--new" style={{ ...rect(at), filter: `brightness(${smallDim(0.42)})`, backgroundImage: p ? `url(${p})` : undefined }} />;
      })}

      {/* big squares that weren't hanging on the wall yet (a video, a record, the empty square) */}
      {bigs.map((b, i) => (bigKeys[i].startsWith('big:') ? drawBig(b, i) : null))}
    </div>
  );
}
