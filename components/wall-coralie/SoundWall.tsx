'use client';
// Coralie — (W) Sound playing. Moody: the collection's photos dimmed in the back, a big spinning record,
// a lime waveform that moves with the music, and one small line of text.

import { useEffect, useRef, useState } from 'react';
import { getCollection, getMemory, memories, memoriesIn } from '@/lib/memories';
import { pictureOf } from '@/components/ipad/coralie/places';
import Vinyl from './Vinyl';

const seconds = (d?: string) => { const [m, s] = (d ?? '0:30').split(':').map(Number); return m * 60 + (s || 0); };
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const BARS = Array.from({ length: 48 }, (_, i) => 0.3 + 0.7 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21 + 1)));

type Props = { collectionId?: string; memoryId?: string; playing?: boolean; at?: number; sentAt?: number; showPhotos?: boolean };

export default function SoundWall({ collectionId, memoryId, playing = true, at = 0, sentAt, showPhotos = true }: Props) {
  const song = getMemory(memoryId) ?? memories.find(m => m.type === 'audio' && (!collectionId || m.collectionId === collectionId)) ?? memories.find(m => m.type === 'audio');
  const collection = getCollection(song?.collectionId ?? collectionId);
  const length = seconds(song?.duration);
  const [now, setNow] = useState(at);
  const opened = useRef(Date.now());

  // keep counting from the last thing the iPad told us
  useEffect(() => {
    const from = sentAt ?? opened.current;
    const tick = () => setNow(playing ? (at + (Date.now() - from) / 1000) % length : at);
    tick(); const t = setInterval(tick, 250);
    return () => clearInterval(t);
  }, [playing, at, sentAt, length]);

  if (!song) return null;
  const photos = collection ? memoriesIn(collection.id).filter(m => m.type === 'photo').map(pictureOf).filter(Boolean) as string[] : [];

  return (
    <div className="wc-full wc-sound">
      {showPhotos && (
        <div className="wc-sound__back" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => photos.length ? photos[i % photos.length] : undefined).map((src, i) => (
            <span key={i} style={src ? { backgroundImage: `url(${src})` } : undefined} />
          ))}
        </div>
      )}
      <div className="wc-sound__fade" />
      <div className="wc-sound__record"><Vinyl cover={song.cover} size={640} spinning={playing} /></div>
      <div className={`wc-sound__wave${playing ? ' wc-sound__wave--on' : ''}`} aria-hidden="true">
        {BARS.map((b, i) => <span key={i} style={{ height: `${b * 100}%`, animationDelay: `${(i % 7) * -0.17}s`, opacity: i / BARS.length < now / length ? 1 : 0.28 }} />)}
      </div>
      <p className="wc-sound__line">{song.title} — {song.sharedBy}, {song.decade} <span>{clock(now)} / {clock(length)}</span></p>
    </div>
  );
}
