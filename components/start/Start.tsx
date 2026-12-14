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
      <p className="st-kicker">Royal Library · A community archive</p>
      <EindhovenLetters />
      <p className="st-sub">Discover the city’s memories together on the big screen — and add your own.</p>
      <nav className="st-actions" aria-label="Open the prototype">
        <Link href="/present" className="st-btn st-btn--main">▶ Start the presentation</Link>
        <Link href="/ipad" className="st-btn st-btn--line">Open as iPad</Link>
        <Link href="/wall/overview" className="st-btn st-btn--line">Open as wall</Link>
      </nav>
      <footer className="st-foot">
        <span>Memories of Eindhoven · high-fidelity prototype</span>
        <Link href="/screens">All screens</Link>
      </footer>
    </main>
  );
}
