'use client';
// Fabiana — "How it works": the short explanation between Touch to start and the map.
// While this screen is open, the EINDHOVEN letters on the wall break apart and the stream starts.
import { useEffect } from 'react';
import Heading from '@/components/ui/Heading';
import Button from '@/components/ui/Button';
import NumberBadge from '@/components/ui/NumberBadge';
import { setWallState } from '@/lib/wall-state';
import './ipad.css';

const STEPS = [
  { title: 'Choose here', text: 'Pick a place on the map or a year. Open a collection and tap a number to see one memory big.' },
  { title: 'Watch the big screen', text: 'Everything you choose appears on the wall in front of you: photos, videos and music.' },
  { title: 'Take it home, or add yours', text: 'Scan a QR code with your phone to save a collection, or share your own photo, song or story.' },
];

export default function HowItWorks() {
  useEffect(() => { setWallState({ screen: 'overview' }); }, []);
  return (
    <>
      <Heading kicker="Memories of Eindhoven" title="How it works" sub="Photos, music and stories from the 1950s until now, shared by the people who lived them." />
      <ol className="ipf-how">
        {STEPS.map((s, i) => (
          <li key={i} className={`ipf-how__step${i === 1 ? ' ipf-how__step--wall' : ''}`}>
            <NumberBadge n={i + 1} xl dark={i !== 1} />
            <p className="ipf-how__title">{s.title}</p>
            <p className="ipf-how__text">{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="ipf-bar">
        <p className="ipf-note">✓ No account needed. Nothing is saved unless you scan a code.</p>
        <span className="ipf-bar__push" />
        <Button href="/ipad/discover">Start exploring</Button>
      </div>
    </>
  );
}
