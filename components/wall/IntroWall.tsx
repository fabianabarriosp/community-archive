'use client';
// Fabiana — W1 Intro on the wall: EINDHOVEN spelled out in memory photos.
// When someone touches "Touch to start" on the iPad, the letters break apart and the wall moves on.
import { useState } from 'react';
import Mosaic from './Mosaic';
import EindhovenLetters from './EindhovenLetters';
import { useFollowWall } from './useFollowWall';
import './wall.css';

export default function IntroWall() {
  const [leaving, setLeaving] = useState(false);
  useFollowWall(['intro'], { screen: 'intro' }, () => setLeaving(true), 1100);
  return (
    <div className={`wall-stage wall-intro${leaving ? ' wall-intro--leaving' : ''}`}>
      <Mosaic opacity={0.07} />
      <p className="wall-intro__kicker">Memories of</p>
      <EindhovenLetters leaving={leaving} />
      <p className="wall-intro__sub">Photos, music and stories, shared by the people who lived them.</p>
      <p className="wall-intro__hint"><span className="ui-tag__dot" /> Touch the screen in front of you to start</p>
    </div>
  );
}
