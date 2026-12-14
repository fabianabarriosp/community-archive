'use client';
// SHARED — the first thing anyone sees: EINDHOVEN assembles itself out of memory photos.
import Link from 'next/link';
import Mosaic from '@/components/wall/Mosaic';
import EindhovenLetters from '@/components/wall/EindhovenLetters';
import './start.css';

export default function Start() {
  return (
    <main className="st-page">
      <Mosaic opacity={0.08} />
      <p className="st-kicker">Memories of</p>
      <EindhovenLetters />
      <nav className="st-actions" aria-label="Open">
        <Link href="/ipad" className="st-btn st-btn--line">Open as iPad</Link>
        <Link href="/wall/overview" className="st-btn st-btn--line">Open as wall</Link>
      </nav>
    </main>
  );
}
