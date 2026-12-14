'use client';
// Fabiana — W1 Intro on the wall: EINDHOVEN spelled out in memory photos.
// When someone touches "Touch to start" on the iPad, the letters break apart and the wall moves on.
import { useMemo, useState } from 'react';
import { memories } from '@/lib/memories';
import Mosaic from './Mosaic';
import { useFollowWall } from './useFollowWall';
import './wall.css';

// 5-row pixel letters: '#' = a photo tile
const LETTERS: Record<string, string[]> = {
  E: ['####', '#...', '###.', '#...', '####'],
  I: ['###', '.#.', '.#.', '.#.', '###'],
  N: ['#..#', '##.#', '#.##', '#..#', '#..#'],
  D: ['###.', '#..#', '#..#', '#..#', '###.'],
  H: ['#..#', '#..#', '####', '#..#', '#..#'],
  O: ['.##.', '#..#', '#..#', '#..#', '.##.'],
  V: ['#..#', '#..#', '#..#', '.##.', '.##.'],
};
const WORD = 'EINDHOVEN';

export default function IntroWall() {
  const [leaving, setLeaving] = useState(false);
  useFollowWall(['intro'], { screen: 'intro' }, () => setLeaving(true), 1100);

  const images = useMemo(() => memories.map(m => (m.type === 'photo' ? m.src : m.cover)).filter(Boolean) as string[], []);
  const tiles: { col: number; row: number }[] = [];
  let col = 0;
  for (const ch of WORD) {
    const rows = LETTERS[ch];
    rows.forEach((line, r) => line.split('').forEach((c, x) => { if (c === '#') tiles.push({ col: col + x, row: r }); }));
    col += rows[0].length + 1;
  }
  const cols = col - 1;

  return (
    <div className={`wall-stage wall-intro${leaving ? ' wall-intro--leaving' : ''}`}>
      <Mosaic opacity={0.07} />
      <p className="wall-intro__kicker">Memories of</p>
      <div className="wall-intro__word" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }} aria-label="Eindhoven">
        {tiles.map((t, i) => (
          <span key={i} className="wall-intro__tile"
            style={{
              gridColumn: t.col + 1, gridRow: t.row + 1,
              backgroundImage: images.length ? `url(${images[i % images.length]})` : undefined,
              animationDelay: `${(t.col * 40 + t.row * 60) % 1400}ms`,
              ['--dx' as string]: `${((i * 37) % 21) - 10}vw`, ['--dy' as string]: `${((i * 53) % 17) - 8}vw`,
            }} />
        ))}
      </div>
      <p className="wall-intro__sub">Photos, music and stories, shared by the people who lived them.</p>
      <p className="wall-intro__hint"><span className="ui-tag__dot" /> Touch the screen in front of you to start</p>
    </div>
  );
}
