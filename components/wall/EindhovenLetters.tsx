'use client';
// Fabiana — EINDHOVEN spelled out in memory photos. Used on the start page and the wall intro.
// Tiles fly in from all over the screen, then the photos slowly change.
import { useEffect, useMemo, useState } from 'react';
import { memories } from '@/lib/memories';
import './wall.css';

const LETTERS: Record<string, string[]> = {
  E: ['####', '#...', '###.', '#...', '####'],
  I: ['###', '.#.', '.#.', '.#.', '###'],
  N: ['#..#', '##.#', '#.##', '#..#', '#..#'],
  D: ['###.', '#..#', '#..#', '#..#', '###.'],
  H: ['#..#', '#..#', '####', '#..#', '#..#'],
  O: ['.##.', '#..#', '#..#', '#..#', '.##.'],
  V: ['#..#', '#..#', '#..#', '.##.', '.##.'],
};

export default function EindhovenLetters({ leaving = false }: { leaving?: boolean }) {
  const images = useMemo(() => memories.map(m => (m.type === 'photo' ? m.src : m.cover)).filter(Boolean) as string[], []);
  const [shift, setShift] = useState(0);
  // every few seconds a handful of tiles swap to another photo, so the word feels alive
  useEffect(() => { const t = setInterval(() => setShift(s => s + 1), 2600); return () => clearInterval(t); }, []);

  const tiles: { col: number; row: number }[] = [];
  let col = 0;
  for (const ch of 'EINDHOVEN') {
    LETTERS[ch].forEach((line, r) => line.split('').forEach((c, x) => { if (c === '#') tiles.push({ col: col + x, row: r }); }));
    col += LETTERS[ch][0].length + 1;
  }
  const cols = col - 1;

  return (
    <div className={`ev-word${leaving ? ' ev-word--leaving' : ''}`} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }} role="img" aria-label="Eindhoven">
      {tiles.map((t, i) => {
        const img = images.length ? images[(i * 7 + (i % 5 === shift % 5 ? shift : 0)) % images.length] : undefined;
        return (
          <span key={i} className="ev-tile"
            style={{
              gridColumn: t.col + 1, gridRow: t.row + 1,
              backgroundImage: img ? `url(${img})` : undefined,
              animationDelay: `${150 + ((i * 97) % 1300)}ms`,
              ['--dx' as string]: `${((i * 37) % 41) - 20}vw`, ['--dy' as string]: `${((i * 53) % 31) - 15}vw`, ['--r' as string]: `${((i * 29) % 50) - 25}deg`,
            }} />
        );
      })}
    </div>
  );
}
