'use client';
// Coralie + Fabiana — (P) Intro: the iPad start screen.
// User test 2: one clear page — one intro, one short explanation, one way forward. No map, no extra links.
// The wall shows EINDHOVEN in photos; when the map opens, the letters break apart and the stream starts.

import Link from 'next/link';
import { useEffect } from 'react';
import NumberBadge from '@/components/ui/NumberBadge';
import { sendWall } from './wall';
import './coralie.css';

const STEPS = [
  { title: 'Choose here', text: 'Pick a time and a theme, then tap a photo.' },
  { title: 'Look up', text: 'What you choose appears big on the wall in front of you.' },
  { title: 'Take it home, or add yours', text: 'Save a collection to your phone, or share your own memory.' },
];

export default function Intro() {
  useEffect(() => { sendWall({ screen: 'intro' }); }, []);

  return (
    <main className="ipc-start-page">
      <h1 className="ipc-start-page__title">Memories of Eindhoven</h1>
      <p className="ipc-start-page__sub">Photos, music and stories, shared by the people who lived them.</p>
      <ol className="ipc-start-page__steps" aria-label="How it works">
        {STEPS.map((st, i) => (
          <li key={st.title}>
            <NumberBadge n={i + 1} dark={i !== 1} />
            <b>{st.title}</b>
            <span>{st.text}</span>
          </li>
        ))}
      </ol>
      <Link href="/ipad/discover" className="ipc-start ipc-start-page__go">Start exploring</Link>
    </main>
  );
}
