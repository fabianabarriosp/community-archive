'use client';
// Coralie — (P) Collection with sound. The song plays on the wall speakers; the iPad is the remote.
// No sound file yet? The player still "plays" (the time moves), so the demo works.

import { useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import { memoriesIn, type Collection, type Memory } from '@/lib/memories';
import StillThere from './StillThere';
import { pictureOf } from './places';
import { leaveWall, sendWall } from './wall';
import './coralie.css';

const seconds = (d?: string) => { const [m, s] = (d ?? '0:30').split(':').map(Number); return m * 60 + (s || 0); };
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
// a stable, song-like waveform
const BARS = Array.from({ length: 64 }, (_, i) => 0.25 + 0.75 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21 + 1)));

export default function SoundCollection({ collection }: { collection: Collection }) {
  const items = memoriesIn(collection.id);
  const songs = items.filter(m => m.type === 'audio');
  const [song, setSong] = useState<Memory | undefined>(songs[0]);
  const [playing, setPlaying] = useState(true);
  const [at, setAt] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [photos, setPhotos] = useState(true);
  const [fake, setFake] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const length = seconds(song?.duration);

  // tell the wall (position + when, so the wall can keep counting by itself)
  const tell = (p = playing, t = at) => song && sendWall({ screen: 'sound', collectionId: collection.id, memoryId: song.id, playing: p, at: t, sentAt: Date.now(), showPhotos: photos });
  useEffect(() => { tell(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [song?.id, playing, photos]);

  useEffect(() => () => leaveWall(), []); // leaving the page stops the record on the wall
  useEffect(() => { if (audio.current) audio.current.volume = volume; }, [volume]);
  useEffect(() => {
    const a = audio.current;
    if (a && !fake) { if (playing) a.play().catch((err: DOMException) => { if (err.name === 'NotAllowedError') setPlaying(false); else setFake(true); }); else a.pause(); }
  }, [playing, fake, song?.id]);
  useEffect(() => {
    if (!fake || !playing) return;
    const t = setInterval(() => setAt(s => (s + 0.25) % length), 250);
    return () => clearInterval(t);
  }, [fake, playing, length]);

  const seek = (t: number) => {
    const v = Math.max(0, Math.min(length, t));
    setAt(v); if (audio.current && !fake) audio.current.currentTime = v;
    tell(playing, v);
  };

  if (!song) return <p>This collection has no sound yet.</p>;
  const done = at / length;

  return (
    <div className="ipc-sound">
      <section className="ipc-sound__list ipc-panel">
        <p className="ipc-label">Collection</p>
        <h1 className="ipc-title">{collection.title}</h1>
        <div className="ipc-sound__tags">
          <span className="ipc-infotag">{collection.place}</span>
          <span className="ipc-infotag">{collection.decade}</span>
          <span className="ipc-infotag">{items.filter(m => m.type === 'photo').length} photos</span>
          <span className="ipc-infotag ipc-infotag--dark">♪ {songs.length} sound</span>
        </div>
        <p className="ipc-label" style={{ marginTop: 10 }}>Photos and sound</p>
        <div className="ipc-sound__rows">
          {items.map(m => (
            <button key={m.id} type="button" disabled={m.type !== 'audio'}
              className={`ipc-srow${m.id === song.id ? ' ipc-srow--on' : ''}`} onClick={() => { setSong(m); setAt(0); setPlaying(true); }}>
              <span className={`ipc-srow__img${m.type === 'audio' ? ' ipc-srow__img--disc' : ''}`} style={pictureOf(m) ? { backgroundImage: `url(${pictureOf(m)})` } : undefined} />
              <span className="ipc-srow__text"><b>{m.title}</b><span>{m.type === 'audio' ? `♪ Sound · ${m.decade} · ${m.duration}` : `Photo · ${m.sharedBy}`}</span></span>
            </button>
          ))}
        </div>
        <div className="ipc-sound__buttons">
          <Button variant="ghost" href={`/ipad/collection?c=${collection.id}`}>Save to phone</Button>
          <Button variant="ghost" href={`/ipad/add?c=${collection.id}`}>+ Add a sound</Button>
        </div>
      </section>

      <section className="ipc-player ipc-panel">
        <div className="ipc-player__top">
          <p className="ipc-label">Now playing on the wall speakers</p>
          <span className="ipc-infotag ipc-infotag--dark">{playing ? 'Wall · on' : 'Wall · paused'}</span>
        </div>
        <div className="ipc-player__main">
          <div className={`ipc-vinyl${playing ? ' ipc-vinyl--spin' : ''}`} aria-hidden="true">
            <span className="ipc-vinyl__label" style={song.cover ? { backgroundImage: `url(${song.cover})` } : undefined} />
            <svg className="ipc-vinyl__ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" pathLength="1" strokeDasharray={`${done} 1`} /></svg>
          </div>
          <div className="ipc-player__info">
            <p className="ipc-label">Sound · recording</p>
            <h2 className="ipc-player__title">{song.title}</h2>
            <p className="ipc-player__meta">{song.place} · {song.decade} · shared by {song.sharedBy}</p>
            {song.story && <p className="ipc-player__story">“{song.story}”</p>}
          </div>
        </div>

        <div className="ipc-wave" role="slider" tabIndex={0} aria-label="Position" aria-valuemin={0} aria-valuemax={length} aria-valuenow={Math.round(at)}
          onPointerDown={e => { const r = e.currentTarget.getBoundingClientRect(); seek(((e.clientX - r.left) / r.width) * length); }}
          onKeyDown={e => { if (e.key === 'ArrowRight') seek(at + 5); if (e.key === 'ArrowLeft') seek(at - 5); }}>
          {BARS.map((b, i) => <span key={i} className={i / BARS.length < done ? 'on' : ''} style={{ height: `${b * 100}%` }} />)}
        </div>
        <div className="ipc-player__times"><span>{clock(at)}</span><span>{clock(length)}</span></div>

        <div className="ipc-player__controls">
          <button type="button" className="ipc-skip" onClick={() => seek(at - 15)} aria-label="Back 15 seconds">←<small>15s</small></button>
          <button type="button" className="ipc-play" onClick={() => setPlaying(p => !p)} aria-label={playing ? 'Pause' : 'Play'}>{playing ? '❚❚' : '▶'}</button>
          <button type="button" className="ipc-skip" onClick={() => seek(at + 15)} aria-label="Forward 15 seconds">→<small>15s</small></button>
        </div>

        <div className="ipc-player__bottom">
          <label className="ipc-volume">
            <span aria-hidden="true">🔈</span>
            <input type="range" min={0} max={1} step={0.05} value={volume} onChange={e => setVolume(Number(e.target.value))} aria-label="Volume" />
            <span className="ipc-label ipc-label--plain">Volume</span>
          </label>
          <button type="button" className={`ipc-toggle${photos ? ' ipc-toggle--on' : ''}`} aria-pressed={photos} onClick={() => setPhotos(p => !p)}>
            Show photos while it plays <span className="ipc-toggle__knob" aria-hidden="true" />
          </button>
        </div>
        {song.src && !fake && (
          <audio ref={audio} src={song.src} onTimeUpdate={e => setAt(e.currentTarget.currentTime)} onError={() => setFake(true)} onEnded={() => setPlaying(false)} />
        )}
      </section>
      <StillThere />
    </div>
  );
}
