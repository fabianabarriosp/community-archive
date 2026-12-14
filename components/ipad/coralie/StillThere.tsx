'use client';
// Coralie — "Are you still there?"
// After IDLE seconds without a touch, a card asks if someone is still using the iPad.
// No answer within COUNTDOWN seconds → everything resets: the iPad goes back to the start, the wall to the overview.

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import { sendWall } from './wall';
import './coralie.css';

const IDLE = 60;       // seconds without a touch before we ask (schematic: no touch for 60 s)
const COUNTDOWN = 20;  // seconds to answer

export default function StillThere({ openNow = false }: { openNow?: boolean }) {
  const router = useRouter();
  const [left, setLeft] = useState<number | null>(openNow ? COUNTDOWN : null);
  const last = useRef(Date.now());

  useEffect(() => {
    const touch = () => { last.current = Date.now(); };
    const events = ['pointerdown', 'keydown', 'wheel'] as const;
    events.forEach(e => window.addEventListener(e, touch, { passive: true }));
    const t = setInterval(() => {
      setLeft(l => {
        if (l === null) return (Date.now() - last.current) / 1000 > IDLE ? COUNTDOWN : null;
        return l - 1;
      });
    }, 1000);
    return () => { events.forEach(e => window.removeEventListener(e, touch)); clearInterval(t); };
  }, []);

  useEffect(() => {
    if (left !== null && left <= 0) { sendWall({ screen: 'overview' }); router.push('/ipad'); }
  }, [left, router]);

  if (left === null) return null;
  const stay = () => { last.current = Date.now(); setLeft(null); };
  const done = () => { sendWall({ screen: 'overview' }); router.push('/ipad'); };
  const r = 44, circ = 2 * Math.PI * r, part = Math.max(0, left) / COUNTDOWN;

  return (
    <div className="ipc-still" role="dialog" aria-modal="true" aria-labelledby="ipc-still-title">
      <div className="ipc-still__card">
        <svg width="112" height="112" viewBox="0 0 112 112" aria-hidden="true">
          <circle cx="56" cy="56" r={r} fill="none" stroke="var(--line)" strokeWidth="7" />
          <circle cx="56" cy="56" r={r} fill="none" stroke="var(--lime)" strokeWidth="7" strokeLinecap="round"
            strokeDasharray={`${circ * part} ${circ}`} transform="rotate(-90 56 56)" style={{ transition: 'stroke-dasharray 1s linear' }} />
          <text x="56" y="66" textAnchor="middle" fontSize="30" fill="var(--ink)">{Math.max(0, left)}</text>
        </svg>
        <h2 id="ipc-still-title" className="ipc-still__title">Are you still there?</h2>
        <p className="ipc-still__text">If you’re done, everything resets.<br />Nothing you looked at is kept.</p>
        <Button full onClick={stay}>Yes, I’m still here</Button>
        <button type="button" className="ipc-textbtn" onClick={done}>I’m done</button>
      </div>
    </div>
  );
}
