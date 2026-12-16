'use client';
// Fabiana — W6 One memory: video playing on the wall.
import { useEffect, useRef, useState } from 'react';
import { useFollowWall } from './useFollowWall';
import { getMemory, memories } from '@/lib/memories';
import Mosaic from './Mosaic';
import './wall.css';


export default function VideoWall() {
  const state = useFollowWall(['video'], { screen: 'video', memoryId: memories.find(m => m.type === 'video')?.id });
  const memory = getMemory(state.memoryId) ?? memories.find(m => m.type === 'video');
  const ref = useRef<HTMLVideoElement>(null);
  const [now, setNow] = useState(0);
  const [length, setLength] = useState(20);
  const [missing, setMissing] = useState(false);

  // No video file yet? Pretend it plays, so the progress bar still moves in the demo.
  useEffect(() => {
    if (!missing) return;
    const t = setInterval(() => setNow(n => (n + 0.25) % length), 250);
    return () => clearInterval(t);
  }, [missing, length]);

  if (!memory) return null;

  return (
    <div className="wall-stage">
      <Mosaic opacity={0.08} />
      <div className="wall-video" style={memory.cover ? { backgroundImage: `url(${memory.cover})` } : undefined}>
        {!missing && memory.src && (
          <video ref={ref} src={memory.src} poster={memory.cover} autoPlay muted loop playsInline
            onLoadedMetadata={e => setLength(e.currentTarget.duration || 20)}
            onTimeUpdate={e => setNow(e.currentTarget.currentTime)}
            onError={() => setMissing(true)} />
        )}
      </div>
      {memory.subtitles && <div className="wall-subtitle">{memory.subtitles}</div>}
      <div className="wall-progress">
        <div className="wall-progress__track"><div className="wall-progress__fill" style={{ width: `${(now / length) * 100}%` }} /></div>
      </div>
    </div>
  );
}
