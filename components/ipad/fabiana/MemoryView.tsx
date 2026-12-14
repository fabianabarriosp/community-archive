'use client';
// Fabiana — I8 One memory: photo, video (play/pause) or music (play/pause).
// Play/pause here controls what the wall shows.
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import NumberBadge from '@/components/ui/NumberBadge';
import { setWallState } from '@/lib/wall-state';
import type { Collection, Memory } from '@/lib/memories';
import QrSheet, { type QrVariant } from './QrSheet';
import './ipad.css';

type Props = { memory: Memory; collection: Collection; number: number; total: number; prevId?: string; nextId?: string };

export default function MemoryView({ memory, collection, number, total, prevId, nextId }: Props) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [qr, setQr] = useState<QrVariant | null>(null);
  const video = useRef<HTMLVideoElement>(null);

  // Show this memory big on the wall when the screen opens.
  useEffect(() => { setWallState({ screen: 'memory', collectionId: collection.id, memoryId: memory.id }); setPlaying(false); setProgress(0); }, [memory.id, collection.id]);

  // Fake progress for audio, or for video when the file is missing.
  useEffect(() => {
    if (!playing || (memory.type === 'video' && video.current && !video.current.error && video.current.readyState > 0)) return;
    const t = setInterval(() => setProgress(x => (x + 1) % 100), 300);
    return () => clearInterval(t);
  }, [playing, memory.type]);

  function toggle() {
    const next = !playing;
    setPlaying(next);
    if (memory.type === 'video') { next ? video.current?.play().catch(() => {}) : video.current?.pause(); }
    setWallState({ screen: next ? (memory.type === 'video' ? 'video' : 'sound') : 'memory', collectionId: collection.id, memoryId: memory.id });
  }

  const image = memory.type === 'photo' ? memory.src : memory.cover;
  const word = memory.type === 'photo' ? 'photo' : memory.type === 'video' ? 'video' : memory.type === 'audio' ? 'recording' : 'story';

  return (
    <>
      <div className="ipf-memory">
        <div className={`ipf-media${memory.type === 'audio' ? ' ipf-media--dark' : ''}`}
          style={memory.type !== 'audio' && image ? { backgroundImage: `url(${image})` } : undefined}>
          {memory.type === 'video' && memory.src && (
            <video ref={video} src={memory.src} poster={memory.cover} muted playsInline loop
              onTimeUpdate={e => setProgress((e.currentTarget.currentTime / (e.currentTarget.duration || 1)) * 100)} />
          )}
          {memory.type === 'audio' && (
            <>
              <div className="ipf-cover" style={image ? { backgroundImage: `url(${image})` } : undefined} />
              <div className="ipf-wave" aria-hidden="true">
                {Array.from({ length: 48 }, (_, i) => <span key={i} className={i / 48 * 100 < progress ? 'on' : ''} style={{ height: `${20 + ((i * 37) % 80)}%` }} />)}
              </div>
            </>
          )}
          {memory.type === 'story' && <p className="ipf-story" style={{ padding: 32, fontSize: 24 }}>“{memory.story}”</p>}
          <span className="ipf-media__number"><NumberBadge n={number} /></span>
          {(memory.type === 'video' || memory.type === 'audio') && (
            <div className="ipf-controls">
              <button className="ipf-play" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>{playing ? '❚❚' : '▶'}</button>
              <div className="ipf-track"><div style={{ width: `${progress}%` }} /></div>
              <span>{playing ? 'Playing on the wall' : memory.duration}</span>
            </div>
          )}
        </div>

        <div className="ipf-details">
          <p className="ipf-kicker">{number} of {total} · {collection.title}</p>
          <h1>{memory.title}</h1>
          <p className="ipf-kicker">{memory.type} · {memory.decade} · {memory.place} · shared by {memory.sharedBy}</p>
          {memory.story && memory.type !== 'story' && <p className="ipf-story">“{memory.story}”</p>}
          <div className="ipf-push" />
          <button className="ipf-isyou" onClick={() => setQr('removal')}>
            <strong>Is this you?</strong>
            <span>Request removal or blur of this {word}. Nobody else can change it.</span>
          </button>
          <div className="ipf-pager">
            <Link href={prevId ? `/ipad/memory?m=${prevId}` : '#'} className={`ipf-arrow${prevId ? '' : ' ipf-arrow--off'}`} aria-label="Previous memory">←</Link>
            <span>Memory {number} of {total}</span>
            <Link href={nextId ? `/ipad/memory?m=${nextId}` : '#'} className={`ipf-arrow${nextId ? '' : ' ipf-arrow--off'}`} aria-label="Next memory">→</Link>
          </div>
          <div className="ipf-actions">
            <Button variant="secondary" href={`/ipad/collection?c=${collection.id}`}>Show all {total}</Button>
            <Button onClick={() => setQr('save')}>Save to my phone</Button>
          </div>
        </div>
      </div>

      {qr && <QrSheet variant={qr} collectionId={collection.id} memoryId={memory.id} onClose={() => setQr(null)} />}
    </>
  );
}
